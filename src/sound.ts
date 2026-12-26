import { Music, type Track } from './music.ts'
import type { GameEvent } from './game.ts'
// Short synthesized sound effects, unlocked by the first user gesture.
const sounds = {
  bridge: [215, 760, 0.22],
  rewind: [890, 84, 1.4],
  projector: [119, 88, 0.11],
  chime: [310, 1870, 0.84],
  duel: [215, 46, 0.65],
  cast: [680, 89, 0.28],
  rush: [96, 650, 0.35],
  open: [1240, 1880, 0.18],
  breakArmor: [310, 38, 0.42],
  jump: [355, 680, 0.1],
  crystal: [770, 2190, 0.24],
  launch: [690, 92, 0.09],
  shatter: [590, 53, 0.22],
  biscuit: [950, 1570, 0.13],
  spring: [230, 1130, 0.27],
  ignite: [435, 2350, 0.36],
  fireKick: [950, 68, 0.38],
  blast: [167, 28, 0.29],
  kick: [190, 52, 0.09],
  tackle: [235, 810, 0.16],
  block: [405, 87, 0.16],
  stomp: [240, 85, 0.12],
  flag: [650, 1050, 0.2],
  goal: [470, 1030, 0.34],
  save: [125, 390, 0.14],
  enter: [450, 650, 0.16],
  kite: [315, 945, 0.52],
  shower: [170, 660, 0.34],
  win: [520, 1620, 0.52],
}
let audio: AudioContext | undefined
const music = new Music()
export function soundtrack(track: Track, playing: boolean, phase = 0) {
  if (audio) music.update(audio, track, playing, phase)
}
export function awaitingGesture() {
  return audio?.state === 'suspended'
}
export function unlock() {
  if (!window.AudioContext) return
  audio ??= new AudioContext()
  if (audio.state === 'suspended') audio.resume()
}
// A muted, short impact with a little filtered noise at the onset.
let clickBuffer: AudioBuffer | undefined
export function buttonClick() {
  if (!audio) return
  if (!clickBuffer) {
    const rate = audio.sampleRate
    clickBuffer = audio.createBuffer(1, Math.ceil(rate * 0.024), rate)
    const samples = clickBuffer.getChannelData(0)
    let noise = 0
    for (let i = 0; i < samples.length; i++) {
      const t = i / rate
      noise += 0.35 * (2 * Math.random() - 1 - noise)
      samples[i] = 0.025 * noise * Math.exp(-800 * t)
      const impact = t - 0.003
      if (impact > 0) samples[i] += 0.016 * Math.sin(2 * Math.PI * 420 * impact) * Math.exp(-330 * impact)
    }
  }
  const source = audio.createBufferSource()
  source.buffer = clickBuffer
  source.connect(audio.destination)
  source.start()
}

export function effect(name: Exclude<GameEvent, 'saltDust'>) {
  if (!audio) return
  if (name === 'honk') {
    // Two squeezes of a rubber bulb, a short squeak then a lower, longer one.
    const now = audio.currentTime
    for (const [offset, hz, duration] of [
      [0, 475, 0.12],
      [0.14, 358, 0.18],
    ]) {
      const start = now + offset,
        reed = audio.createOscillator(),
        filter = audio.createBiquadFilter(),
        gain = audio.createGain()
      reed.type = 'sawtooth'
      reed.frequency.setValueAtTime(hz * 0.68, start)
      reed.frequency.exponentialRampToValueAtTime(hz * 1.12, start + 0.026)
      reed.frequency.exponentialRampToValueAtTime(hz * 0.78, start + duration)
      filter.type = 'bandpass'
      filter.frequency.value = hz * 2.2
      filter.Q.value = 1.2
      gain.gain.setValueAtTime(0, start)
      gain.gain.linearRampToValueAtTime(0.13, start + 0.014)
      gain.gain.setValueAtTime(0.11, start + duration * 0.62)
      gain.gain.linearRampToValueAtTime(0, start + duration)
      reed.connect(filter).connect(gain).connect(audio.destination)
      reed.start(start)
      reed.stop(start + duration)
    }
    return
  }
  if (name === 'bell') {
    const now = audio.currentTime
    for (const offset of [0, 0.13]) {
      const bell = audio.createOscillator(),
        gain = audio.createGain()
      bell.frequency.value = 1620
      gain.gain.setValueAtTime(0.055, now + offset)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + offset + 0.46)
      bell.connect(gain).connect(audio.destination)
      bell.start(now + offset)
      bell.stop(now + offset + 0.46)
    }
    return
  }
  if (name === 'horn') {
    // One low ship's whistle, with a little pitch drift and a soft tail.
    const now = audio.currentTime
    for (const hz of [72, 144, 145, 216]) {
      const whistle = audio.createOscillator(),
        gain = audio.createGain()
      whistle.type = 'triangle'
      whistle.frequency.setValueAtTime(hz * 0.96, now)
      whistle.frequency.exponentialRampToValueAtTime(hz, now + 0.12)
      whistle.frequency.linearRampToValueAtTime(hz * 0.99, now + 1.65)
      gain.gain.setValueAtTime(0, now)
      gain.gain.linearRampToValueAtTime(0.055, now + 0.12)
      gain.gain.linearRampToValueAtTime(0.04, now + 1.15)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85)
      whistle.connect(gain).connect(audio.destination)
      whistle.start()
      whistle.stop(now + 1.85)
    }
    return
  }
  if (name === 'fall') {
    // A squeak, a tumbling pitch bend and a low rubbery impact.
    const now = audio.currentTime
    const voice = audio.createOscillator(),
      gain = audio.createGain()
    voice.type = 'square'
    voice.frequency.setValueAtTime(390, now)
    voice.frequency.exponentialRampToValueAtTime(890, now + 0.045)
    voice.frequency.exponentialRampToValueAtTime(116, now + 0.29)
    voice.frequency.exponentialRampToValueAtTime(185, now + 0.32)
    voice.frequency.exponentialRampToValueAtTime(48, now + 0.4)
    gain.gain.setValueAtTime(0.022, now)
    gain.gain.exponentialRampToValueAtTime(0.006, now + 0.29)
    gain.gain.linearRampToValueAtTime(0.035, now + 0.32)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.41)
    voice.connect(gain).connect(audio.destination)
    voice.start()
    voice.stop(now + 0.41)
    return
  }
  const [a, b, len] = sounds[name],
    tone = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime
  tone.type = 'square'
  tone.frequency.value = a
  tone.frequency.exponentialRampToValueAtTime(b, now + len)
  gain.gain.value = 0.032
  gain.gain.exponentialRampToValueAtTime(0.0001, now + len)
  tone.connect(gain)
  gain.connect(audio.destination)
  tone.start()
  tone.stop(now + len)
}
