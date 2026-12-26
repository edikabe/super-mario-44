import {
  rect as r,
  oval,
  dot,
  poly,
  line,
  at,
  layer,
  white,
  ink,
  round,
  rng,
  gradient,
  sprite,
} from './pixels.ts'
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
export function nightSky(w: number, h: number, base: number) {
  const horizon = base - 25,
    width = w + 1024
  const sky = layer(width, h, () => {
    const rand = rng(1532)
    r(0, 0, width, h, gradient(0, horizon, '#10123b', '#473782', '#c0558f', '#ffb764'))
    for (let i = 0; i < 450; i++) r(rand(width), rand(horizon), 1, 1, white)
    for (const x of [180, 788]) {
      dot(x, horizon - 150, 41, '#ffe69033')
      dot(x, horizon - 150, 31, '#fff6b8')
    }
    for (let x = 0; x < width; x += 26) {
      const y = horizon - 17 - rand(36)
      r(x, y, 26, horizon - y, '#49355e')
      poly('#322855', x - 4, y, x + 12, y - 19, x + 28, y)
      for (let j = x + 3; j < x + 23; j += 7)
        for (let k = y + 4; k < horizon - 6; k += 11) r(j, k, 4, 6, rand(3) ? '#ffbb5b' : '#1b214c')
    }
    at(353, horizon, () => castle(0, 0))
    r(0, horizon, width, h - horizon, gradient(horizon, h - horizon, '#484792', '#192350'))
    for (let i = 0; i < width * 2; i++)
      r(rand(width), horizon + rand(h - horizon), rand(14) + 1, 1, rand(4) ? '#776baf' : '#ffc487')
  })
  return (cam: number, t: number) => {
    sky(-cam * 0.38, 0)
    for (let i = 0; i < 20; i++)
      sparkle((i * 177.5) % w, horizon - 80 - ((i * 83) % (horizon - 80)), round(2 * Math.sin(i + t * 2)))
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
const heart = [' rr rr ', 'rwwrrrr', 'rwrrrrr', 'rrrrrrr', ' rrrrr ', '  rrr  ', '   r   ']
const walls = layer(440, 308, () => at(220, 308, () => castle(0, 0), 2))
export function finale(run: Run, t: number, arrival: number) {
  const gate = run.stage.end + 115
  const open = Math.min(1, arrival / 0.95),
    walk = Math.max(0, Math.min(1, (arrival - 1) / 1.4))
  walls(gate - 220, -308)
  gwennHaDu(gate + 24, -102, t)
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
  if (arrival > 2.3)
    at(run.x + 15, -76 + Math.sin(t * 4) * 3, () => sprite(heart, { r: '#ff3656', w: white }), 2)
  bonus(run, t, arrival - 2.4)
}
// 22 lights per digit: each trio of biscuits in a perfect run becomes one point of the 44.
const four = ['000110', '001110', '011110', '110010', '111111', '000110', '000110']
const lights = four.flatMap((row, j) => [...row].flatMap((v, i) => (v === '1' ? [[i, j]] : [])))
function bonus(run: Run, t: number, arrival: number) {
  if (!run.perfect || arrival < 0) return
  for (let n = 0; n < 2; n++)
    for (const [i, [col, row]] of lights.entries()) {
      const p = Math.min(1, Math.max(0, (arrival - (n * lights.length + i) * 0.037) / 0.82))
      if (!p) continue
      const x = run.x + (23 + (n * 7 + col - 6) * 12) * p
      const y = -35 + (row * 11 - 135) * p - 45 * Math.sin(p * Math.PI)
      dot(x, y, 7, '#271a4aca')
      dot(x, y, 6, '#ffbc3c4d')
      biscuit(x, y, t, true)
      if (p === 1) sparkle(x + 5, y - 6, round(3 * Math.sin(t * 6 + i)), white)
    }
  if (arrival > 2.65) {
    at(run.x, -47, () => {
      poly('#ffcd14', -13, -8, -6, -2, 0, -12, 6, -2, 13, -8, 9, 6, -9, 6)
      r(-10, 3, 20, 3, '#ff8444')
      dot(0, 0, 2, '#fa5345')
      dot(0, -10, 2, white)
    })
  }
}
