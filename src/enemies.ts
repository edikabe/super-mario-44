import { rect as r, dot, oval, poly, line, at, ink, white, round, scaledSprite } from './pixels.ts'
import { armored, channelY, lance, lanceReach, rotor, type Enemy } from './game.ts'

function crabOrRoller(roller: boolean, t: number) {
  const f = round(Math.sin(t * 12) * 2)
  if (roller) {
    r(-17, -9, 34, 6, ink)
    dot(0, -10, 11, ink)
    dot(0, -10, 10, '#ff9b37')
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
          dot(13, -11 + f, 5, '#ff4930')
          r(12, -17 + f, 3, 5, ink)
        },
        s,
        1,
      )
    oval(0, -9, 10, 8, ink)
    oval(0, -9, 9, 7, '#ed302c')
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
// A fictional clockwork wasp built from the same wood and brass as the elephant.
function wasp(e: Enemy, t: number) {
  const brass = '#ffbd39',
    copper = '#c66331',
    steel = '#94afcb'
  at(
    e.x,
    e.y,
    () => {
      const kick = round(2 * Math.sin(t * 16))
      // Hinged legs with hooked feet.
      for (const s of [-1, 1]) {
        const x = s * 8
        line(x, -10, x + s * 4, -5 + kick, ink, 3)
        line(x + s * 4, -5 + kick, x, -2, ink, 2)
        dot(x + s * 4, -4 + kick, 2, ink)
        dot(x + s * 4, -4 + kick, 1, brass)
      }
      // Stinger, striped abdomen, riveted thorax and the pilot's red lens.
      poly(ink, -26, -10, -14, -18, -13, -7)
      line(-22, -11, -16, -13, steel, 2)
      oval(-9, -14, 12, 8, ink)
      oval(-9, -14, 11, 7, '#ffb32b')
      for (const x of [-16, -10]) line(x, -19, x + 3, -11, ink, 4)
      r(-14, -19, 8, 1, '#fff590')
      dot(0, -15, 11, ink)
      dot(0, -15, 10, copper)
      dot(0, -15, 7, brass)
      dot(0, -15, 5, ink)
      dot(0, -15, 3, '#777994')
      r(-1, -17, 2, 4, white)
      for (const x of [6, 12]) {
        line(x, -19, x + 4, -27, ink, 2)
        dot(x + 4, -26, 2, brass)
      }
      dot(12, -15, 10, ink)
      dot(12, -15, 9, copper)
      r(6, -19, 15, 9, ink)
      r(9, -17, 11, 5, '#ff362d')
      r(14, -17, 4, 4, '#ffde81')
      r(16, -17, 2, 2, white)
      line(7, -22, 19, -19, ink, 2)
      line(7, -23, 19, -20, brass, 2)
      r(11, -9, 7, 2, ink)
    },
    e.facing,
    1,
  )
  // The blurred sweep stays visible even when the blades point into the screen.
  at(e.x, e.y - rotor.height, () => {
    const radius = rotor.radius
    r(-3, 0, 6, 10, ink)
    r(-1, 1, 2, 8, steel)
    oval(0, 0, radius, rotor.halfThickness, '#ffe9a55e')
    for (const s of [-1, 1]) {
      r(s * radius - 1, -1, 3, 3, '#ff593e')
      r(s * radius - 5, -2, 10, 1, '#fff3d4ab')
    }
    for (let i = 0; i < 3; i++) {
      const angle = t * 25 + (i * 2 * Math.PI) / 3,
        x = (radius - 2) * Math.cos(angle),
        y = 3 * Math.sin(angle)
      line(-2, -2, x - 2, y - 2, ink, 5)
      line(-1, -1, x - 1, y - 1, steel, 3)
      line(0, 0, x, y, white)
      line(x * 0.75 - 1, y * 0.75 - 1, x - 1, y - 1, '#fd5136', 3)
    }
    dot(0, 0, 5, ink)
    dot(0, 0, 4, brass)
    r(-1, -2, 2, 2, white)
  })
}
function wings(kind: 'bat' | 'gull' | 'pigeon', t: number) {
  const flap = round(Math.sin(t * 13) * 8)
  if (kind === 'bat') {
    for (const s of [-1, 1]) {
      poly(ink, s * 4, -12, s * 17, -20 + flap, s * 20, -8 + flap, s * 12, -10 + flap, s * 6, -3)
      poly('#9658b8', s * 6, -11, s * 16, -18 + flap, s * 18, -10 + flap, s * 11, -11 + flap, s * 6, -5)
      poly(ink, s * 9, -24, s * 2, -14, s * 7, -10)
    }
    dot(0, -10, 9, ink)
    dot(0, -10, 8, '#483070')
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
  oval(-1, -8, 12, 7, body)
  dot(9, -14, 8, ink)
  dot(9, -14, 7, gull ? white : '#4a8598')
  r(14, -14, 7, 5, ink)
  r(14, -13, 6, 3, '#ff9b26')
  eye(8, -18)
  poly(ink, 3, -10, -14, -21 + flap, -18, -17 + flap, -11, -9 + flap, 0, -4)
  poly(wing, 1, -10, -14, -19 + flap, -16, -17 + flap, -10, -10 + flap, -1, -6)
  r(-4, -2, 7, 2, '#ee762c')
}
function machine(kind: 'gear' | 'forklift', t: number) {
  if (kind === 'forklift') {
    r(-12, -16, 25, 11, ink)
    r(-11, -15, 23, 9, '#ffb828')
    r(-8, -25, 15, 12, ink)
    r(-6, -23, 11, 8, '#5ce7e9')
    r(9, -26, 4, 24, ink)
    r(10, -6, 12, 3, ink)
    r(9, -23, 2, 14, '#f77c38')
    for (const x of [-7, 6]) {
      dot(x, -4, 5, ink)
      dot(x, -4, 3, '#889bbe')
    }
    r(-4, -28, 5, 3, Math.sin(t * 14) > 0 ? '#ff3e1a' : '#ffe64c')
    return
  }
  for (let i = 0; i < 8; i++) {
    const a = t * 5 + (i * Math.PI) / 4
    r(Math.cos(a) * 11 - 3, Math.sin(a) * 11 - 16, 6, 6, ink)
  }
  dot(0, -13, 12, ink)
  dot(0, -13, 11, '#ee8029')
  dot(0, -13, 7, '#713937')
  dot(0, -13, 4, '#ffcc49')
  r(-3, -16, 6, 6, ink)
  r(-1, -15, 3, 3, '#65ebdb')
}
// A striped perch: notched tail, spiny dorsal, silver belly and vermilion fins.
function fish(t: number) {
  const beat = round(3 * Math.sin(t * 15))
  const fin = '#ff6039',
    gold = '#ffb338'
  poly(ink, -10, -3, -22, -12 + beat, -19, beat, -22, 12 + beat, -10, 3)
  poly(fin, -11, -1, -20, -9 + beat, -17, beat, -20, 9 + beat, -11, 1)
  for (const s of [-1, 1]) line(-12, 0, -18, beat + 5 * s, gold)
  // The dorsal has several distinct rays, rather than a single triangular crest.
  poly(ink, -10, -4, -7, -11, -5, -9, -3, -13, -1, -10, 2, -14, 5, -11, 7, -4)
  poly('#339483', -8, -4, -6, -9, -4, -7, -2, -10, 0, -8, 2, -11, 5, -5)
  poly(ink, -6, 5, -10, 12, 0, 9, 4, 6)
  poly(fin, -5, 6, -7, 10, 0, 8)
  poly(ink, -14, -3, -6, -8, 5, -9, 12, -7, 18, -2, 19, 3, 14, 7, 5, 9, -4, 8, -14, 3)
  poly('#278576', -13, -2, -6, -7, 5, -8, 11, -6, 17, -1, 18, 3, 13, 6, 5, 8, -4, 7, -13, 2)
  poly('#a7d85d', -12, -1, 0, -4, 12, -4, 17, 0, 16, 4, 8, 7, -2, 6, -12, 2)
  poly('#ffe282', -11, 1, 1, 0, 16, 1, 15, 4, 8, 7, -2, 6)
  poly(white, -7, 3, 7, 4, 15, 3, 11, 6, 3, 7, -3, 6)
  for (const x of [-9, -5, -1, 3]) {
    const top = x === -9 ? -3 : -6
    line(x, top, x + 2, top + 5, '#195569', 2)
    r(x + 2, top + 2, 1, 2, '#d7f6a8')
  }
  // Gill plate, lateral fin, bright eye and a dark mouth set into the head.
  line(7, -4, 5, 0, '#2c6356')
  line(5, 0, 7, 5, '#2c6356')
  poly(ink, 5, 1, -3, 2, -5, 7 + beat, 3, 6)
  poly(fin, 3, 2, -2, 3, -3, 5 + beat, 2, 5)
  r(0, 3, 3, 1, gold)
  dot(11, -2, 3, ink)
  dot(11, -2, 2, gold)
  r(11, -3, 2, 3, ink)
  r(10, -3, 1, 1, white)
  r(14, 1, 5, 1, ink)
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
  oval(5, -14, 8, 6, '#ff5c46')
  r(1, -18, 5, 2, '#ffc384')
  r(10, -12, 6, 2, ink)
  eye(6, -18)
  line(11, -16, 17, -23, ink)
  line(17, -23, 21, -24 + flex, ink)
  line(12, -15, 21, -18 + flex, ink)
}
function drawSwimmer(e: Enemy, t: number) {
  const perch = e.kind === 'fish'
  const depth = e.y - channelY
  const ripple = round((perch ? 21 : 14) + 3 * Math.sin(t * 8))
  oval(e.x, channelY + 3, ripple, 2, '#185987')
  scaledSprite(
    e.x,
    e.y,
    1.25,
    () => {
      if (perch) at(0, -12, () => fish(t), e.facing, 1, e.tilt)
      else at(0, 0, () => shrimp(t), e.facing, 1)
    },
    { level: channelY, tint: perch ? '#159cda48' : '#168ec888' },
  )
  // Wake while swimming, droplets when crossing the surface in either direction.
  r(e.x - ripple, channelY + 2, ripple * 2, 1, '#b7ffff')
  r(e.x - ripple + 4, channelY + 4, ripple, 1, '#70d9ff')
  if (depth > 24) {
    for (let i = 0; i < 3; i++) {
      const age = (t * 1.35 + i / 3) % 1
      const x = e.x + e.facing * (perch ? 22 + Math.sin(age * 7) * 2 : -12 - 6 * age),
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
    dot(x, y, 5, j % 2 ? '#ff8141' : '#ffb446')
    r(x - 2, y - 2, 3, 1, white)
  }
  dot(9, -11, 9, ink)
  dot(9, -11, 8, '#ff7945')
  eye(6, -16)
  eye(12, -16)
  r(9, -8, 5, 2, ink)
}
// The lance extends beyond the sprite buffer. Slide its shaft behind the shield.
function guardLance(e: Enemy, t: number) {
  const tip = lanceReach(e, t)
  at(
    e.x,
    e.y - lance.height,
    () => {
      r(tip - 58, -2, 48, 5, ink)
      r(tip - 57, -1, 47, 2, '#c58145')
      // Black and white pennon, brass socket and a steel leaf blade.
      const knot = tip - 14
      poly(ink, knot, 2, knot, 13, knot - 14, 6)
      poly(white, knot - 1, 3, knot - 1, 11, knot - 11, 6)
      r(knot - 6, 5, 5, 2, ink)
      r(knot - 2, -3, 5, 7, ink)
      r(knot - 1, -2, 3, 5, '#ffb537')
      const h = lance.halfBlade
      poly(ink, tip - 12, 0, tip - 8, -h, tip + 1, 0, tip - 8, h + 1)
      poly('#97bfe8', tip - 10, 0, tip - 8, -3, tip - 2, 0, tip - 8, 4)
      r(tip - 9, -1, 6, 2, white)
    },
    e.facing,
    1,
  )
}
function walker(guard: boolean, t: number) {
  const step = round(Math.sin(t * 12) * 3)
  for (const s of [-1, 1]) r(s * (6 + step) - 3, -6, 7, 6, ink)
  if (guard) {
    r(-10, -24, 21, 20, ink)
    r(-9, -23, 19, 16, '#909abe')
    r(-7, -22, 14, 3, white)
    r(-1, -18, 12, 6, ink)
    r(4, -17, 2, 3, '#ffda51')
    r(8, -17, 2, 3, '#ffda51')
    r(-5, -30, 8, 6, '#e8383f')
    r(-11, -30, 10, 3, '#ff6640')
    r(7, -15, 8, 7, ink)
    r(8, -14, 5, 4, '#909abe')
    r(8, -14, 5, 1, white)
    dot(-5, -9, 8, ink)
    dot(-5, -9, 7, '#c53347')
    r(-6, -14, 2, 10, white)
    r(-9, -11, 8, 2, white)
  } else {
    r(-12, -23, 24, 20, ink)
    r(-11, -22, 22, 18, '#da7937')
    r(-9, -20, 18, 3, '#ffdb71')
    for (const x of [-8, -3, 3, 8]) dot(x, -7, 2, '#71323a')
    eye(-5, -16)
    eye(3, -16)
    r(-2, -10, 6, 2, ink)
  }
}
// Shared steel crest on the three kinds that cannot be stomped.
function spikes(y: number) {
  for (const x of [-7, 0, 7]) {
    poly(ink, x - 5, y, x, y - 9, x + 5, y)
    poly('#9ab7d6', x - 3, y - 1, x, y - 6, x + 3, y - 1)
    r(x - 1, y - 4, 2, 3, white)
  }
  r(-11, y - 1, 23, 3, ink)
  r(-10, y - 1, 21, 1, '#d7f0ff')
}
// Stone sentries, lantern ghosts and long-necked beasts of the moat.
function gargoyle(t: number) {
  const gray = '#968faf',
    stone = '#56537b'
  for (const s of [-1, 1]) {
    const x = s * 7 + round(Math.sin(t * 13) * 2)
    r(x - 5, -7, 11, 7, ink)
    r(x - 4, -6, 9, 5, gray)
    poly(ink, s * 5, -9, s * 18, -25, s * 16, -11, s * 12, -12, s * 10, -8)
    poly(stone, s * 8, -11, s * 16, -21, s * 14, -13, s * 12, -14)
    poly(ink, s * 3, -17, s * 12, -29, s * 10, -16)
    poly(white, s * 6, -19, s * 10, -25, s * 9, -19)
  }
  oval(0, -11, 11, 9, ink)
  oval(0, -11, 10, 8, stone)
  r(-9, -21, 19, 14, ink)
  r(-8, -20, 17, 12, gray)
  for (const x of [-5, 3]) {
    dot(x, -16, 3, ink)
    dot(x, -16, 2, '#ff4320')
    r(x, -17, 1, 2, '#ffea58')
    r(x, -11, 2, 4, white)
  }
  spikes(-19)
  r(-3, -14, 5, 3, stone)
  r(-3, -14, 4, 1, white)
}
function specter(t: number) {
  dot(0, -16, 20, '#8fe7ff31')
  dot(0, -17, 15, '#2baadc66')
  dot(0, -17, 12, ink)
  dot(0, -17, 11, '#4fdfea')
  for (let i = -10; i < 11; i++) {
    const length = 12 + round(3 * Math.sin(i * 0.65 + t * 7))
    r(i, -17, 1, length + 4, ink)
    r(i, -17, 1, length + 2, '#54c8e3')
    r(i, -16, 1, length - 3, '#b3fffb')
  }
  oval(0, -17, 8, 7, '#e1fff6')
  for (const s of [-1, 1]) {
    const y = -11 + round(Math.sin(6 * t) * 2)
    dot(12 * s, y, 4, ink)
    dot(12 * s, y, 3, '#a2fbff')
    r(4 * s - 2, -21, 4, 7, ink)
    r(s * 4, -19, 1, 3, '#ff5dbf')
  }
  oval(0, -10, 2, 3, ink)
}
function serpent(e: Enemy, t: number) {
  const sea = '#1e9c92',
    aqua = '#60e2b9'
  for (let y = 21; y > e.y + 4; y -= 8) {
    const x = e.x + round(3 * Math.sin(y * 0.08 + t * 7))
    oval(x, y, 9, 7, ink)
    oval(x, y, 8, 6, sea)
    r(x - 4, y - 2, 3, 4, aqua)
  }
  at(e.x, e.y, () => {
    for (const s of [-1, 1]) {
      poly(ink, 6 * s, -4, 18 * s, -20, 16 * s, 2)
      poly(sea, 8 * s, -2, 16 * s, -15, 14 * s, 0)
      dot(7 * s, -9, 7, ink)
      dot(7 * s, -9, 6, '#ffdf67')
      r(7 * s - 2, -12, 3, 7, ink)
    }
    oval(0, 0, 15, 10, ink)
    oval(0, 0, 14, 9, sea)
    oval(0, 1, 10, 6, '#761b54')
    for (const x of [-7, -2, 4]) poly(white, x, -4, x + 4, -4, x + 2, 2)
    r(-6, 4, 12, 2, aqua)
  })
  oval(e.x, 25, 22, 4, '#273859')
  oval(e.x, 23, 17, 2, '#67b6da')
  for (let i = 0; i < 7; i++) dot(e.x - 16 + i * 5, 18 - 6 * Math.sin(i + t * 8), 2, white)
}
export function drawEnemy(e: Enemy, t: number) {
  const kind = e.kind
  if (kind === 'wasp') return wasp(e, t)
  if (kind === 'guard') guardLance(e, t)
  if (kind === 'serpent') return serpent(e, t)
  if (kind === 'shrimp' || kind === 'fish') return drawSwimmer(e, t)
  scaledSprite(e.x, e.y, 1.25, () =>
    at(
      0,
      0,
      () => {
        if (armored(kind)) {
          if (kind === 'gear') machine(kind, t)
          else crabOrRoller(kind === 'roller', t)
          spikes(kind === 'crab' ? -18 : kind === 'gear' ? -23 : -19)
          return
        }
        switch (kind) {
          case 'gargoyle':
            return gargoyle(t)
          case 'specter':
            return specter(t)
          case 'cone':
            poly(ink, -10, -2, -3, -23, 3, -23, 10, -2)
            poly('#ff571e', -9, -2, -2, -22, 2, -22, 9, -2)
            r(-3, -15, 7, 3, white)
            r(-5, -9, 11, 3, white)
            r(-12, -4, 24, 4, ink)
            r(-11, -3, 22, 2, '#ff762c')
            return
          case 'worm':
            return worm(t)
          case 'gull':
          case 'pigeon':
          case 'bat':
            return wings(kind, e.fleeing ? t * 2.5 : t)
          case 'forklift':
            return machine(kind, t)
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
