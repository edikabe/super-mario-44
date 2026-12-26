import { rect as r, oval, dot, poly, line, at, layer, white, ink, round, rng, gradient } from './pixels.ts'
import { cloud, wisps } from './clouds.ts'
import type { Platform, Run } from './game.ts'

function villa(x: number, y: number, trim: string) {
  at(x, y, () => {
    r(-25, -36, 53, 36, '#e7a77b')
    r(-23, -35, 49, 32, white)
    poly('#425889', -31, -33, -18, -53, 18, -53, 33, -33)
    poly(white, -23, -31, -7, -54, 9, -31)
    for (const dir of [-1, 1]) {
      line(-7, -55, -7 + dir * 19, -31, trim, 3)
      line(-7, -33, -7 + dir * 8, -41, trim, 2)
    }
    r(-7, -51, 2, 20, trim)
    r(-23, -33, 49, 2, trim)
    r(13, -57, 6, 16, '#ba6954')
    for (const a of [-19, -7, 11])
      for (const b of [-28, -13]) {
        r(a - 2, b, 11, 10, trim)
        r(a, b, 7, 10, '#6fa5c9')
        r(a + 3, b, 1, 10, white)
      }
    r(-29, -18, 59, 3, '#eaaf84')
    r(-26, -20, 54, 2, white)
  })
}
function tent(x: number, y: number, blue: string) {
  at(x, y, () => {
    oval(4, 0, 20, 3, '#bc7f60')
    r(-15, -29, 30, 29, white)
    for (let i = -15; i < 15; i += 6) r(i, -29, 3, 29, blue)
    poly('#393c66', -6, 0, 0, -24, 7, 0)
    poly(blue, -19, -27, 0, -44, 19, -27)
    for (const i of [-13, -3, 7]) poly(white, i, -27, 0, -44, i + 6, -27)
    r(-18, -27, 36, 3, '#39557d')
    r(-18, -27, 36, 1, white)
    r(0, -54, 1, 11, ink)
    poly('#ef5542', 1, -54, 13, -51, 1, -48)
  })
}
function parasol(x: number, y: number, color: string) {
  r(x, y - 20, 2, 21, '#aa6150')
  poly(color, x - 18, y - 15, x - 12, y - 22, x, y - 26, x + 12, y - 22, x + 18, y - 15)
  for (const s of [-1, 1]) poly(white, x, y - 26, x + 4 * s, y - 15, x + 11 * s, y - 15)
}
export function bay(w: number, h: number, base: number) {
  const horizon = base - 99,
    width = w + 820
  // Distant dunes, the remblai and the beach scroll more slowly than the sand banks.
  const background = layer(width, h, () => {
    const rand = rng(44500)
    r(0, 0, width, h, gradient(0, horizon, '#208ded', '#73d8ff', '#fff1c7'))
    wisps(width, horizon, 44500, 'haze', 192)
    for (let x = 66; x < width; x += 211 + rand(45)) {
      const y = Math.max(68, horizon - 102 - rand(21))
      cloud(x, y, x === 66 || !rand(2) ? 'bank' : 'puff')
    }
    if (h > 500) {
      cloud(155, 132, 'bank', 'day', 2)
      cloud(360, horizon - 242, 'puff')
    }
    dot(192, horizon - 112, 42, '#fff5b34d')
    dot(192, horizon - 112, 30, '#fffbc8')
    r(0, horizon, width, h - horizon, gradient(horizon, h - horizon, '#12a9d2', '#46e4da', '#1c82cd'))
    for (let i = 0; i < width * 2; i++)
      r(rand(width), horizon + rand(h - horizon), rand(24), 1 + rand(2), '#ffffff55')
    for (let i = 0; i < width; i += 15) {
      const a = rand(16) + 4
      r(i, horizon - a, 16, a, '#6cb3bd')
      r(i, horizon - a, 14, 2, '#d7f0cc')
    }
    // The foreshore narrows to a point as the bay bends away to the east.
    const depth = (x: number) =>
      round(8 + 80 * (1 - Math.min(1, x / 520)) ** 2 + 48 * Math.max(0, (x - 540) / 660) ** 2)
    for (let x = 0; x < width; x++) {
      const d = depth(x)
      r(x, horizon, 1, d, '#ffda88')
      r(x, horizon, 1, d * 0.43, '#ffe9ac')
      r(x, horizon + d - 2, 1, 4, '#ffbf74')
      r(x, horizon + d + 1, 1, 4, white)
      r(x, horizon + d + 5, 1, 5, '#99f6db')
    }
    for (let x = 0; x < width; x += 8) {
      const y = horizon + round(depth(x) * 0.25)
      dot(x, y - 8, 11, '#1c786b')
      dot(x, y - 10, 9, '#52a765')
      r(x, y, 8, 3, '#cb8c6b')
    }
    for (const x of [18, 78, 149, 208, 345, 584, 718, 865, 938, 999])
      villa(x, horizon + round(depth(x) * 0.24), x % 2 ? '#b74a46' : '#326294')
    for (let x = 21; x < width; x += 52) {
      const d = depth(x)
      if (d > 22)
        at(x, horizon + d * 0.73, () => parasol(0, 0, x % 3 ? '#fb5944' : '#188dca'), Math.min(1, d / 58))
    }
    for (const x of [291, 481, 680, 826, 1078]) {
      const y = horizon + depth(x) + 29
      r(x, y - 30, 1, 30, ink)
      poly(white, x - 1, y - 29, x - 1, y - 4, x - 15, y - 4)
      poly('#ff7055', x + 2, y - 25, x + 13, y - 4, x + 2, y - 4)
      poly('#45517b', x - 17, y - 3, x + 18, y - 3, x + 12, y + 2, x - 13, y + 2)
    }
  })
  return (cam: number, t: number) => {
    background(-cam * 0.32, 0)
    for (let i = 0; i < 25; i++)
      r(((i * 97 + t * 12) % (w + 14)) - 14, base + 3 + ((i * 37) % (h - base)), 8, 1, white)
    for (let i = 0; i < 4; i++) {
      const x = w - ((i * 33 + cam * 0.18 + t * 14) % (w + 40)),
        y = horizon - 95 + Math.sin(i + t) * 10
      for (const side of [-1, 1]) line(x, y, x + side * 6, y + Math.sin(i + t * 4) * 4 - 2, ink, 2)
    }
  }
}
export function sand(p: Platform, h: number) {
  const rand = rng(p.x + 44),
    w = p.w
  if (p.x < 0) {
    tent(43, 0, '#1e70bb')
    parasol(152, 0, '#ff553b')
  }
  if (p.x === 760) tent(25, 0, '#ed4b3b')
  if (p.x === 1585) {
    tent(262, 0, '#e54f45')
    tent(218, 0, '#246fc1')
    parasol(163, 0, '#fc523b')
  }
  r(0, 0, w, h, '#693e45')
  r(2, 2, w - 4, h, gradient(0, h, '#ffe68a', '#e29350', '#b45749'))
  r(2, 2, w - 4, 4, '#fff6bb')
  for (let x = 3; x < w - 12; x += 9) r(x, 5, 9, rand(6) + 2, '#ffed97')
  for (let i = 0; i < (w * h) / 94; i++)
    r(3 + rand(w - 11), 13 + rand(h - 13), rand(5) + 1, rand(2) + 1, rand(2) ? '#fff4b65e' : '#ac513b57')
}
export function kite(run: Run, t: number) {
  const lift = Math.min(1, run.kite / 1.35),
    anchor = run.stage.end + 27
  const x = anchor + 25 + lift * 65 + Math.sin(t * 3) * 6,
    y = -46 - lift * 127 + Math.sin(t * 5) * 5
  line(anchor, -5, x, y, ink)
  r(anchor - 2, -12, 4, 12, '#703835')
  for (let i = 0; i < 6; i++) {
    const a = x - i * 5 + Math.sin(t * 6 + i) * 4,
      b = y + 18 + i * 5
    poly(i % 2 ? white : '#ff4934', a - 4, b - 4, a + 4, b, a - 4, b + 3)
  }
  at(x, y, () => {
    poly(ink, -20, -4, 0, -22, 20, -4, 0, 22)
    poly('#ff5138', -17, -4, 0, -19, 17, -4, 0, 19)
    poly('#ffdc45', 0, -19, 0, -4, 17, -4)
    poly('#ffdc45', 0, -4, 0, 19, -17, -4)
  })
}
