import { cloud } from './clouds.ts'
import { passageDuration } from './game.ts'
import {
  at,
  dot,
  gradient,
  ink,
  layer,
  line,
  opacity,
  oval,
  poly,
  rect as r,
  rng,
  round,
  sprite,
  text,
  white,
} from './pixels.ts'

// Rear view: the same cap, gloves and overalls as the supplied running poses.
const back = [
  '     ######     ',
  '    #rrrrrr#    ',
  '   #rrrrrrrr#   ',
  '   #drrrrrrd#   ',
  '   #shhhhhhs#   ',
  '   #shhhhhhs#   ',
  '    #hhhhhh#    ',
  '   #rrbrrbrr#   ',
  '  #rrrbrrbrrr#  ',
  ' #wwrbbbbbbrr#  ',
  ' #wwwbbbbbbbw#  ',
  '  ##bbbbbbbww#  ',
  '   #bbbbbbb##   ',
  '   #bbb#bbb#    ',
  '   #hhh#bb#     ',
  '   #ooo#hh#     ',
  '    ####hhh#    ',
  '       #####    ',
]
function runner(x: number, y: number, t: number) {
  const step = Math.floor(t * 12)
  oval(x, y + 1, 19, 4, '#211d3980')
  at(
    x,
    y - 36 - (step % 2) * 3,
    () =>
      at(-8, 0, () =>
        sprite(back, {
          '#': ink,
          r: '#fa3c26',
          d: '#bf2523',
          h: '#663624',
          s: '#ffbf88',
          o: '#efa54a',
          b: '#214fd0',
          w: '#fffded',
        }),
      ),
    step % 4 < 2 ? 2 : -2,
    2,
  )
}

// Look down the deck, never at a second road beside it. Each pylon and its
// stays share the same perspective projection as the stripes and guardrails.
export function crossing(w: number, h: number) {
  const center = round(w / 2),
    horizon = round(h * 0.46),
    depth = h - horizon,
    span = Math.min(w * 0.67, h * 1.14)
  const sky = layer(w, h, () => {
    const rand = rng(1975)
    r(0, 0, w, h, gradient(0, horizon, '#5759ab', '#f58e80', '#ffe697'))
    const sun = w * 0.27
    dot(sun, horizon - 53, 41, '#ffe18455')
    dot(sun, horizon - 53, 29, '#fff4c0')
    for (let i = 0; i < w; i += 133)
      cloud(i + rand(100), horizon - 24 - rand(104), rand(2) ? 'bank' : 'tuft', 'dusk')
    r(0, horizon, w, depth, gradient(horizon, depth, '#ffb57d', '#887ea1', '#335591'))
    for (let i = 0; i < w; i += 3) {
      const y = rand(7) + 3
      r(i, horizon - y, 5, y + 3, '#765577')
      if (rand(9) === 0) r(i, horizon - y, 3, 2, '#ffd772')
    }
    for (let i = 0; i < w; i++) {
      const y = rand(depth)
      r(rand(w), horizon + y, 3 + rand(14), 1, rand(2) ? '#ffdda460' : '#634d9466')
      if (i % 4 === 0) r(sun + rand(46) - 26, horizon + y, rand(13) + 3, 2, '#fff3ac72')
    }
  })
  const scale = (z: number) => 1 / (1 + 5 * Math.max(-0.14, z))
  const deck = (s: number) => horizon + depth * s
  const side = (s: number, sign: number) => center + sign * span * s
  function pylon(z: number) {
    const s = scale(z),
      bottom = deck(s),
      height = h * 1.62 * s,
      top = bottom - height
    for (const sign of [-1, 1]) {
      const foot = side(s, sign)
      // Fans of stays on both faces of the red and white inverted V.
      for (const dir of [-1, 1])
        for (let i = 0; i < 8; i++) {
          const f = 0.04 + i * 0.062,
            k = scale(z + dir * (0.23 - 0.024 * i))
          line(
            center + (foot - center) * f,
            top + height * f,
            side(k, sign),
            deck(k),
            '#fff1c8',
            Math.max(1, round(3 * s)),
          )
        }
      for (let j = 0; j < 12; j++) {
        const f = j / 12,
          g = (j + 1) / 12
        const x1 = center + (foot - center) * f,
          x2 = center + (foot - center) * g
        const a = top + height * f,
          b = top + height * g
        const thick = Math.max(2, round(18 * s))
        poly(
          j % 2 ? '#fff5db' : '#df3328',
          x1 - thick,
          a,
          x1 + thick,
          a,
          x2 + thick,
          b + 1,
          x2 - thick,
          b + 1,
        )
        line(x1 + thick - 1, a, x2 + thick - 1, b, j % 2 ? '#c5aec1' : '#922439', Math.max(1, round(6 * s)))
      }
    }
    dot(center, top, Math.max(1, round(6 * s)), '#ff5238')
  }
  return (age: number) => {
    const progress = age / passageDuration.bridge
    const travel = progress * 1.21
    sky(0, 0)
    const arrive = Math.max(0, (progress - 0.73) / 0.27)
    if (arrive) {
      const bank = horizon + round(depth * arrive)
      r(0, horizon, w, bank - horizon, '#dbb87b')
      r(0, bank, w, 3, '#fff0bb')
      const random = rng(44)
      for (let i = 0; i < 36; i++) {
        const x = center + (((i - 17.5) * w) / 28) * (1 + arrive)
        const size = (24 + random(29)) * arrive
        const sand = round(size * 0.42)
        oval(x, horizon + 6, sand * 3, sand, i % 2 ? '#f2cd88' : '#d99d63')
        if (i % 2 === 0) continue
        r(x, horizon - size, 4, size + 5, '#694456')
        for (const sign of [-1, 1]) {
          line(x + 1, horizon - size * 0.4, x + sign * size * 0.38, horizon - size * 0.8, '#694456', 2)
          oval(x + sign * size * 0.33, horizon - size * 0.8, sand, round(size * 0.28), '#30535b')
        }
        oval(x, horizon - size, sand, round(size * 0.26), '#497261')
      }
    }
    // Lane markings are anchored to the deck, so they accelerate towards the viewer.
    poly('#595773', center, horizon, center + span, h + 1, center - span, h + 1)
    for (const sign of [-1, 1]) {
      const x = side(1, sign)
      poly('#434565', center, horizon, x, h + 1, side(0.84, sign), h + 1)
      poly(white, center, horizon, side(0.84, sign), h + 1, side(0.815, sign), h + 1)
      for (let i = 0; i < 44; i++) {
        const z = i * 0.061 - travel
        if (z < -0.04) continue
        const a = scale(z),
          b = scale(z + 0.031)
        poly(
          '#ffeacb',
          side(a * 0.267, sign),
          deck(a),
          side(a * 0.293, sign),
          deck(a),
          side(b * 0.293, sign),
          deck(b),
          side(b * 0.267, sign),
          deck(b),
        )
      }
    }
    for (const position of [0.83, 0.41]) {
      const z = position - travel
      if (z > -0.14) opacity((z + 0.14) / 0.04, () => pylon(z))
    }
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 3; j++)
        line(center, horizon, side(1, sign), h - depth * (0.06 + j * 0.06), '#305c8d', 2)
      for (let i = 71; i >= 0; i--) {
        const z = i * 0.04 - travel
        if (z < -0.1) continue
        const s = scale(z),
          x = side(s, sign),
          y = deck(s)
        r(x, y - depth * 0.18 * s, Math.max(1, s * 5), depth * 0.18 * s, '#253f69')
        if (i % 4 === 0) {
          r(x, y - h * 0.54 * s, Math.max(1, 5 * s), h * 0.54 * s, '#24365c')
          line(x, y - h * 0.54 * s, x - sign * 30 * s, y - h * 0.56 * s, '#24365c', 2)
          oval(x - sign * 29 * s, y - h * 0.56 * s, round(9 * s), round(4 * s), '#fff5ab')
        }
      }
    }
    if (arrive > 0) {
      const x = center,
        y = horizon - 68
      opacity(arrive * 3, () => {
        r(x - 76, y - 18, 152, 36, ink)
        r(x - 74, y - 16, 148, 32, white)
        r(x - 72, y - 14, 144, 28, '#ce3735')
        r(x - 69, y - 11, 138, 22, white)
        text('SAINT-BREVIN', x, y + 1, 21, ink)
      })
    }
    runner(center + span * 0.375, h * 0.86, age)
    opacity(Math.max(1 - age * 6, (progress - 0.96) * 25), () => r(0, 0, w, h, ink))
  }
}
