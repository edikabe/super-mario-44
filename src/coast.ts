import { cloud, wisps } from './clouds.ts'
import { rect as r, dot, poly, line, at, layer, white, ink, text, rng, gradient } from './pixels.ts'
import type { Platform, Run } from './game.ts'

export function brevin(w: number, h: number, base: number) {
  const width = w + 1024,
    horizon = base - 59
  const backdrop = layer(width, h, () => {
    const rand = rng(14)
    const colors = ['#229be3', '#a0e3ff', '#fff3b7']
    r(0, 0, width, h, gradient(0, horizon, ...colors))
    wisps(width, horizon, 14)
    for (let x = 73; x < width; x += 222) cloud(x, horizon - 123 - rand(26), rand(2) ? 'bank' : 'puff')
    for (const x of [198, 839]) {
      dot(x, horizon - 139, 45, '#ffebc343')
      dot(x, horizon - 139, 29, '#fffbdd')
    }
    at(0, horizon, () => {
      // Fishing huts on stilts, with their suspended square nets.
      for (let x = 78; x < width; x += 268) {
        for (let a = -32; a < 36; a += 16) r(x + a, -49, 3, 50, '#61465b')
        r(x - 36, -51, 78, 6, ink)
        r(x - 24, -85, 46, 34, '#bd6340')
        r(x - 23, -84, 44, 8, '#da8853')
        poly(ink, x - 31, -84, x, -105, x + 28, -84)
        r(x - 11, -75, 18, 24, ink)
        r(x - 10, -74, 15, 12, '#fcaf59')
        line(x + 24, -50, x + 102, -96, ink, 3)
        line(x + 103, -94, x + 103, -49, ink)
        for (let j = -38; j <= 38; j += 8) line(x + 103, -49, x + 103 + j, -22, ink)
        line(x + 63, -23, x + 143, -23, ink, 2)
        poly('#726380', x + 63, -22, x + 104, -10, x + 143, -22)
      }
      r(0, 0, width, h - horizon, gradient(0, h - horizon, '#5cb8c0', '#224787'))
      for (let i = 0; i < width * 2; i++)
        r(
          rand(width),
          rand(h - horizon),
          rand(24),
          1 + rand(2),
          ['#ffd19d88', '#379ad5', '#eef4ff55'][rand(3)],
        )
    })
  })
  return (cam: number, t: number) => {
    backdrop(-cam * 0.38, 0)
    for (let i = 0; i < 45; i++)
      r(
        ((i * 179 + t * 9) % (w + 30)) - 25,
        horizon + 6 + ((i * 37) % (h - horizon - 6)),
        3 + (i % 12),
        1,
        white,
      )
    for (let i = 0; i < 5; i++) {
      const x = w - ((i * 29 + cam * 0.18 + t * 14) % (w + 40)),
        y = horizon - 127 + Math.sin(i + t) * 8
      for (let side of [-1, 1]) line(x, y, x + side * 6, y + Math.sin(i + t * 4) * 4 - 2, ink, 2)
    }
  }
}
// Fictional shipping lines for the port of Saint-Nazaire.
const carriers = [
  ['MOUET’FRET', '#154490', white],
  ['LOIR’BOX', '#acd4da', ink],
  ['QUAIKO', '#f9ba36', ink],
  ['CREVET’CO', '#c22275', white],
  ['VAGABÔ', '#2173aa', white],
  ['BISCOT', '#b53c32', white],
  ['SEL EXPRESS', '#146943', white],
  ['GRUE BLEUE', '#ff912b', ink],
] as const
export function cargo(p: Platform, h: number, index: number) {
  const [name, c, lettering] = carriers[index % carriers.length]
  for (const x of [7, p.w - 9]) {
    r(x, -h, 3, h, ink)
    r(x, -h, 1, h, '#8e8d9f')
    r(x - 2, -4, 7, 5, ink)
  }
  r(0, 0, p.w, 36, ink)
  r(2, 2, p.w - 4, 31, c)
  r(2, 2, p.w - 4, 3, '#ffe38b')
  for (let j = 5; j < p.w - 6; j += 7) {
    r(j, 7, 3, 23, '#10193766')
    r(j, 7, 1, 23, '#ffffff77')
  }
  const size = Math.min(20, Math.floor((p.w - 8) / (name.length * 0.42)))
  r(4, 10, p.w - 8, 17, c)
  text(name, p.w / 2, 19, size, lettering)
}
export function surf(run: Run) {
  for (const { x, y, height, warning } of run.waves) {
    if (height > 0) {
      for (let i = -13; i <= 13; i += 3) {
        const h = height * (1 - Math.abs(i) / 26) + Math.sin(i * 12 + run.clock * 18) * 3
        r(x + i, y - h, 4, h, '#1286de')
        r(x + i, y - h, 3, h * 0.75, '#40ddff')
        dot(x + i, y - h, 3, white)
        r(x + i * 1.23, y - h - 7 - 5 * Math.sin(i + run.clock * 17), 2, 3, '#a0f4ff')
      }
    } else if (warning) {
      for (let i = -12; i <= 12; i += 4) dot(x + i, y - 3 - Math.sin(i + run.clock * 20) * 2, 2, '#93edff')
    }
    r(x - 17, y, 34, 6, ink)
    r(x - 15, y + 1, 30, 3, '#2cbcf6')
  }
}
