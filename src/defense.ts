import type { Enemy, Run } from './game.ts'

// The three runs have different take-off distances, speeds and recovery times.
const tactics = [
  { trigger: 174, windup: 0.26, slide: 0.2, retreat: 11, reach: 17, feint: false },
  { trigger: 151, windup: 0.36, slide: 0.27, retreat: -6, reach: 30, feint: false },
  { trigger: 151, windup: 0.515, slide: 0.3, retreat: 22, reach: 17, feint: true },
]
export interface Challenge {
  start: number
  from: number
  side: number
  tactic: (typeof tactics)[number]
  windup: number
  headerAt?: number
  pose: 'approach' | 'plant' | 'slide' | 'recover' | 'header'
}

// Pick a tactic once per duel. Neither pressing B nor the ball in flight
// can change the timing after a defender has committed to a run.
export function defend(e: Enemy, index: number, run: Run) {
  const { clock, x, y, lineup } = run
  if (e.retreatTo !== undefined) {
    e.x = Math.max(e.retreatTo, e.x - 1.6)
    e.y = Math.min(0, e.y + 1)
    if (e.x === e.retreatTo) {
      e.start = e.x
      e.retreatTo = undefined
    }
    return
  }
  const offset = x - e.start
  const phase = clock * (1.7 + index * 0.17) + index + lineup
  const patrol = e.start + Math.sin(phase) * e.range * 0.75
  if (!e.challenge) {
    e.x = patrol
    const style = (index + lineup + run.falls + Number(Math.cos(e.start + lineup) > 0.35)) % tactics.length
    const tactic = tactics[style]
    if (Math.abs(offset) > tactic.trigger) return
    e.challenge = {
      start: clock,
      from: e.x,
      side: Math.sign(offset) || -1,
      tactic,
      windup: tactic.windup + 0.025 * Math.sin(phase),
      pose: 'approach',
    }
  }
  const c = e.challenge
  const age = clock - c.start
  const { slide, feint, retreat, reach } = c.tactic
  // Only an upright defender can contest a high ball. Take one short hop,
  // never redirect in the air or pop up out of a slide.
  if (c.headerAt === undefined && age < c.windup && Math.abs(offset) < 102 && y < -8 && run.vy < 0) {
    c.headerAt = clock
    c.from = e.x
  }
  if (c.headerAt !== undefined) {
    const p = Math.min(1, (clock - c.headerAt) / 0.67)
    c.pose = 'header'
    e.y = -21 * Math.sin(p * Math.PI)
    e.x = c.from + (patrol - c.from) * p
    if (p === 1) {
      e.y = 0
      e.challenge = undefined
    }
    return
  }
  const plant = e.start - c.side * retreat
  const end = e.start + c.side * reach
  if (age < c.windup) {
    const p = age / c.windup
    c.pose = c.windup - age < 0.15 ? 'plant' : 'approach'
    const fake = feint ? 25 * Math.sin(p * 2 * Math.PI) * (1 - p) : 0
    e.x = c.from + (plant - c.from) * p + c.side * fake
  } else if (age < c.windup + slide) {
    c.pose = 'slide'
    const p = (age - c.windup) / slide
    const lunge = feint ? p * p : 1 - (1 - p) ** 2
    e.x = plant + (end - plant) * lunge
  } else {
    c.pose = 'recover'
    const p = Math.min(1, (age - c.windup - slide) / 0.42)
    e.x = end + (patrol - end) * p
    if (p === 1) e.challenge = undefined
  }
}

// He steps out and sets himself low, leaving space above his shoulders.
// A real save commits him to a dive. Never change stance in response to B.
export interface Save {
  at: number
  x: number
  low: number
}
export function keeperPose(goal: number, clock: number, lineup: number, save?: Save) {
  const phase = (clock + lineup * 0.37) % 2.6
  const out = phase < 1.4 ? Math.sin((Math.PI * phase) / 1.4) ** 2 : 0
  const x = goal - 15 - 24 * out
  const low = Math.min(1, out * 1.8)
  if (save && clock - save.at < 1.18) {
    const age = clock - save.at
    const rise = Math.max(0, (age - 0.76) / 0.42)
    const dive = Math.min(1, age / 0.16) * (1 - rise)
    return {
      x: save.x + (x - save.x) * rise - 9 * dive,
      low: save.low + (low - save.low) * rise,
      dive,
      ready: false,
    }
  }
  return { x, low, dive: 0, ready: true }
}
