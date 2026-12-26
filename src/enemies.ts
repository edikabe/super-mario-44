import { rect as r, dot, oval, poly, line, at, ink, white, round, scaledSprite } from './pixels.ts'
import { channelY, type Enemy } from './game.ts'

function crabOrRoller(roller: boolean, t: number) {
  const f = round(Math.sin(t * 12) * 2)
  if (roller) {
    r(-17, -9, 34, 6, ink)
    dot(0, -10, 11, ink)
    dot(0, -10, 9, '#ff9b37')
    dot(0, -10, 7, '#b23c28')
    dot(0, -10, 4, '#ffcb64')
    dot(Math.sin(t * 6) * 6, -10 + Math.cos(t * 6) * 6, 2, white)
  } else {
    for (let s of [-1, 1])
      at(
        0,
        0,
        () => {
          r(4, -6, 9, 5, ink)
          r(10, -6, 4, 6, ink)
          dot(13, -11 + f, 6, ink)
          dot(13, -11 + f, 4, '#ff4930')
          r(12, -17 + f, 3, 5, ink)
        },
        s,
        1,
      )
    oval(0, -9, 10, 8, ink)
    oval(0, -9, 8, 6, '#ed302c')
    oval(0, -6, 5, 2, '#ff8b38')
    for (let x of [-6, 1]) {
      r(x, -18, 6, 9, ink)
      r(x + 1, -17, 4, 6, white)
      r(x + 2, -14, 2, 3, ink)
    }
  }
}
function eye(x: number, y: number) {
  r(x - 1, y - 1, 6, 7, ink)
  r(x, y, 4, 5, white)
  r(x + 2, y + 2, 2, 3, ink)
}
function wings(kind: 'bat' | 'gull' | 'pigeon' | 'drone', t: number) {
  const flap = round(Math.sin(t * 13) * 8)
  if (kind === 'drone') {
    r(-2, -24, 4, 11, ink)
    r(-12, -25, 24, 3, ink)
    r(-11, -25, round(10 + 9 * Math.sin(t * 35)), 1, '#ffec93')
    oval(0, -10, 14, 10, ink)
    oval(0, -10, 12, 8, '#c26231')
    r(-10, -16, 20, 3, '#ffcb55')
    r(-8, -11, 20, 7, ink)
    r(0, -10, 9, 4, '#67fbff')
    r(-15, -11, 4, 5, '#ff413d')
    return
  }
  if (kind === 'bat') {
    for (const s of [-1, 1]) {
      poly(ink, s * 4, -12, s * 17, -20 + flap, s * 20, -8 + flap, s * 12, -10 + flap, s * 6, -3)
      poly('#9658b8', s * 6, -11, s * 16, -16 + flap, s * 17, -11 + flap, s * 11, -12 + flap, s * 6, -6)
      poly(ink, s * 9, -24, s * 2, -14, s * 7, -10)
    }
    dot(0, -10, 9, ink)
    dot(0, -10, 7, '#483070')
    r(-6, -12, 4, 3, '#ffcf39')
    r(2, -12, 4, 3, '#ffcf39')
    r(-2, -7, 4, 3, white)
    return
  }
  const gull = kind === 'gull',
    body = gull ? white : '#9c9ad0',
    wing = gull ? '#83cce6' : '#625995'
  poly(ink, -8, -11, -19, -15, -15, -4, 0, -6)
  oval(-1, -8, 13, 8, ink)
  oval(-1, -8, 11, 6, body)
  dot(9, -14, 8, ink)
  dot(9, -14, 6, gull ? white : '#4a8598')
  r(14, -14, 7, 5, ink)
  r(14, -13, 6, 3, '#ff9b26')
  eye(8, -18)
  poly(ink, 3, -10, -14, -21 + flap, -18, -17 + flap, -11, -9 + flap, 0, -4)
  poly(wing, 1, -10, -13, -18 + flap, -10, -11 + flap, -2, -6)
  r(-4, -2, 7, 2, '#ee762c')
}
function machine(kind: 'gear' | 'forklift', t: number) {
  if (kind === 'forklift') {
    r(-12, -16, 25, 11, ink)
    r(-11, -15, 22, 8, '#ffb828')
    r(-8, -25, 15, 12, ink)
    r(-5, -22, 9, 7, '#5ce7e9')
    r(9, -26, 4, 24, ink)
    r(10, -6, 12, 3, ink)
    r(9, -23, 2, 14, '#f77c38')
    for (const x of [-7, 6]) {
      dot(x, -4, 5, ink)
      dot(x, -4, 2, '#889bbe')
    }
    r(-4, -28, 5, 3, Math.sin(t * 14) > 0 ? '#ff3e1a' : '#ffe64c')
    return
  }
  for (let i = 0; i < 8; i++) {
    const a = t * 5 + (i * Math.PI) / 4
    r(Math.cos(a) * 11 - 3, Math.sin(a) * 11 - 16, 6, 6, ink)
  }
  dot(0, -13, 12, ink)
  dot(0, -13, 10, '#ee8029')
  dot(0, -13, 7, '#713937')
  dot(0, -13, 4, '#ffcc49')
  r(-3, -16, 6, 6, ink)
  r(-1, -15, 3, 3, '#65ebdb')
}
function fish(t: number) {
  const tail = round(Math.sin(t * 12) * 3)
  poly(ink, -6, -10, -16, -17 + tail, -16, -2 + tail, -6, -6)
  oval(0, -10, 12, 9, ink)
  oval(0, -10, 10, 7, '#167abc')
  r(-3, -6, 9, 2, white)
  eye(4, -15)
  poly(ink, -4, -16, 0, -23, 4, -16)
  r(-2, -13, 2, 7, '#66e5ff')
  r(10, -9, 4, 3, '#ffae43')
}
function shrimp(t: number) {
  // Curled, segmented abdomen and a little fan tail, rather than a fish fin.
  const flex = round(Math.sin(t * 12) * 2)
  for (let i = 0; i < 3; i++) {
    line(2 + i * 3, -9, -1 + i * 3, -3 + flex, ink)
    line(1 + i * 3, -4 + flex, -3 + i * 3, -4 + flex, '#ffb083')
  }
  poly(ink, -10, -6, -2, -7, -4, -1, -12, 0)
  r(-10, -5, 6, 3, '#ff7255')
  for (const [x, y, size] of [
    [-11, -6, 3],
    [-11, -10, 4],
    [-8, -14, 5],
    [-3, -16, 6],
  ]) {
    dot(x, y, size, ink)
    dot(x, y, size - 1, '#ff7850')
    r(x - 2, y - size + 1, 3, 2, '#ffdea4')
  }
  oval(5, -14, 9, 7, ink)
  oval(5, -14, 7, 5, '#ff5c46')
  r(1, -18, 5, 2, '#ffc384')
  r(10, -12, 6, 2, ink)
  eye(6, -18)
  line(11, -16, 17, -23, ink)
  line(17, -23, 21, -24 + flex, ink)
  line(12, -15, 21, -18 + flex, ink)
}
function drawShrimp(e: Enemy, t: number) {
  const depth = e.y - channelY
  const ripple = round(14 + 3 * Math.sin(t * 8))
  oval(e.x, channelY + 3, ripple, 2, '#185987')
  scaledSprite(e.x, e.y, 1.25, () => at(0, 0, () => shrimp(t), e.facing, 1), channelY)
  // Wake while swimming, droplets when crossing the surface in either direction.
  r(e.x - ripple, channelY + 2, ripple * 2, 1, '#b7ffff')
  r(e.x - ripple + 4, channelY + 4, ripple, 1, '#70d9ff')
  if (depth > 24) {
    for (let i = 0; i < 3; i++) {
      const age = (t * 1.35 + i / 3) % 1
      const x = e.x - e.facing * (12 + 6 * age),
        y = channelY + 17 - age * 15
      dot(x, y, 2, '#c7ffff')
      dot(x, y, 1, '#218ccb')
    }
  } else if (depth > -31) {
    const spray = 1 - Math.abs(depth) / 32
    for (const side of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const x = e.x + side * (4 + 5 * i)
        const y = channelY - spray * (5 + ((i * 7) % 13))
        r(x, y, 2, 4, white)
        r(x, channelY - 2, 4, 3, '#93f6ff')
      }
  }
}
function worm(t: number) {
  for (let j = 0; j < 5; j++) {
    const x = -12 + 5 * j,
      y = -6 - round(2 * Math.sin(t * 9 - j * 1.6))
    dot(x, y, 6, ink)
    dot(x, y, 4, j % 2 ? '#ff8141' : '#ffb446')
    r(x - 2, y - 2, 3, 1, white)
  }
  dot(9, -11, 9, ink)
  dot(9, -11, 7, '#ff7945')
  eye(6, -16)
  eye(12, -16)
  r(9, -8, 5, 2, ink)
}
function walker(guard: boolean, t: number) {
  const step = round(Math.sin(t * 12) * 3)
  for (const s of [-1, 1]) r(s * (6 + step) - 3, -6, 7, 6, ink)
  if (guard) {
    r(-10, -24, 21, 20, ink)
    r(-8, -22, 17, 14, '#909abe')
    r(-7, -22, 14, 3, white)
    r(-1, -18, 12, 6, ink)
    r(4, -17, 2, 3, '#ffda51')
    r(8, -17, 2, 3, '#ffda51')
    r(-5, -30, 8, 6, '#e8383f')
    r(-11, -30, 10, 3, '#ff6640')
    dot(-5, -9, 8, ink)
    dot(-5, -9, 6, '#c53347')
    r(-6, -14, 2, 10, white)
    r(-9, -11, 8, 2, white)
  } else {
    r(-12, -23, 24, 20, ink)
    r(-10, -21, 20, 16, '#da7937')
    r(-9, -20, 18, 3, '#ffdb71')
    for (const x of [-8, -3, 3, 8]) dot(x, -7, 2, '#71323a')
    eye(-5, -16)
    eye(3, -16)
    r(-2, -10, 6, 2, ink)
  }
}
export function drawEnemy(e: Enemy, t: number) {
  const kind = e.kind
  if (kind === 'shrimp') return drawShrimp(e, t)
  scaledSprite(e.x, e.y, 1.25, () =>
    at(
      0,
      0,
      () => {
        switch (kind) {
          case 'crab':
          case 'roller':
            return crabOrRoller(kind === 'roller', t)
          case 'cone':
            poly(ink, -10, -2, -3, -23, 3, -23, 10, -2)
            poly('#ff571e', -8, -2, -2, -21, 2, -21, 8, -2)
            r(-3, -15, 7, 3, white)
            r(-5, -9, 11, 3, white)
            r(-12, -4, 24, 4, ink)
            r(-10, -3, 20, 2, '#ff762c')
            return
          case 'worm':
            return worm(t)
          case 'gull':
          case 'pigeon':
          case 'bat':
          case 'drone':
            return wings(kind, t)
          case 'forklift':
          case 'gear':
            return machine(kind, t)
          case 'fish':
            return fish(t)
          case 'cookie':
          case 'guard':
            return walker(kind === 'guard', t)
        }
      },
      e.facing,
      1,
    ),
  )
}
