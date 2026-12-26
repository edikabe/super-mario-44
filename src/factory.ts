import {
  at,
  dot,
  gradient,
  layer,
  line,
  oval,
  poly,
  rect as r,
  rng,
  round,
  text,
  withPalette,
} from './pixels.ts'
import { lu } from './scenery.ts'
import { flywheel, silver } from './film.ts'

// The columns, overhead line shafts and globe lights are drawn after the
// museum's photograph of the cutting room, not a reconstruction (docs/biscuiterie.md).
const iron = '#48413a',
  shade = '#37312d',
  cream = '#e5d7bc'
function worker(x: number, y: number, t: number, apron: boolean) {
  const reach = round(4 * Math.sin(t * 5 + x))
  at(x, y, () => {
    const uniform = apron ? '#665b50' : '#c3b59b'
    r(-6, -19, 12, 19, iron)
    r(-5, -18, 10, 18, uniform)
    r(-3, -16, 7, 17, cream)
    r(-4, -10, 10, 2, '#ac9d89')
    dot(0, -22, 5, '#c8b296')
    dot(-1, -25, 4, iron)
    r(-5, -25, 7, 5, iron)
    if (apron) dot(-5, -24, 3, iron)
    else {
      r(-5, -29, 11, 4, cream)
      r(-6, -26, 13, 2, '#ac9d89')
    }
    r(3, -23, 1, 2, shade)
    r(3, -21, 3, 1, '#c8b296')
    line(-5, -16, -7, -9, uniform, 4)
    line(-7, -8, 3 + reach, -4, cream, 3)
    line(5, -16, 9, -10, uniform, 3)
    line(9, -10, 10 + reach, -3, cream, 3)
  })
}
function poster(x: number, y: number) {
  r(x, y, 52, 55, iron)
  r(x + 1, y + 1, 50, 53, cream)
  r(x + 4, y + 4, 44, 47, '#796452')
  r(x + 5, y + 5, 42, 45, cream)
  for (const a of [8, 44]) for (const b of [8, 47]) dot(x + a, y + b, 2, '#907d65')
  text('LU', x + 26, y + 22, 32, '#72503c')
  r(x + 9, y + 33, 34, 1, '#796452')
  text('NANTES', x + 26, y + 41, 11, iron)
}
export function factory(view: number, h: number, y: number, maxCam: number) {
  const w = view + Math.ceil(maxCam * 0.47) + 10
  const city = layer(w, 119, () => {
    const rand = rng(1909)
    r(0, 0, w, 119, gradient(0, 118, '#bbad96', '#f5e9d1', '#f5e1b8'))
    for (let i = 0; i < w; i += 33) {
      const top = 82 + rand(22)
      r(i, top, 33, 40, '#b5a68d')
      poly('#998c79', i - 1, top, i + 4, top - 9, i + 28, top - 9, i + 34, top)
      for (let j = 3; j < 32; j += 8) r(i + j, top + 3, 4, 8, '#827664')
      if (rand(4) === 0) r(i + 8, top - 17, 5, 11, '#998c79')
    }
    for (const i of [406, 729, 981]) {
      r(i, 34, 10, 80, '#8e7c68')
      r(i - 2, 33, 14, 4, iron)
    }
    withPalette(silver, () => {
      lu(228, 147)
      lu(311, 147)
    })
  })
  const beams = layer(w, h, () => {
    const paint = gradient(0, y, '#2b2724', '#695c4e', '#9e8975')
    r(0, 0, w, y - 222, paint)
    r(0, y - 105, w, h - y + 105, paint)
    at(0, y, () => {
      r(0, -225, w, 6, shade)
      r(0, -107, w, 8, iron)
      r(0, -105, w, 2, '#c9b797')
      for (let i = 0; i < w; i += 177) {
        const wide = i === 177
        for (let j = 1; j < 6; j++) if (!wide || j === 3) r(i + j * 29, -219, 2, 113, '#756955')
        if (!wide) r(i, -174, 177, 3, '#756955')
        r(i, -y, 14, y, shade)
        r(i + 2, -y, 9, y, '#817464')
        r(i + 4, -y, 3, y, '#ad9c84')
        for (const s of [-1, 1]) line(i + 5, -192, i + 6 + s * 33, -223, iron, 4)
        r(i - 1, -214, 16, 5, iron)
        if (!wide) {
          r(i + 66, -y, 2, y - 171, iron)
          r(i + 62, -179, 11, 7, shade)
          dot(i + 67, -166, 17, '#ffffdd50')
          oval(i + 67, -165, 7, 10, '#fff8df')
          r(i + 67, -174, 1, 19, '#aa9472')
        }
        if (i % 531 === 0) poster(i + 102, -154)
      }
      r(0, -222, w, 3, '#988467')
    })
  })
  const lineY = y - 209
  const ovens = layer(w, h - y + 69, () => {
    r(0, 0, w, 10, '#635649')
    r(0, 1, w, 3, cream)
    r(0, 10, w, 200, '#494139')
    for (let i = 0; i < w; i += 121) {
      r(i + 4, 12, 111, 51, '#7d6b5b')
      r(i + 10, 16, 99, 47, iron)
      r(i + 14, 21, 91, 36, gradient(21, 37, '#836c53', '#cfb089', '#ffe6b4'))
      for (let j = i + 19; j < i + 102; j += 10) r(j, 21, 4, 36, iron)
      r(i + 22, 12, 66, 2, '#b3a087')
    }
  })
  return (cam: number, t: number) => {
    const sky = round(cam * 0.29),
      wall = round(cam * 0.38),
      shop = round(cam * 0.47)
    city(-sky, y - 223)
    for (const x of [411, 734, 986])
      for (let i = 0; i < 8; i++) {
        const d = (t * 0.38 + i / 8) % 1
        dot(x - sky - 38 * d, y - 191 - 29 * d, round(3 + 6 * d), '#695b483f')
      }
    beams(-wall, 0)
    ovens(-shop, y - 69)
    r(0, lineY - 2, view, 4, iron)
    r(0, lineY - 1, view, 1, '#b3a68e')
    for (let i = 0; i < w; i += 242) {
      const x = i - shop
      if (x < -250 || x > view + 22) continue
      const px = x + 32
      for (const delta of [-7, 7]) line(px + delta, lineY, px + delta + 34, y - 79, '#675d50', 2)
      flywheel(px, lineY, 10, t * 3)
      r(x + 24, y - 94, 58, 27, '#655749')
      r(x + 26, y - 92, 54, 4, '#bfb196')
      flywheel(px + 32, y - 76, 20, -t * 1.5)
      const team = (i / 242) % 3
      worker(x + 119, y - 70, t, team !== 1)
      if (team !== 2) at(x + 173, y - 70, () => worker(0, 0, t + 0.4, team === 1), -1, 1)
      else
        for (let j = 0; j < 3; j++) {
          r(x + 157 + j * 2, y - 80 - j * 10, 33, 10, iron)
          r(x + 158 + j * 2, y - 79 - j * 10, 31, 8, '#b29e81')
          r(x + 161 + j * 2, y - 79 - j * 10, 2, 8, cream)
        }
      for (let j = 0; j < 7; j++) r(x + 94 + ((t * 18 + j * 16) % 112), y - 72, 11, 3, '#dccbae')
      for (let j = 0; j < 4; j++) {
        const p = (j / 4 + t * 0.6) % 1
        dot(x + 210 + Math.sin(7 * p) * 4, y - 70 - 34 * p, round(2 + p * 5), '#f8f2d743')
      }
    }
  }
}

// Reciprocating biscuit cutters. The bottom of the die is the collision edge.
export function cutter(x: number, clearance: number, phase: number) {
  at(x, 0, () => {
    const edge = -clearance
    for (const side of [-1, 1]) {
      const a = side * 15
      r(a - 6, -340, 12, 340 + edge - 18, shade)
      r(a - 4, -312, 7, 312 + edge - 18, '#8a7a69')
      r(a - 3, -312, 2, 312 + edge - 18, cream)
      for (let y = edge - 42; y > -276; y -= 32) r(a - 5, y, 10, 5, iron)
    }
    r(-32, -300, 64, 139, shade)
    r(-28, -295, 56, 126, iron)
    r(-37, -176, 74, 12, shade)
    r(-34, -175, 68, 4, cream)
    flywheel(0, -181, 21, (phase * Math.PI * 2) / 2.4)
    r(-32, edge - 32, 64, 29, shade)
    r(-29, edge - 29, 58, 18, '#a78250')
    r(-28, edge - 29, 56, 3, cream)
    for (let i = -26; i <= 18; i += 11)
      poly(iron, i, edge - 11, i + 6, edge - 11, i + 12, edge - 24, i + 6, edge - 24)
    r(-28, edge - 9, 56, 6, '#ac9780')
    for (let i = -27; i <= 23; i += 6) r(i, edge - 5, 4, 5, cream)
    if (phase < 0.32)
      for (const side of [-1, 1])
        for (let i = 0; i < 6; i++) {
          const d = phase / 0.32
          dot(side * (24 + d * (i * 6 + 5)), -Math.sin(d * Math.PI) * (5 + i * 2), round(3 * (1 - d)), cream)
        }
  })
}
