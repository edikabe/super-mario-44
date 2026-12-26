import { player, sparkle } from './art.ts'
import { passageDuration } from './game.ts'
import {
  at,
  dot,
  gradient,
  layer,
  line,
  opacity,
  oval,
  poly,
  rect as r,
  rng,
  round,
  text,
  withPalette,
} from './pixels.ts'
import { lu } from './scenery.ts'

const paper = '#fff2d6',
  black = '#221f1c',
  brass = '#cda970'
const inks = new Map<string, string>()
// Map sprite inks rather than filtering the whole canvas. This works without
// CanvasRenderingContext2D.filter and keeps the traveller and pickups in colour.
export function silver(color: string) {
  const cached = inks.get(color)
  if (cached) return cached
  if (!/^#[\da-f]{6}([\da-f]{2})?$/i.test(color)) return color
  const n = parseInt(color.slice(1, 7), 16)
  const v = round((n >> 16) * 0.3 + ((n >> 8) & 255) * 0.58 + (n & 255) * 0.12)
  const ink =
    'rgb(' +
    Math.min(255, round(v * 1.04)) +
    ' ' +
    v +
    ' ' +
    round(v * 0.91) +
    ' / ' +
    (color.length === 9 ? parseInt(color.slice(7), 16) / 255 : 1) +
    ')'
  inks.set(color, ink)
  return ink
}
const clamp = (p: number) => Math.max(0, Math.min(1, p))
export function grain(w: number, h: number, t: number) {
  const frame = Math.floor(16 * t)
  const rand = rng(1909 + frame)
  for (let i = 0; i < w * 0.37; i++) r(rand(w), rand(h), 1 + rand(2), 1, i % 2 ? '#fff5cf38' : '#311b0d35')
  if (frame % 41 < 4) r((Math.floor(frame / 41) * 173 + 57) % w, 0, 1, h, '#fffada40')
  for (let i = 0; i < 5; i++) {
    const s = i * 3 + 1
    r(0, 0, s, h, '#1c110b10')
    r(w - s, 0, s, h, '#1c110b10')
  }
}
function dial(x: number, y: number, size: number, angle: number) {
  at(x, y, () => {
    dot(0, 0, size + 4, black)
    dot(0, 0, size + 2, brass)
    dot(0, 0, size, black)
    dot(0, 0, size - 2, paper)
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6,
        dx = Math.sin(a),
        dy = -Math.cos(a)
      line(dx * (size - 4), dy * (size - 4), dx * (size * 0.75), dy * (size * 0.75), black, i % 3 ? 1 : 2)
    }
    for (const [a, len] of [
      [angle, size * 0.68],
      [angle / 12 + 1.4, size * 0.44],
    ])
      line(0, 0, Math.sin(a) * len, -Math.cos(a) * len, black, size > 20 ? 3 : 2)
    dot(0, 0, 2, '#954327')
  })
}
function wing(x: number, side: number, label: string, w: number) {
  at(
    x,
    0,
    () => {
      poly('#555068', 0, -57, 16, -75, w, -75, w, -57)
      r(0, -57, w, 57, '#ac5841')
      for (const y of [-58, -39, -9]) r(0, y, w, 4, '#ffe9b7')
      for (let i = 23; i < w; i += 26) {
        r(i, -35, 16, 24, '#fee8b6')
        r(i + 2, -33, 12, 22, '#425166')
        r(i + 7, -32, 2, 21, '#bdbca7')
        r(i + 1, -25, 14, 2, '#bdbca7')
      }
      r(21, -61, 27, 24, '#f3ca86')
      r(23, -59, 23, 20, '#843b30')
    },
    side,
    1,
  )
  text('LU', x + side * 35, -48, 20, paper)
  text(label, x + side * 100, -47, 13, paper)
}
// Composite postcard based on the Pont de la Rotonde view (docs/biscuiterie.md).
function exterior(w: number, h: number, base: number, past: boolean, offset: number) {
  const horizon = base - 44
  const sky = past ? ['#a79e8c', '#f9f0d7', '#ebe1cb'] : ['#5367b5', '#ffa173', '#ffe5af']
  r(0, 0, w, h, gradient(0, horizon, ...sky))
  const rand = rng(511)
  at(w / 2, horizon, () => {
    for (let i = 0; i < 26; i++) {
      const x = rand(w) - w / 2,
        y = -85 - rand(130)
      oval(x, y, 12 + rand(45), 2 + rand(6), '#fff8e83f')
    }
    for (let i = -w / 2; i < w / 2; i += 16) {
      const y = -18 - rand(23)
      r(i, y, 16, -y, '#785e6e')
      poly('#51465a', i, y, i + 8, y - 8, i + 16, y)
      r(i + 3, y + 4, 4, 10, '#ffc586')
    }
    if (past) {
      r(offset + 49, -123, 10, 117, '#823b32')
      r(offset + 47, -126, 14, 6, '#a55939')
      wing(-offset, -1, 'LEFÈVRE-UTILE', w / 2)
      lu(-offset, 0)
    } else {
      for (let i = -w / 2; i < -offset + 40; i += 35) {
        r(i, -88, 32, 89, '#7a7182')
        r(i, -88, 3, 88, '#fac7a9')
        for (let j = 0; j < 5; j++) r(i + 6, -79 + 15 * j, 22, 10, '#554759')
      }
    }
    wing(offset, 1, past ? 'BISCUITS' : 'LE LIEU UNIQUE', w / 2)
    lu(offset, 0)
    r(-w / 2, 0, w, h, '#506484')
    r(-w / 2, 0, w, 5, '#c29b7a')
    for (let i = 0; i < 80; i++) r(rand(w) - w / 2, rand(h - horizon), rand(30) + 2, 2, '#f9d895')
    // Iron lattice and the bridge arches seen from the bank.
    r(-w / 2, 33, w, 22, '#39465a')
    for (let i = -w / 2; i < w / 2; i += 128) {
      for (let j = 0; j < 128; j++) {
        const length = round(34 - 32 * Math.sqrt(1 - ((j - 64) / 64) ** 2))
        r(i + j, 52, 1, length, '#3b3d47')
        r(i + j, 52 + length, 1, 3, '#b49575')
      }
      r(i - 6, 75, 13, 60, '#4c4650')
      r(i - 6, 75, 6, 60, '#b58560')
      line(i, 0, i + 64, 32, '#393849', 3)
      line(i + 64, 32, i + 128, 0, '#393849', 3)
    }
    for (let i = -w / 2; i < w / 2; i += 16) {
      line(i, 16, i + 16, 33, '#474456', 2)
      line(i, 33, i + 16, 16, '#474456', 2)
    }
    r(-w / 2, 15, w, 3, '#332e41')
    r(-w / 2, 40, w, 4, '#ffdea6')
  })
}
function card(w: number, h: number) {
  const x = w / 2,
    y = h * 0.5
  r(0, 0, w, h, black)
  for (const a of [12, 16]) {
    const top = a + 14
    for (const i of [a, w - a]) r(i, top, 1, h - 2 * top, brass)
    for (const j of [top, h - top]) r(a, j, w - 2 * a, 1, brass)
  }
  for (const side of [-1, 1]) {
    const z = y + side * 68
    r(x - 102, z, 204, 1, brass)
    for (const i of [-1, 1]) {
      dot(x + i * 102, z, 3, brass)
      dot(x + i * 102, z, 1, black)
    }
    poly(brass, x - 10, z, x, z - 6, x + 10, z, x, z + 6)
    dot(x, z, 2, black)
  }
  text('TABLEAU IX', x, y - 94, 17, brass)
  text('NANTES', x, y - 41, 25, paper)
  text('1909', x, y - 4, 62, paper)
  text('La biscuiterie Lefèvre-Utile', x, y + 39, Math.min(26, w / 15), paper)
  text('L U', x, y + 93, 22, brass)
}
export function prologue(w: number, h: number, base: number) {
  const offset = round(w * 0.165)
  const now = layer(w, h, () => exterior(w, h, base, false, offset))
  const then = layer(w, h, () => withPalette(silver, () => exterior(w, h, base, true, offset)))
  return (age: number) => {
    const past = clamp((age - 0.75) / 1.52)
    if (past < 1) now(0, 0)
    opacity(past, () => then(0, 0))
    const x = w / 2 + offset
    if (past > 0)
      opacity(past, () => {
        for (let i = 0; i < 10; i++) {
          const p = (age * 0.48 + i / 10) % 1
          dot(x + 54 - 38 * p, base - 175 - p * 68, round(4 + 10 * p), '#4a433a4b')
        }
        grain(w, h, age)
      })
    dial(x, base - 71, 15, -0.7 - 39 * past * past)
    if (past > 0 && past < 1)
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6 - 14 * past,
          d = 22 + past * 31
        sparkle(x + Math.sin(a) * d, base - 71 + Math.cos(a) * d, round(Math.sin(past * Math.PI) * 4), paper)
      }
    player(w * 0.24 + Math.min(age, 1.05) * 52, base - 4, 1, age, age < 1.05 ? 'run' : 'idle', 2)
    if (age > 3.1) {
      card(w, h)
      grain(w, h, age)
    }
    opacity(Math.max(1 - Math.abs(age - 3.1) * 4, (age - passageDuration.rewind + 0.32) / 0.32), () =>
      r(0, 0, w, h, black),
    )
  }
}
export function flywheel(x: number, y: number, radius: number, a: number) {
  dot(x, y, radius, '#37332d')
  dot(x, y, radius - 2, '#948774')
  dot(x, y, radius - 4, '#504940')
  for (let i = 0; i < 6; i++) {
    const v = a + (i * Math.PI) / 3
    line(x, y, x + Math.cos(v) * (radius - 4), y + Math.sin(v) * (radius - 4), '#b2a38d', 2)
  }
  dot(x, y, 4, '#38332e')
  dot(x, y, 2, '#eadcbd')
}
export function portal(x: number, t: number, age: number) {
  const speed = t * 0.45 + age * age * 10
  at(x, 0, () => {
    r(-38, -81, 76, 81, black)
    r(-29, -80, 58, 80, '#8a765b')
    for (const s of [-1, 1]) {
      r(s * 35 - 2, -83, 5, 80, brass)
      flywheel(s * 21, -19, 16, s * speed)
    }
    dial(0, -76, 39, speed)
    if (age)
      for (let i = 0; i < 36; i++) {
        const a = speed + i * 2.39,
          d = 18 + 70 * ((age + i / 36) % 1)
        sparkle(Math.cos(a) * d, -55 + Math.sin(a) * d, 3, i % 2 ? '#ffcd58' : '#8dfaff')
      }
  })
}
export function returnToColour(w: number, h: number, x: number, y: number, age: number) {
  const p = clamp((age - 0.68) / 1.45)
  if (!p) return
  const reach = round(Math.max(w, h) * p * p)
  for (const [i, c] of ['#ff7844', '#ffcb44', '#53cadc', '#fff6da'].entries()) {
    const size = reach - i * 9
    if (size > 0) dot(x, y, size, c)
  }
  opacity((age - 1.96) * 4, () => r(0, 0, w, h, '#14152c'))
}
