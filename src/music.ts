import type { Place } from './game.ts'

export type Track = Place | 'menu' | 'credits' | 'duel'

// Original chiptunes. One group per beat, four sixteenths per group.
// C major scale: 1 = C4, 8 = C5, 9 = D5, a = E5 ...; '-' holds, '.' rests.
const scale = '123456789abcd'
const pitches = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81]
// Bass, then the two notes of the offbeat chord.
const chords = {
  C: [48, 64, 67],
  Dm: [50, 65, 69],
  Em: [40, 64, 67],
  E: [40, 56, 59],
  F: [41, 65, 69],
  G: [43, 67, 71],
  Am: [45, 64, 69],
}
type Bar = [keyof typeof chords, string]

// « Tous à bord ! » — a three-beat brass call, then a quieter waltz.
const menu: Bar[] = [
  ['C', '5-.3 8--- ..58'],
  ['G', '9-7. 5--- ....'],
  ['F', '6-.4 8-.6 a-.8'],
  ['G', '9--- ---- ..57'],
  ['C', '8--- .5.. 3.5.'],
  ['Em', '7--- 5-3. ..35'],
  ['Am', '6-.8 5-3. 1---'],
  ['G', '2--- .... 2.3.'],
  ['F', '4--6 8--- 6-4.'],
  ['C', '3--5 8--- 5-3.'],
  ['Dm', '2--4 6-9. 8-6.'],
  ['G', '7--- ---- ..79'],
  ['Am', 'a-.8 6--- ..35'],
  ['F', '6-.4 8--- ..68'],
  ['G', '9-5. 7-2. 5.7.'],
  ['C', '8--- ---- ....'],
]

// « Pieds nus » — skipping phrases answered by a higher, shorter refrain.
const beach: Bar[] = [
  ['C', '3-.5 .6-. 8--. .5..'],
  ['F', '6-.4 ..3. 4--. ..56'],
  ['C', '8-.5 .3-. 2.3. 5-..'],
  ['G', '2--- ..5. 7-.6 5-..'],
  ['C', '3-.5 .6-. 8--. .9..'],
  ['F', 'a-.8 ..6. 4--. ..46'],
  ['Dm', '9--. .8.6 .4-. 6.9.'],
  ['G', '7--- 5-.. .... ..57'],
  ['Am', 'a--. .8.. 6-.8 .a..'],
  ['Em', '7-.5 ..3. 5--- ..57'],
  ['F', '8--. .6.. 4.6. 8-.a'],
  ['G', '9--- .... 5-.6 7.9.'],
  ['F', '8-.6 .4-. 6--. ..38'],
  ['C', '5-.3 ..2. 3--. ..35'],
  ['G', '7.9. .7-. 5.2. 5.7.'],
  ['C', '8--- ..5. 8-.. ....'],
]
// « À contre-courant » — a straighter beat and syncopated pickups in town.
const city: Bar[] = [
  ['F', '6.6. .8-9 .a-. ..86'],
  ['G', '7--. 5.2. ..5. 7-..'],
  ['C', '3.5. .8-. ..a. 9.8.'],
  ['Am', '6--- .3.. 5.6. ..58'],
  ['F', '6.6. .8-9 .a-. ..cb'],
  ['G', '9--. 7.5. ..2. 5-.7'],
  ['Em', '5.7. .9-. ..7. 5.3.'],
  ['Am', '6--- ..8. 6-.. ....'],
  ['Dm', '4-.6 9--. ..6. 9.8.'],
  ['G', '7-.5 2--. .5.6 7-..'],
  ['C', '8-.a c--. ..a. 8.5.'],
  ['Am', '6--. 8.6. .3.. 5.6.'],
  ['F', '4.4. .6-8 .b-. ..a8'],
  ['G', '9--. 7.5. ..7. 9.7.'],
  ['C', '8-.5 .3-. 5.8. .a..'],
  ['C', 'c--- ..a. 8-.. ..56'],
]
// « Les petites mains » — two-handed silent-film piano. The right hand
// anticipates the beat; the left alternates low notes and short chord stabs.
const reel: Bar[] = [
  ['C', '..35 8-58 .a.8 53..'],
  ['C', '5.38 .a.8 5-.. 3.5.'],
  ['F', '6..8 b-68 .a.9 86.4'],
  ['G', '5.79 .b.9 7-5. ..35'],
  ['C', '8-3. 58.a 8-.. 53.1'],
  ['Am', '6.38 c-a. 8.6. .3.1'],
  ['Dm', '2.46 9..6 b-9. .64.'],
  ['G', '5.2. 57.9 7-.. ..78'],
  ['Em', 'a-7. 53.7 a..9 75.3'],
  ['Am', '6.18 6..a 8-6. ..36'],
  ['F', 'b-8. 64.8 b..a 86.4'],
  ['G', '7.57 9..b 9-7. ..57'],
  ['C', '8.a. c-8a .5.3 1-..'],
  ['F', '4.68 .b.8 6.4. ..46'],
  ['G', '7-2. 57.9 b97. .5.2'],
  ['C', '3.5. 8--. 1-.. ....'],
]
// « Le guet de minuit » — a tolling bell over a double pulse. The
// descending semitone is answered an octave below by the watchman's horn.
const watch: Bar[] = [
  ['Am', 'a--- -.b. a--. ...8'],
  ['Am', '7-8. 6--- .... 3...'],
  ['F', '.... 4--3 --.. 1...'],
  ['E', '7--- ..5. 3--- ....'],
  ['Am', 'a--- ..b. a--8 .7..'],
  ['Dm', '6.9- ---- .4.. ..3.'],
  ['F', '1--. .3-4 .... 6.8.'],
  ['E', '7--- .5.. 7--. ....'],
  ['Dm', 'b--- .... 9.6. .4..'],
  ['Am', '8.7. 6--. 3--- ..1.'],
  ['Dm', '2--- ..4. 6..9 --..'],
  ['E', '5--- 7..a -b.. a-..'],
  ['F', '8--- ..6. 4-3. ..1.'],
  ['Dm', '2-.. 4.6. 9--- .8..'],
  ['E', '7--- -5.. .3-5 ..7.'],
  ['E', 'b-a. 7--. 5--- ....'],
]
// « Le bal des douves » — a court dance turned into a chase. The E major
// bars raise G to G sharp, resolving to A minor at the start of the loop.
const duel: Bar[] = [
  ['Am', '6--. 6.38 --.7 6.3.'],
  ['Am', '1.36 8.67 6--- .3.1'],
  ['F', '4--. 4.18 --.9 8.6.'],
  ['E', '7.53 7..a 7-5- 3.57'],
  ['Am', 'c--. 8.6a -8.7 6.3.'],
  ['Dm', '4.69 b.9. 6-4. 2.46'],
  ['Em', '7.37 a..9 7.59 a..7'],
  ['E', '5--. 3.57 a-7. 5357'],
  ['F', '8.64 ..b. 8.64 .468'],
  ['G', '9.75 ..c. 9.75 .579'],
  ['Am', 'a.86 ..c. a8.6 3.68'],
  ['E', '7--. 3.57 a-.. 5.3.'],
  ['Dm', '2.46 9-6. b-9. .b9.'],
  ['Am', '1.36 8-6. c-a. .c8.'],
  ['F', 'b.8. 64.8 b.8. 64.8'],
  ['E', 'a-7. 53.7 5... 357a'],
]
const credits: Bar[] = [
  ['C', '5-.8 .a-. c--- ..a8'],
  ['F', '6--. 4.6. 8--- ..68'],
  ['G', '9-.7 .5-. 2.5. 7.9.'],
  ['C', '8--- 5.3. 8--- ....'],
]
// Start each stop on a different phrase, not the same first two bars.
const scores: Record<Track, [Bar[], number, number]> = {
  menu: [menu, 118, 0],
  baule: [beach, 140, 0],
  guerande: [beach, 144, 8],
  nazaire: [beach, 148, 4],
  brevin: [beach, 146, 12],
  navibus: [city, 138, 8],
  machines: [city, 142, 0],
  beaujoire: [city, 156, 4],
  commerce: [city, 146, 12],
  lu: [reel, 136, 0],
  castle: [watch, 126, 0],
  duel: [duel, 158, 0],
  credits: [credits, 128, 0],
}
const hz = (key: number) => 440 * 2 ** ((key - 69) / 12)

// Short envelopes leave room for jumps, pickups and shots. The last pitch
// is optional: only the kick and snare use a fast downward sweep.
function tone(
  out: GainNode,
  at: number,
  wave: OscillatorType,
  frequency: number,
  volume: number,
  duration: number,
  endPitch?: number,
) {
  const osc = out.context.createOscillator(),
    amp = out.context.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(frequency, at)
  if (endPitch) osc.frequency.exponentialRampToValueAtTime(endPitch, at + duration * 0.55)
  // Start silent even if the oscillator starts one sample before its envelope.
  amp.gain.value = 0
  amp.gain.setValueAtTime(0, at)
  amp.gain.linearRampToValueAtTime(volume, at + 0.004)
  amp.gain.linearRampToValueAtTime(volume * (endPitch ? 0.22 : 0.65), at + duration * 0.6)
  amp.gain.exponentialRampToValueAtTime(0.00005, at + duration)
  osc.connect(amp).connect(out)
  osc.start(at)
  osc.stop(at + duration)
}

export class Music {
  private output?: GainNode
  private track?: Track
  private step = 0
  private next = 0
  private noise?: AudioBuffer

  private percussion(out: GainNode, at: number, snare: boolean) {
    const ctx = out.context
    if (!this.noise) {
      this.noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.12), ctx.sampleRate)
      const data = this.noise.getChannelData(0)
      for (let i = 0; i < data.length; i++) data[i] = Math.random() > 0.5 ? 1 : -1
    }
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      amp = ctx.createGain()
    src.buffer = this.noise
    filter.type = snare ? 'bandpass' : 'highpass'
    filter.frequency.value = snare ? 2400 : 6400
    amp.gain.value = 0
    amp.gain.setValueAtTime(snare ? 0.023 : 0.007, at)
    amp.gain.exponentialRampToValueAtTime(0.00005, at + (snare ? 0.115 : 0.045))
    src.connect(filter).connect(amp).connect(out)
    src.start(at)
    if (snare) tone(out, at, 'triangle', 240, 0.018, 0.095, 126)
  }

  private piano(
    out: GainNode,
    at: number,
    slot: number,
    chord: keyof typeof chords,
    melody: number | undefined,
    duration: number,
    tick: number,
  ) {
    const [root, third, fifth] = chords[chord]
    if (melody !== undefined) {
      tone(out, at, 'triangle', hz(melody), 0.032, duration + 0.065)
      tone(out, at, 'square', hz(melody + 12), 0.005, Math.min(duration, 0.092))
      tone(out, at, 'sine', hz(melody + 19), 0.006, 0.052)
    }
    if (slot % 8 === 0) tone(out, at, 'triangle', hz(root + (slot ? 7 : 0)), 0.033, 3.2 * tick)
    if (slot % 8 === 4) {
      for (const key of [third, fifth]) {
        tone(out, at, 'triangle', hz(key), 0.015, 1.9 * tick)
        tone(out, at, 'square', hz(key), 0.0025, 0.062)
      }
    }
    if (slot % 4 === 0) this.percussion(out, at, false)
  }

  private night(out: GainNode, at: number, bar: number, slot: number, tick: number) {
    const [root, third, fifth] = chords[watch[bar][0]]
    const low = root > 46 ? root - 12 : root
    if (slot === 0) {
      tone(out, at, 'triangle', hz(low), 0.042, 14 * tick)
      for (const key of [third - 12, fifth - 12]) tone(out, at, 'sawtooth', hz(key), 0.0045, 11 * tick)
      if (bar % 4 === 0) {
        const bell = hz(fifth + 12)
        tone(out, at, 'sine', bell, 0.017, 1.8)
        tone(out, at, 'sine', bell * 2.71, 0.005, 0.58)
        tone(out, at + tick * 3, 'triangle', bell, 0.006, 1.3)
      }
    }
    if (slot === 0 || slot === 3 || slot === 8 || slot === 11)
      tone(out, at, 'sine', slot % 8 ? 109 : 152, slot % 8 ? 0.03 : 0.048, 0.18, 49)
    if (slot % 4 === 2 || (bar >= 8 && slot % 4 === 0)) {
      const key = [low + 12, fifth - 12, low + 12, third - 12][Math.floor(slot / 4)]
      tone(out, at, 'square', hz(key), 0.005, 1.1 * tick)
    }
    if (slot === 14 || (bar % 4 === 3 && slot === 7)) this.percussion(out, at, false)
  }

  private march(out: GainNode, at: number, bar: number, slot: number, tick: number, phase: number) {
    const [chord] = duel[bar]
    const [root, third, fifth] = chords[chord]
    const bass = root > 46 ? root - 12 : root
    // Low gallop, answered by clipped organ chords and a harpsichord run.
    const jump = '0.00..7.0.0..o..'[slot]
    if (jump !== '.') {
      const pitch = hz(bass + (jump === 'o' ? 12 : Number(jump)))
      tone(out, at, 'triangle', pitch, 0.043, tick * 1.35)
      tone(out, at, 'square', pitch * 2, 0.004, tick * 0.83)
    }
    if (slot === 0 || slot === 6 || slot === 11) {
      for (const key of [bass + 12, third, fifth])
        tone(out, at, 'sawtooth', hz(key), 0.005, tick * (slot === 0 ? 3.7 : 1.75))
    }
    if (phase >= 1 || bar >= 8) {
      const key = [bass + 24, fifth, third + 12, fifth + 12][slot % 4]
      tone(out, at, 'square', hz(key), 0.003, tick * 0.62)
    }
    if (slot === 0 || slot === 3 || slot === 8 || slot === 10 || (phase >= 2 && slot === 14))
      tone(out, at, 'sine', 175, 0.05, 0.13, 49)
    if (slot === 4 || slot === 12 || (bar % 4 === 3 && slot >= 14)) this.percussion(out, at, true)
    else if (slot % 2 === 0 || phase >= 2) this.percussion(out, at, false)
  }

  private playStep(
    out: GainNode,
    at: number,
    bars: Bar[],
    bar: number,
    slot: number,
    tick: number,
    phase: number,
  ) {
    const [chord, line] = bars[bar],
      [root, third, fifth] = chords[chord]
    const notes = line.replaceAll(' ', '')
    const degree = scale.indexOf(notes[slot])
    const coast = bars === beach
    const shift = coast ? 2 : bars === menu ? -2 : 0
    let length = 1
    while (notes[slot + length] === '-') length++
    const duration = (length - 0.12) * tick
    if (bars === reel) return this.piano(out, at, slot, chord, pitches[degree], duration, tick)
    if (degree >= 0) {
      const key = pitches[degree] + shift + (chord === 'E' && notes[slot] === '5' ? 1 : 0)
      if (bars === watch) {
        tone(out, at, 'square', hz(key - 12), 0.008, duration)
        tone(out, at + tick * 3, 'triangle', hz(key - 12), 0.006, duration + 0.08)
      } else tone(out, at, 'square', hz(key), bars === duel ? 0.013 : 0.009, duration)
      if (bars === duel) tone(out, at, 'triangle', hz(key - 12), 0.016, duration)
    }
    if (bars === watch) return this.night(out, at, bar, slot, tick)
    if (bars === duel) return this.march(out, at, bar, slot, tick, phase)
    if (bars === menu) {
      // A low downbeat and two light chord responses, without the running beat.
      if (slot === 0) {
        tone(out, at, 'triangle', hz(root + shift), 0.029, tick * 3.6)
        tone(out, at, 'sine', 155, 0.018, 0.12, 65)
      }
      if (slot === 4 || slot === 8) {
        tone(out, at, 'triangle', hz(root + 7 + shift), 0.013, tick * 1.8)
        for (const key of [third, fifth]) tone(out, at, 'square', hz(key + shift), 0.003, tick * 1.42)
      }
      if (slot % 2 === 0 && (bar < 4 || degree < 0)) {
        const bell = [root + 24, third + 12, fifth + 12, third + 12, root + 24, fifth + 12][slot / 2]
        tone(out, at, 'triangle', hz(bell + shift), 0.009, tick * 1.95)
      }
      if (slot === 10 && bar % 4 === 3) this.percussion(out, at, false)
      return
    }
    // A springy triangle bass, with a pickup into the next chord.
    const bass = (coast ? '0..7..o.0..7..o.' : '0..o..7.0.7..o..')[slot]
    if (bass !== '.')
      tone(
        out,
        at,
        'triangle',
        hz(root + shift + (bass === 'o' ? 12 : Number(bass))),
        0.032,
        tick * (slot % 8 === 0 ? 2.45 : 1.55),
      )
    if (slot % 4 === 2 && !(bar % 4 === 3 && slot === 14)) {
      for (const key of [third, fifth]) tone(out, at, 'square', hz(key + shift), 0.0032, tick * 0.74)
    }
    if (slot === 0 || slot === 8 || slot === (coast ? 11 : 6)) tone(out, at, 'sine', 180, 0.038, 0.14, 54)
    if (slot === 4 || slot === 12 || (bar % 4 === 3 && slot === 15)) this.percussion(out, at, true)
    else if (slot % 4 === 2 || (bar % 2 === 1 && slot === 13)) this.percussion(out, at, false)
  }

  // Schedule ahead on the audio clock. Pair long and short sixteenths for
  // swing without changing the bar duration or depending on frame rate.
  update(ctx: AudioContext, track: Track, playing: boolean, phase = 0) {
    const now = ctx.currentTime
    if (this.output && (!playing || track !== this.track)) {
      this.output.gain.setTargetAtTime(0, now, 0.005)
      this.output = undefined
    }
    const [bars, bpm, firstBar] = scores[track]
    const barLength = bars === menu ? 12 : 16
    if (track !== this.track) {
      this.track = track
      this.step = firstBar * barLength
    }
    if (!playing || ctx.state !== 'running') return
    if (!this.output) {
      this.output = ctx.createGain()
      const filter = ctx.createBiquadFilter()
      filter.type = 'lowpass'
      filter.frequency.value = bars === menu ? 3600 : 5400
      this.output.connect(filter).connect(ctx.destination)
      this.next = now + 0.02
    }
    // Keep the phrase and playhead when the count loses a piece of his costume.
    const tick = 15 / (bars === duel ? bpm + phase * 15 : bpm),
      swing = bars === reel ? 0.22 : bars === beach ? 0.14 : bars === duel || bars === watch ? 0 : 0.05
    this.next = Math.max(this.next, now)
    while (this.next < now + 0.12) {
      this.playStep(
        this.output,
        this.next,
        bars,
        Math.floor(this.step / barLength),
        this.step % barLength,
        tick,
        phase,
      )
      this.next += tick * (this.step % 2 === 0 ? 1 + swing : 1 - swing)
      this.step = (this.step + 1) % (bars.length * barLength)
    }
  }
}
