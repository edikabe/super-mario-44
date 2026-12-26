import { cycleLane, cyclist, stations } from './biclown.ts'
import { drawEnemy } from './enemies.ts'
import { channelY, type Place, type Platform, type Run } from './game.ts'
export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}
import { rect as r, oval, poly, dot, line, at, layer, white, ink, text, round, roundedTop } from './pixels.ts'
import { player, biscuit, ground, flowers, sign, fence, sparkle } from './art.ts'
import { backdrop } from './scenery.ts'
import { elephant } from './elephant.ts'
import { defenders } from './football.ts'
import { marsh, marshBank, saltMound } from './marsh.ts'
import { bay, sand, kite } from './beach.ts'
import { estuary, dock } from './nazaire.ts'
import { brevin, cargo, surf } from './coast.ts'

import { finale, nightSky } from './finale.ts'
function saltCrystal(x: number, y: number, t: number) {
  at(x, y + Math.sin(4 * t) * 3, () => {
    dot(0, 0, 16, '#69ffff48')
    // A faceted cube with two small salt crystals growing from its base.
    poly(ink, -10, -6, 0, -13, 11, -6, 11, 7, 0, 13, -10, 7)
    poly('#009ed7', -8, -5, 0, -10, 9, -5, 9, 6, 0, 11, -8, 6)
    poly('#8dffff', -8, -5, 0, 0, 0, 11, -8, 6)
    poly('#ebffff', -8, -5, 0, -10, 9, -5, 0, 1)
    r(0, 0, 2, 9, white)
    for (const side of [-1, 1]) {
      const x = side * 9
      poly(ink, x - 6, 8, x + side * 2, 0, x + 6, 8, x, 13)
      poly('#9cffff', x - 4, 8, x + side * 2, 3, x + 4, 8, x, 11)
      r(x - 1, 6, 3, 3, white)
    }
    sparkle(-8, -9, round(3 + 2 * Math.sin(6 * t)))
    sparkle(10, 0, round(2 - 2 * Math.sin(6 * t)))
  })
}
function shard(x: number, y: number) {
  poly(ink, x - 6, y, x, y - 8, x + 6, y, x, y + 8)
  poly('#24cfff', x - 4, y, x, y - 6, x + 4, y, x, y + 6)
  r(x - 1, y - 3, 2, 5, '#edffff')
}
function saltEffect(run: Run, t: number) {
  if (run.saltPower > 0) {
    const x = run.x - run.face * 23,
      y = run.y - 25 + Math.sin(t * 5) * 3
    dot(x, y, 8, '#23edff64')
    shard(x, y)
    r(x - 10, y + 9, 20, 5, ink)
    r(x - 9, y + 10, 18, 3, '#33466d')
    r(x - 9, y + 10, Math.ceil(18 * run.saltPower), 3, run.saltPower < 0.25 ? '#ffbf43' : '#63ffff')
  }
  for (const { x, y, target, direction } of run.shards) {
    const angle = target ? Math.atan2(target.y - 14 - y, target.x - x) : direction === 1 ? 0 : Math.PI
    for (let i = 1; i <= 5; i++)
      dot(x - Math.cos(angle) * i * 5, y - Math.sin(angle) * i * 5, 6 - i, i % 2 ? '#7dfcff' : '#dfffff')
    shard(x, y)
  }
}
function vehicle(p: Platform, t: number) {
  const tram = p.type === 'tram',
    w = p.w,
    c = tram ? '#36bf81' : '#428fe7'
  if (tram) {
    line(40, -2, 65, -32, ink, 2)
    line(65, -32, 44, -62, ink, 2)
    r(37, -63, 22, 2, ink)
    for (let i = 8; i < w - 10; i += 26) {
      dot(i, 52, 7, ink)
      dot(i, 52, 3, '#696887')
    }
    r(0, 0, w, 52, ink)
    r(2, 2, w - 4, 47, white)
    r(2, 40, w - 4, 7, c)
    r(8, 44, 90, 1, '#a8ffd1')
  } else {
    const a = round(2 * Math.sin(t * 5))
    poly(ink, -8, 31, w + 11, 31, w - 4, 56, 9, 56)
    poly(c, -4, 34, w + 6, 34, w - 5, 53, 10, 53)
    for (let i = -6; i < w; i += 8) oval(i, 57 + a * Math.sin(i), 8, 3, i % 3 ? '#7ecde7' : '#ffc08b')
    r(0, 0, w, 34, white)
  }
  r(0, 0, w, 5, ink)
  r(2, 1, w - 4, 2, '#bdf995')
  r(3, 8, w - 6, 21, ink)
  for (let i = 6; i < w - 16; i += 15) {
    r(i, 10, 12, 16, '#306079')
    r(i, 11, 12, 5, '#58a1b3')
    line(i + 2, 18, i + 7, 11, '#93d1d2', 2)
  }
  if (tram) {
    for (let x of [22, 84, 143]) {
      r(x, 7, 21, 42, ink)
      for (let i of [2, 11]) r(x + i, 10, 8, 35, '#527f98')
    }
    r(45, 28, 37, 11, ink)
    text('1  TAN', 63, 34, 12, white)
  } else {
    text('NAVIBUS', w / 2, 44, 14, white)
    for (let x of [13, w - 15]) {
      dot(x, 31, 7, '#ef4b33')
      dot(x, 31, 4, white)
    }
  }
}
function platform(p: Platform, h: number, stage: Place) {
  const { type, w } = p
  if (type === 'cycle') return cycleLane(w, h)
  if (type === 'pitch') {
    for (let i = 0; i < w; i += 42) r(i, 0, 42, h, i % 84 ? '#3ea858' : '#54c34c')
    r(0, 0, w, 4, '#e1ff88')
    r(0, 16, w, 2, white)
    r(w / 2, 0, 4, h, white)
    r(w - 247, 0, 4, h, white)
  } else if (type === 'tile') {
    r(0, 0, w, h, ink)
    r(2, 2, w - 4, 5, white)
    for (let j = 9; j < h; j += 14)
      for (let i = 2; i < w - 12; i += 14) r(i, j, 13, 13, (i + j - 11) % 28 ? '#393053' : '#c99888')
  } else if (type === 'pontoon') {
    for (let x of [10, w - 20]) {
      r(x, 0, 11, h, ink)
      r(x + 1, 0, 6, h, '#873f45')
    }
    r(0, 0, w, 16, ink)
    r(2, 2, w - 4, 11, '#bf5a38')
    r(2, 2, w - 4, 4, '#ffc056')
    for (let i = 5; i < w; i += 13) {
      r(i, 2, 1, 11, ink)
      r(i + 3, 7, 2, 2, ink)
    }
  } else if (type === 'quay') {
    if (stage === 'guerande') return marshBank(p)
    if (stage === 'baule') return sand(p, h)
    if (stage === 'machines') {
      flowers(28, 0, 9)
      flowers(w - 23, 0, 3)
    }
    if (stage === 'commerce' && p.x < 0) {
      r(185, -62, 5, 62, ink)
      r(144, -69, 88, 21, ink)
      r(146, -67, 17, 17, '#18aa69')
      text('1', 155, -58, 17, white)
      text('Commerce', 198, -58, 14, white)
    }
    if (stage === 'navibus') fence(3, 0, w - 10)
    ground(0, 0, w, h, p.x + 11)
  }
}
function belt(p: Platform, t: number) {
  r(0, 0, p.w, 21, ink)
  r(2, 2, p.w - 4, 17, '#51516a')
  r(2, 2, p.w - 4, 3, '#fadb5b')
  for (let i = 6; i < p.w - 11; i += 14) {
    const a = (t * (p.speed ?? 0)) / 6
    dot(i + 4, 12, 6, ink)
    dot(i + 4, 12, 4, '#9696b0')
    dot(i + 4 + Math.sin(a) * 3, 12 - Math.cos(a) * 3, 1, ink)
  }
  for (let i = 0; i < p.w - 16; i += 14) r(i + ((((t * (p.speed ?? 0)) % 14) + 14) % 14), 2, 6, 3, '#d96935')
}
function springHeight(age: number) {
  // Briefly hold compression, snap up, then settle with a damped bounce.
  if (age < 0.05) return Math.max(8, 16 - age * 320)
  if (age < 0.12) return 8 + (48 * (age - 0.05)) / 0.07
  if (age >= 0.55) return 16
  const t = age - 0.12
  return Math.max(8, 16 + 40 * Math.exp(-11 * t) * Math.cos(t * 33))
}
function spring(age: number, height: number) {
  const top = -round(height)
  const step = (height - 8) / 5
  for (let i = 0; i < 5; i++) {
    const x = i % 2 ? 7 : -9
    const y = top + 5 + step * i
    line(x, y, -x - 2, y + step, ink, 4)
    line(x + 1, y + 1, -x - 1, y + step + 1, i % 2 ? '#7295bf' : '#e0f6ff', 2)
  }
  r(-16, -3, 32, 3, ink)
  r(-16, top, 32, 8, ink)
  r(-14, top + 2, 28, 4, age < 0.15 ? '#ff8b23' : '#ff453d')
  r(-14, top + 2, 28, 1, '#ffda67')
  if (age < 0.32) {
    if (age > 0.05)
      for (const side of [-1, 1]) {
        r(19 * side, -age * 220, 2, 12, white)
        r(24 * side, -age * 180, 2, 7, '#ffdf48')
        sparkle(side * 21, -age * 220 - 4, 3)
      }
    return
  }
  for (let i of [top - 9, top - 15]) {
    line(-6, i, 0, i - 4, ink, 4)
    line(0, i - 4, 6, i, ink, 4)
    line(-5, i + 1, 1, i - 3, '#ffeb39', 2)
    line(1, i - 3, 7, i + 1, '#ffeb39', 2)
  }
}
function pitch(run: Run) {
  const goal = run.goalX
  for (let x = goal; x <= goal + 60; x += 6) r(x, -65, 1, 65, white)
  for (let y = -66; y < 0; y += 6) r(goal, y, 61, 1, white)
  r(goal - 3, -67, 5, 67, white)
  r(goal - 3, -69, 65, 5, white)
  r(goal + 59, -69, 3, 69, white)
  const ball = run.shot
  let x = run.x + run.face * 20,
    y = run.y - 10 - 4 * Math.abs(Math.sin(run.x / 11))
  if (run.goalTime !== null) {
    text('BUUUUT !', goal + 1, -97, 28, '#fffd80')
    const p = Math.min((run.clock - run.goalTime) * 3, 1)
    x = run.goalFrom.x + (goal + 44 - run.goalFrom.x) * p
    y = run.goalFrom.y * (1 - p) - 10 * p - 30 * Math.sin(p * Math.PI)
  } else if (ball) {
    x = ball.x
    y = ball.y
    oval(x, 1, 9, 2, '#17284466')
    if (!ball.rebound) {
      for (const side of [-1, 1])
        line(x - 9 * ball.direction, y + side * 5, x - 27 * ball.direction, y + side * 5, '#ffec50', 2)
      line(x, y, x - 37 * ball.direction, y, white, 2)
    }
  }
  dot(x, y, 10, ink)
  dot(x, y, 8, white)
  dot(x, y, 3, ink)
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257 + x / 9
    dot(x + 7 * Math.cos(a), y + 7 * Math.sin(a), 2, ink)
  }
}
function flag(active: boolean) {
  r(-2, -49, 4, 49, ink)
  r(-1, -49, 1, 49, white)
  dot(0, -49, 3, ink)
  dot(0, -49, 2, '#ffd44a')
  poly(ink, 2, -47, 27, -39, 2, -29)
  poly(active ? '#5fed72' : '#fff8dd', 2, -45, 22, -39, 2, -32)
}
export function world(run: Run, w: number, h: number, base: number) {
  const i = run.stage.place
  const panorama = i === 'machines' || i === 'baule' || i === 'castle'
  const width = run.stage.end + (i === 'nazaire' ? Math.ceil(w * 0.68) : panorama ? 290 : 93)
  const back =
    i === 'baule'
      ? bay(w, h, base)
      : i === 'guerande'
        ? marsh(w, h, base)
        : i === 'nazaire'
          ? estuary(w, h, base, width - w)
          : i === 'brevin'
            ? brevin(w, h, base)
            : i === 'castle'
              ? nightSky(w, h, base)
              : backdrop(i, w, h, base)
  const floor = layer(width, h - base + 224, () => {
    for (const p of run.platforms)
      at(p.x, p.y + 224, () => {
        if (p.type === 'dock') {
          const length = width - p.x
          roundedTop(length, 'stone', () => dock(length, h - base, run.stage.end - p.x))
        } else if (p.type === 'quay' || p.type === 'tile' || p.type === 'pontoon' || p.type === 'cycle') {
          const material = i === 'baule' ? 'sand' : p.type === 'quay' ? 'turf' : 'stone'
          roundedTop(p.w, material, () => platform(p, h - base - p.y, i))
        } else if (p.type === 'pitch') platform(p, h - base - p.y, i)
      })
    if (!panorama && !run.onPitch && i !== 'nazaire') sign(run.stage.end - 16, 224)
  })
  return (t: number, effects: Particle[], arrival = 0) => {
    const cam = round(
      Math.max(
        0,
        Math.min(
          run.x - w * 0.32 + (panorama ? Math.max(0, run.x - run.stage.end + 165) * 0.62 : 0),
          i === 'castle' ? run.stage.end - w / 2 + 26 : width - w,
        ),
      ),
    )
    back(cam, t)
    // Keep high spring jumps clear of the HUD, especially in landscape on phones.
    const rise = Math.max(0, 82 - base - run.y)
    at(-cam, base + rise, () => {
      // Near water, behind the platforms. The far bank is not the swimming surface.
      if (i === 'brevin' || i === 'navibus') {
        r(cam, channelY, w, h, '#07548080')
        r(cam, channelY, w, 2, '#78e5ee99')
        for (const e of run.enemies) if (e.kind === 'fish' && !e.dead) drawEnemy(e, run.clock)
      }
      floor(0, -224)
      if (i === 'nazaire') text('SAINT-NAZAIRE', run.stage.end, 37, 19, white)
      let cargoIndex = 0
      for (const p of run.platforms) {
        if (p.type === 'salt' && p.x + p.w + 60 >= cam && p.x - 60 < cam + w)
          at(p.x, p.y, () => saltMound(p, run.clock))
        if (p.type === 'lift' || p.type === 'belt' || p.stop) {
          at(p.x, p.y, () =>
            roundedTop(p.w, 'metal', () => {
              if (p.type === 'lift') cargo(p, h, cargoIndex++)
              else if (p.type === 'belt') belt(p, t)
              else vehicle(p, t)
            }),
          )
        }
      }
      if (i === 'machines') elephant(run.stage.end + 177, -57, t, run.shower, run.x)
      if (i === 'brevin') surf(run)
      if (i === 'baule') kite(run, t)
      if (i === 'castle') finale(run, t, arrival)
      if (run.stage.biclown) stations(run)
      if (run.onPitch) pitch(run)
      at(run.stage.restart, 0, () => flag(run.checkpoint))
      let feetY = run.y
      for (const [x, y] of run.stage.springs ?? []) {
        const last = run.lastSpring
        const age = last?.x === x && last.y === y ? run.clock - last.time : Infinity
        const height = springHeight(age)
        at(x, y, () => spring(age, height))
        // Follow the plate through release, without shifting the jump trajectory.
        if (age < 0.12) feetY = y - height
      }
      for (const b of run.items) if (!b.taken) biscuit(b.x, b.y, t)
      for (const c of run.crystals) if (!c.taken && Math.abs(c.x - run.x) < w) saltCrystal(c.x, c.y, t)
      if (run.onPitch) defenders(run)
      else for (const e of run.enemies) if (!e.dead && e.kind !== 'fish') drawEnemy(e, run.clock)
      if (run.support) oval(run.x, run.y, run.onBike ? 26 : 13, 2, '#17284499')
      if (!run.wait && !run.gameOver && run.onBike) cyclist(run, t)
      else if (!run.wait && !run.gameOver)
        player(
          run.x,
          feetY,
          run.face,
          t,
          run.shot && run.shot.age < 0.15
            ? 'kick'
            : !run.support
              ? 'air'
              : !run.finished && Math.abs(run.vx) > 10
                ? 'run'
                : 'idle',
          2,
          i,
        )
      if (!run.wait && !run.gameOver && (run.saltPower || run.shards.length)) saltEffect(run, t)
      for (const e of effects) sparkle(e.x, e.y, Math.ceil(e.life * 4), e.color)
    })
  }
}
