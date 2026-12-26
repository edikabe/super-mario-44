import { scoundrel } from './count-art.ts'
import { rect as r, oval, dot, poly, line, at, layer, white, ink, round, sprite } from './pixels.ts'
import { biscuit, sparkle } from './art.ts'
import { castle } from './scenery.ts'
import type { Run } from './game.ts'

// Draw vertical slices so the ermine canton and the nine stripes move together.
export function gwennHaDu(x: number, y: number, t: number) {
  const black = '#11152a'
  r(x - 1, y - 40, 4, 43, ink)
  r(x, y - 38, 1, 39, white)
  dot(x, y - 40, 3, '#ffcb43')
  const fly = (u: number) => round(Math.sin(u * 0.15 - t * 4) * u * 0.06)
  for (let u = 0; u < 54; u++) {
    const top = y - 35 + fly(u)
    for (let i = 0; i < 9; i++) r(x + 1 + u, top + i * 3, 1, 3, (u < 25 && i < 5) || i % 2 ? white : black)
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < (j === 1 ? 3 : 4); i++) {
      const u = 3 + 6 * i + (j === 1 ? 3 : 0),
        v = y - 34 + j * 5 + fly(u)
      r(x + u, v, 1, 3, black)
      r(x + u - 1, v + 2, 3, 1, black)
      r(x + u, v + 3, 1, 1, black)
    }
}

// Waving pose and dress adapted from the supplied video at 1:56, mirrored
// to face the player, with a white lace headdress and a Breton sash.
// A tall lace cylinder, a dark ribbon and the flared wings of a Bigouden coiffe.
const lace = [
  '    ## # ##    ',
  '   #ww#w#ww#   ',
  '   #wwwwwwa#   ',
  '   #wawawwa#   ',
  '   #wwwwwwa#   ',
  '   #wwawawa#   ',
  '   #wawwwaa#   ',
  '   #wwawawa#   ',
  '   #wwwwwwa#   ',
  '   #wawawwa#   ',
  '   #wwwwwwa#   ',
  '  ##kkkgkkk##  ',
  ' #wwwwwwwwwww# ',
  '#wwaa#####aaww#',
  '#wa##     ##aw#',
  ' ##         ## ',
]
const dress = [
  '   #wwgggggww#  ',
  '   #ggggggggg#  ',
  '   #gssggsgggg# ',
  '   #sbssbssgg#  ',
  '   #sbssbssgg#  ',
  '   #sssssseggg# ',
  '    #sspssggg#  ',
  '   #ppwwwppgg#  ',
  '  #ppppbbpppg#  ',
  '   #pppppppw#   ',
  '    #kwkwksw#   ',
  '   #pppppppd#   ',
  '   #plllppppd#  ',
  '  #plllllpppd#  ',
  ' #pllllllppppd# ',
  ' #pllllllpppppd#',
  '#pwwwwwwwwwwwpd#',
  '#dddddddddddddd#',
  ' ############## ',
]
function princess(x: number, t: number, walking: boolean) {
  const bob = walking ? Math.abs(Math.sin(t * 12)) * 3 : Math.sin(t * 4)
  oval(x, -1, 17, 3, '#14162c77')
  at(
    x,
    -38 - bob,
    () => {
      at(-8, 0, () =>
        sprite(dress, {
          '#': ink,
          w: white,
          g: '#ffca32',
          s: '#ffe3af',
          b: '#28568a',
          e: '#31d5ee',
          p: '#ff72a1',
          l: '#ff9dbe',
          d: '#d03879',
          k: ink,
        }),
      )
      at(-7, -13, () => sprite(lace, { '#': ink, w: '#ffffff', a: '#8cbbe2', k: '#292546', g: '#ffcb44' }))
      const hand = 5 + 2 * Math.sin(8 * t)
      line(-5, 8, -10, hand, ink, 3)
      line(-5, 8, -10, hand, white, 2)
      dot(-10, hand, 2, white)
    },
    2,
  )
}
// A heraldic shorthand, not a reconstruction of the original masonry (docs/hermine.md).
function escutcheon() {
  for (const [w, color] of [
    [19, ink],
    [17, '#e69835'],
    [15, '#ffdc77'],
    [13, '#fffdf5'],
  ] as const) {
    poly(color, -w, -w, w + 1, -w, w + 1, 3, w - 3, w - 6, 0, w + 3, 3 - w, w - 6, -w, 3)
  }
  for (const [x, y] of [
    [0, -9],
    [-6, -5],
    [6, -5],
  ])
    poly('#11152a', x - 3, y, x, y - 3, x + 3, y, x, y + 3)
  poly('#11152a', 0, -6, 4, 3, 9, 8, 4, 7, 4, 11, 0, 8, -4, 11, -4, 7, -9, 8, -4, 3)
}
const heart = [' rr rr ', 'rwwrrrr', 'rwrrrrr', 'rrrrrrr', ' rrrrr ', '  rrr  ', '   r   ']
const walls = layer(440, 308, () => at(220, 308, () => castle(0, 0), 2))
export function finale(run: Run, t: number, arrival: number) {
  const gate = run.stage.end + 96
  const open = Math.min(1, arrival / 0.95),
    walk = Math.max(0, Math.min(1, (arrival - 1) / 1.4))
  walls(gate - 220, -308)
  gwennHaDu(gate - 140, -187, t)
  at(gate, 0, () => {
    for (const side of [-1, 1]) {
      r(side * 44 - 4, -56, 8, 56, ink)
      r(side * 44 - 2, -54, 4, 54, '#b17562')
      dot(side * 44, -57, 10, '#ffee9888')
      dot(side * 44, -57, 5, '#ff9b23')
      dot(side * 44, -58, 3, white)
    }
    for (const [size, color] of [
      [37, ink],
      [34, '#f9d79c'],
      [29, '#251d44'],
    ] as const) {
      dot(0, -45, size, color)
      r(-size, -45, 2 * size + 1, 45, color)
    }
    r(-32, -90, 64, 6, ink)
    r(-30, -89, 60, 3, '#ffcd70')
    at(0, -109, escutcheon)
  })
  princess(gate + (run.x + 46 - gate) * walk, t, walk > 0 && walk < 1)
  if (open < 1)
    at(gate, 0, () => {
      const bottom = -open * 74
      for (let x = -24; x <= 24; x += 8) {
        const top = -45 - Math.sqrt(29 * 29 - x * x)
        if (top >= bottom) continue
        r(x - 1, top, 3, bottom - top, ink)
        r(x - 1, top, 1, bottom - top, '#8397ba')
      }
      for (let y = bottom - 5; y > -54; y -= 18) {
        r(-26, y, 52, 4, ink)
        r(-26, y, 52, 1, '#8397ba')
      }
    })
  if (arrival > 2.3 && (!run.perfect || arrival < 4.9 || arrival > 8.5))
    at(run.x + 15, -76 + Math.sin(t * 4) * 3, () => sprite(heart, { r: '#ff3656', w: white }), 2)
  bonus(run, t, arrival - 6.4)
}
// 22 lights per digit: each trio of biscuits in a perfect run becomes one point of the 44.
const four = ['000110', '001110', '011110', '110010', '111111', '000110', '000110']
const lights = four.flatMap((row, j) => [...row].flatMap((v, i) => (v === '1' ? [[i, j]] : [])))
function bonus(run: Run, t: number, arrival: number) {
  if (!run.perfect || arrival < 0 || arrival > 4) return
  for (let n = 0; n < 2; n++)
    for (const [i, [col, row]] of lights.entries()) {
      const p = Math.min(1, Math.max(0, (arrival - (n * lights.length + i) * 0.037) / 0.82))
      if (!p) continue
      const x = run.x + (2 + (n * 7 + col - 6) * 12) * p
      const y = -35 + (row * 11 - 148) * p - 45 * Math.sin(p * Math.PI)
      dot(x, y, 7, '#271a4aca')
      dot(x, y, 6, '#ffbc3c4d')
      biscuit(x, y, t, true)
      if (p === 1) sparkle(x + 5, y - 6, round(3 * Math.sin(t * 6 + i)), white)
    }
}
function crown(x: number, y: number) {
  at(x, y, () => {
    poly(ink, -15, -10, -6, -4, 0, -15, 6, -4, 15, -10, 10, 7, -10, 7)
    poly('#ffcd14', -13, -8, -6, -2, 0, -12, 6, -2, 13, -8, 9, 6, -9, 6)
    r(-10, 3, 20, 3, '#ff8444')
    r(-9, 2, 18, 1, white)
    dot(0, 0, 2, '#fa5345')
    dot(0, -10, 2, white)
  })
}
// The winter coat is white except for the very end of the tail.
function ermine(x: number, y: number, t: number, direction: number, running: boolean) {
  const stride = running ? Math.sin(22 * t) : 0
  at(
    x,
    y,
    () => {
      const tail = -12 + Math.sin(8 * t) * 5
      for (const [w, color] of [
        [4, ink],
        [3, '#e1eaff'],
      ] as const) {
        line(-5, -6, -12, -6, color, w)
        line(-12, -6, -16, tail, color, w)
      }
      dot(-16, tail, 3, ink)
      dot(-17, tail - 1, 2, '#0b1331')
      for (const s of [-1, 1]) {
        r(s * (4 + 2 * stride) - 1, -4, 4, 4, ink)
        r(s * (4 + 2 * stride), -3, 3, 2, '#d7e5ff')
      }
      oval(0, -6, 9, 5, ink)
      oval(0, -6, 8, 4, '#c3d6ff')
      oval(0, -7, 8, 3, '#fff')
      at(1, running ? -16 : -19, () =>
        sprite(
          [
            '  ###   ##   ',
            ' #wpw###pw#  ',
            ' #wwwwwwww#  ',
            '  #wwwwwkw#  ',
            '  #wwwwwkw###',
            '  #awwwwwwwk#',
            '  #awwwwwww# ',
            '  #awww####  ',
            '  #ggggg#    ',
            '  #awwwg#    ',
            '   awwww#    ',
            '   awwww#    ',
            '   awww#     ',
          ],
          { '#': ink, w: '#fff', a: '#c3d6ff', k: '#06091b', p: '#ffacaf', g: '#ffa11f' },
        ),
      )
    },
    direction * 2,
    2,
  )
}
const progress = (t: number) => Math.max(0, Math.min(1, t))
// A second curtain call. Local coordinates are relative to the rescuer.
export function curtainCall(run: Run, t: number, arrival: number) {
  const age = arrival - 3.5
  if (!run.perfect || age < 0) return
  at(run.x, 0, () => {
    const snatch = progress(age / 1.6),
      escape = progress((age - 1.6) / 1.8)
    const thief = -185 + snatch * 162 - escape * 420
    const jump = Math.max(0, 1 - Math.abs(age - 1.6) / 0.38)
    if (escape < 1) scoundrel(thief, -24 * jump - 4 * Math.abs(Math.sin(age * 12)), age < 1.6 ? 1 : -1, t)
    const leap = progress((age - 1.65) / 1.1),
      chase = progress((age - 2.75) / 0.58),
      back = progress((age - 3.33) / 1.42)
    const x = 96 - 198 * leap - 76 * chase + 137 * back
    const y =
      -109 * (1 - leap) - 49 * Math.sin(leap * Math.PI) - Math.abs(Math.sin(t * 10)) * 9 * chase * (1 - back)
    if (leap > 0) {
      for (let i = 0; i < 18; i++) {
        const a = i * 2.4 + t
        sparkle(x + Math.cos(a) * 42, y - 16 + Math.sin(a) * 24, 1 + (i % 3), '#a4fcff')
      }
      ermine(x, y, t, back > 0 ? 1 : -1, back < 1)
    }
    if (age < 1.6) crown(0, -47)
    else if (age < 2.32) crown(thief - 3, -43 - 24 * jump)
    else if (age < 3.33) {
      const p = progress((age - 2.32) / 1.01)
      crown(-194 + 35 * p, -43 + 14 * p - 103 * Math.sin(p * Math.PI))
    } else {
      const p = progress((age - 4.25) / 0.75)
      crown((x + 19) * (1 - p), -29 - 18 * p - 49 * Math.sin(p * Math.PI))
    }
  })
}
