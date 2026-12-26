import { factory, cutter } from './factory.ts'
import { prologue, grain, silver, portal, returnToColour } from './film.ts'
import { courtyard } from './count.ts'
import { drawCount } from './count-art.ts'
import { bikeHint, cycleLane, cyclist, stations, traffic } from './biclown.ts'
import { drawEnemy } from './enemies.ts'
import { channelY, saltMuzzle, type Place, type Platform, type Run } from './game.ts'
export interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  life: number
  color: string
}
import {
  rect as r,
  oval,
  poly,
  dot,
  line,
  at,
  layer,
  white,
  ink,
  text,
  round,
  roundedTop,
  withPalette,
} from './pixels.ts'
import { player, biscuit, ground, flowers, sign, fence, sparkle } from './art.ts'
import { backdrop, tramLine, tramway } from './scenery.ts'
import { elephant } from './elephant.ts'
import { stadium } from './stadium.ts'
import { celebrateGoal } from './kop.ts'
import { defenders, football } from './football.ts'
import { marsh, marshBank, saltMound } from './marsh.ts'
import { bay, sand, kite } from './beach.ts'
import { crossing } from './bridge.ts'
import { estuary, dock } from './nazaire.ts'
import { brevin, cargo, surf } from './coast.ts'

import { finale, curtainCall } from './finale.ts'
import { moat } from './douves.ts'
// A country double-barrelled salt gun. All poses share one muzzle at (0, 0).
function saltGun(held: boolean) {
  const walnut = '#884326',
    honey = '#d78139',
    brass = '#ffc654'
  // Curved cheek rest, checkered grip and brass butt plate.
  poly(ink, -53, -3, -47, -3, -37, 0, -32, -3, -22, -3, -22, 5, -34, 5, -43, 10, -53, 11)
  poly(walnut, -51, -1, -47, -1, -37, 2, -32, -1, -25, -1, -25, 3, -35, 3, -45, 8, -51, 9)
  r(-51, -1, 2, 10, brass)
  r(-48, 0, 6, 2, honey)
  r(-44, 2, 6, 2, honey)
  r(-46, 5, 3, 1, '#572a28')
  // Twin blued barrels, raised sight, fore-end and external hammer.
  r(-30, -4, 30, 8, ink)
  r(-28, -3, 26, 2, '#adbdd1')
  r(-28, 1, 26, 1, '#77859b')
  r(-5, -6, 3, 2, ink)
  r(-4, -6, 2, 1, brass)
  r(-23, 3, 13, 4, ink)
  r(-22, 3, 11, 2, honey)
  r(-36, -6, 4, 5, ink)
  r(-37, -7, 4, 2, ink)
  r(-36, -6, 2, 2, brass)
  r(-35, -4, 11, 9, ink)
  r(-34, -2, 8, 5, brass)
  r(-31, -1, 2, 2, '#8f592e')
  r(-32, 4, 7, 5, ink)
  r(-30, 4, 4, 3, brass)
  r(-28, 4, 2, 2, ink)
  if (held)
    for (const x of [-39, -23]) {
      r(x, 1, 9, 8, ink)
      r(x + 1, 2, 6, 5, '#c1d9ff')
      r(x + 1, 2, 6, 3, white)
    }
}
function saltPickup(x: number, y: number, t: number) {
  at(x, y + Math.sin(4 * t) * 3, () => {
    oval(0, 0, 30, 17, '#39faff50')
    oval(0, 0, 26, 13, '#ebffff70')
    at(25, -6, () => saltGun(false), 1, 1, -0.21)
    sparkle(-16, -9, round(3 + 2 * Math.sin(6 * t)))
    sparkle(17, 7, round(3 - 2 * Math.sin(6 * t)))
  })
}
function saltEffect(run: Run) {
  if (run.saltPower) {
    const kick = run.recoil
    at(
      run.x,
      run.y + saltMuzzle.y,
      () => {
        at(saltMuzzle.x - round(kick * 5), -round(kick * 3), () => saltGun(true), 1, 1, -kick * 0.08)
      },
      run.face,
      1,
    )
  }
  for (const { x, y, vx, vy, ticks } of run.shards) {
    const center = vy === 0
    at(
      x,
      y,
      () => {
        // Echo each grain's actual trajectory, including in a leftward volley.
        const slope = vy / Math.abs(vx)
        for (let d = 4; d <= (center ? 12 : 8) && d <= ticks * 4; d += 4)
          r(-d, -d * slope, 2, 1, d === 4 ? '#93fbff' : '#8defff91')
        const radius = center ? 3 : 2
        dot(0, 0, radius, ink)
        dot(0, 0, radius - 1, '#3edbff')
        r(-1, -1, radius, 2, '#ffffff')
        if (center && ticks < 6) sparkle(-ticks * 4, 0, 9 - ticks)
      },
      Math.sign(vx),
      1,
    )
  }
}
function vehicle(p: Platform, t: number) {
  const tram = p.type === 'tram',
    w = p.w,
    c = tram ? '#36bf81' : '#428fe7'
  // The two playable roofs sit at different heights on the same line.
  const rail = tramLine.rail - p.y,
    skirt = rail - 10
  if (tram) {
    const wire = tramLine.wire - p.y
    const elbow = round(wire / 2),
      axle = rail - 7
    line(40, -2, 65, elbow, ink, 2)
    line(65, elbow, 44, wire, ink, 2)
    r(37, wire, 22, 2, ink)
    r(2, rail + 2, w - 4, 4, '#10173580')
    r(5, skirt, w - 10, 6, '#29395b')
    for (let i = 8; i < w - 10; i += 26) {
      dot(i, axle, 7, ink)
      dot(i, axle, 4, '#697897')
      dot(i, axle, 2, ink)
    }
    r(0, 0, w, skirt, ink)
    r(2, 2, w - 4, skirt - 5, white)
    r(2, skirt - 12, w - 4, 7, c)
    r(8, skirt - 8, 90, 1, '#a8ffd1')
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
    for (const x of [22, 84, 143]) {
      r(x, 7, 21, skirt - 10, ink)
      for (const i of [2, 11]) r(x + i, 10, 8, skirt - 17, '#527f98')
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
  football(run)
}
function flag(active: boolean) {
  r(-2, -49, 4, 49, ink)
  r(-1, -49, 1, 49, white)
  dot(0, -49, 3, ink)
  dot(0, -49, 2, '#ffd44a')
  poly(ink, 2, -47, 27, -39, 2, -29)
  poly(active ? '#5fed72' : '#fff8dd', 2, -45, 22, -39, 2, -32)
}
// Ease into a locked two-sided view before the flag. Keep the hero on-screen
// as the gate comes into focus, even if the last shot was from the far left.
function castleCamera(run: Run, w: number, follow: number, gate: number) {
  const b = run.count
  const center = (courtyard.left + courtyard.right - w) / 2
  if (!b) {
    const approach = Math.max(0, 1 - (courtyard.left - run.x) / 180)
    return round(follow + (center - follow) * approach * approach)
  }
  if (b.beaten) {
    const pan = b.pose === 'gone' ? 1 : Math.max(0, b.age - 0.65)
    return round(Math.max(center, Math.min(run.x - 32, center + (gate - center) * pan)))
  }
  const shake = (b.pose === 'cast' && b.age < 0.15) || (b.vulnerable && b.hits > 0 && b.age < 0.2)
  return round(center + (shake ? 3 * Math.sin(b.time * 90) : 0))
}
export function world(run: Run, w: number, h: number, base: number) {
  const i = run.stage.place
  const historic = i === 'lu'
  const bridge = i === 'nazaire' ? crossing(w, h) : undefined
  const intro = historic && run.passage?.kind === 'rewind' ? prologue(w, h, base) : undefined
  const panorama = historic || i === 'machines' || i === 'baule' || i === 'castle'
  const width = run.stage.end + (i === 'nazaire' ? Math.ceil(w * 0.68) : panorama ? 290 : 93)
  const maxCam =
    i === 'castle' ? run.stage.end - w / 2 + 26 : historic ? run.stage.end - w / 2 + 40 : width - w
  const back = historic
    ? factory(w, h, base, maxCam)
    : i === 'baule'
      ? bay(w, h, base)
      : i === 'guerande'
        ? marsh(w, h, base)
        : i === 'nazaire'
          ? estuary(w, h, base, maxCam)
          : i === 'brevin'
            ? brevin(w, h, base)
            : i === 'castle'
              ? moat(w, h, base, maxCam)
              : i === 'beaujoire'
                ? stadium(run, w, h, base, maxCam)
                : backdrop(i, w, h, base, maxCam)
  function periodInks(draw: () => void) {
    if (historic) withPalette(silver, draw)
    else draw()
  }
  const floor = layer(width, h - base + 224, () =>
    periodInks(() => {
      if (i === 'commerce') at(0, 224, () => tramway(width))
      for (const p of run.platforms)
        at(p.x, p.y + 224, () => {
          if (p.type === 'dock') {
            const departure = p.x < 0
            const length = departure ? p.w : width - p.x
            roundedTop(length, 'stone', () =>
              dock(length, h - base, departure ? 148 - p.x : run.stage.end - p.x),
            )
          } else if (p.type === 'quay' || p.type === 'tile' || p.type === 'pontoon' || p.type === 'cycle') {
            const material = i === 'baule' ? 'sand' : p.type === 'quay' ? 'turf' : 'stone'
            roundedTop(p.w, material, () => platform(p, h - base - p.y, i))
          } else if (p.type === 'pitch') platform(p, h - base - p.y, i)
        })
      if (!panorama && !run.onPitch && i !== 'nazaire') sign(run.stage.end - 16, 224)
    }),
  )
  return (t: number, effects: Particle[], arrival = 0, actionKey = 'X') => {
    if (bridge && run.passage?.kind === 'bridge') return bridge(run.passage.age)
    if (intro && run.passage?.kind === 'rewind') return intro(run.passage.age)
    const forward = run.passage?.kind === 'forward' ? run.passage.age : 0
    const focus = run.goalTime !== null ? width - w : run.x - w * 0.32
    const loose = run.shot?.clearance
    const follow = round(
      Math.max(
        0,
        Math.min(
          loose ? loose.target - 36 : Infinity,
          focus + (panorama ? Math.max(0, run.x - run.stage.end + 165) * 0.62 : 0),
          maxCam,
        ),
      ),
    )
    const cam = i === 'castle' ? castleCamera(run, w, follow, maxCam) : follow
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
      if (i === 'nazaire') {
        text('SAINT-NAZAIRE', 148, 37, 19, white)
        text('ST-BREVIN', run.stage.end - 10, 37, 18, white)
        at(run.stage.end + 41, 37, () => {
          r(-7, -1, 12, 3, white)
          poly(white, 1, -6, 8, 0, 1, 7)
        })
      }
      if (historic)
        for (const p of run.presses)
          if (p.x > cam - 60 && p.x < cam + w + 60) cutter(p.x, p.clearance, p.phase)
      if (historic && run.stage.end - cam < w + 50) portal(run.stage.end + 50, t, forward)
      let feetY = run.y
      periodInks(() => {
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
        if (i === 'castle') {
          finale(run, t, arrival)
          at(courtyard.left - 17, 0, () => flag(!!run.count))
          if (run.count) drawCount(run.count)
        }
        if (run.stage.biclown) stations(run)
        if (run.onPitch) pitch(run)
        at(run.stage.restart, 0, () => flag(run.checkpoint))
        for (const [x, y] of run.stage.springs ?? []) {
          const last = run.lastSpring
          const age = last?.x === x && last.y === y ? run.clock - last.time : Infinity
          const height = springHeight(age)
          at(x, y, () => spring(age, height))
          // Follow the plate through release, without shifting the jump trajectory.
          if (age < 0.12) feetY = y - height
        }
      })
      for (const b of run.items) if (!b.taken) biscuit(b.x, b.y, t)
      for (const c of run.crystals) if (!c.taken && Math.abs(c.x - run.x) < w) saltPickup(c.x, c.y, t)
      periodInks(() => {
        if (run.onPitch) defenders(run)
        else for (const e of run.enemies) if (!e.dead && e.kind !== 'fish') drawEnemy(e, run.clock)
      })
      if (run.scooters.length) traffic(run)
      if (run.support && !forward) oval(run.x, run.y, run.onBike ? 26 : 13, 2, '#17284499')
      if (!run.wait && !run.gameOver && run.onBike) cyclist(run, t)
      else if (forward) {
        const p = Math.min(1, forward / 1.12)
        if (p < 1)
          player(run.x + (run.stage.end + 50 - run.x) * p, feetY - 64 * p, 1, t, 'air', 2 * (1 - p), i)
      } else if (!run.wait && !run.gameOver)
        player(
          run.x,
          feetY,
          run.face,
          t,
          run.shot && !run.shot.clearance && run.shot.age < 0.15
            ? 'kick'
            : !run.support
              ? 'air'
              : !run.finished && Math.abs(run.vx) > 10
                ? 'run'
                : 'idle',
          2,
          i,
          !!run.saltPower,
        )
      if (run.finished) curtainCall(run, t, arrival)
      if (run.stage.biclown) bikeHint(run, actionKey)
      if (!run.wait && !run.gameOver && (run.saltPower || run.shards.length)) saltEffect(run)
      for (const e of effects) sparkle(e.x, e.y, Math.ceil(e.life * 4), e.color)
    })
    if (historic) {
      grain(w, h, t)
      returnToColour(w, h, run.stage.end + 50 - cam, base - 76, forward)
    }
    if (run.goalTime !== null) celebrateGoal(w, h, run.clock - run.goalTime)
  }
}
