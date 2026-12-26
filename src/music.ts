import type { Place } from './game.ts'

export type Track = Place | 'menu' | 'credits'

// Original chiptunes. One group per beat, four sixteenths per group.
// C major scale: 1 = C4, 8 = C5, 9 = D5, a = E5 ...; '-' holds, '.' rests.
const scale = '123456789abcd'
const pitches = [60, 62, 64, 65, 67, 69, 71, 72, 74, 76, 77, 79, 81]
// Bass, then the two notes of the offbeat chord.
const chords = {
  C: [48, 64, 67],
  Dm: [50, 65, 69],
  Em: [40, 64, 67],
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
  lu: [city, 150, 0],
  castle: [city, 152, 8],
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

  private playStep(out: GainNode, at: number, bars: Bar[], bar: number, slot: number, tick: number) {
    const [chord, line] = bars[bar],
      [root, third, fifth] = chords[chord]
    const notes = line.replaceAll(' ', '')
    const degree = scale.indexOf(notes[slot])
    const coast = bars === beach
    const shift = coast ? 2 : bars === menu ? -2 : 0
    if (degree >= 0) {
      let length = 1
      while (notes[slot + length] === '-') length++
      tone(out, at, 'square', hz(pitches[degree] + shift), 0.009, (length - 0.12) * tick)
    }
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
  update(ctx: AudioContext, track: Track, playing: boolean) {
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
    const tick = 15 / bpm,
      swing = bars === beach ? 0.14 : 0.05
    this.next = Math.max(this.next, now)
    while (this.next < now + 0.12) {
      this.playStep(
        this.output,
        this.next,
        bars,
        Math.floor(this.step / barLength),
        this.step % barLength,
        tick,
      )
      this.next += tick * (this.step % 2 === 0 ? 1 + swing : 1 - swing)
      this.step = (this.step + 1) % (bars.length * barLength)
    }
  }
}
