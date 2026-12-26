import { at, dot, ink, line, oval, poly, rect as r, sprite, white } from './pixels.ts'
import { sparkle } from './art.ts'
import type { Count } from './count.ts'

const gold = '#ffbd30',
  ruby = '#ea284c',
  wine = '#921433',
  dark = '#27142d',
  ivory = '#ffe7b0'
// Pixel adaptation of Julien’s drawing reference, facing right. Keep the red
// eyebrows, two horns and the double curve of the muzzle clear of the costume.
const portrait = [
  '           ####  #          ',
  '       ####roor##r##        ',
  '   #  #rrroorrrrrrrr#  #    ',
  '  #w##rorrrrrrrrrrr#r##s#   ',
  '  #ws#rrrrrrrrrrrrrrr##s#   ',
  ' #wws#rr###########rrr#s#   ',
  ' #wwss##rrr#ggggggg####s#   ',
  ' #swss#rorrr#ggggggg#rr#    ',
  '  #ss#rorrrrr#ggggg#ror#    ',
  '  #hh#rr##rrrr##gg#rr#r#    ',
  '  g##gg#ww##rrr#ggr##g#     ',
  '  #gggg#wwr###r#g##rw#s##   ',
  '  #ggggg#wr###ggg##r#ssss#  ',
  '  #g######ww##gg#####swwss# ',
  '  ##swwsss######sssss#ssss# ',
  '  #swssssssss##ss##sssssss# ',
  ' #swsss##ssssssssss#ssssss# ',
  ' #ssss#ww##ssssssssssssssh# ',
  ' #hsss#w###hhsssssssssshh#  ',
  '  #hss#rrr####hhhhhhhh###   ',
  '   #hss##rr##ww########w#   ',
  '    #hsss##rrww#rrr#ww###   ',
  '     ##hss#w#r#rrr##w#ss#   ',
  '       #hs#w#rrrr##sssss#   ',
  '       #hss######ssssssh#   ',
  '        #hhsssssssssshh#    ',
  '         ##############     ',
]
const colors = {
  '#': dark,
  s: '#ffd092',
  h: '#de874c',
  o: '#ff8737',
  r: '#f43a18',
  g: '#078947',
  w: '#fffdf0',
}
function head(stunned: boolean) {
  sprite(portrait, colors)
  if (stunned) {
    for (const x of [11, 19]) {
      line(x - 1, 11, x + 1, 13, dark)
      line(x - 1, 13, x + 1, 11, dark)
    }
  }
}
function shell() {
  oval(0, 0, 13, 14, dark)
  oval(0, 0, 12, 13, ivory)
  oval(-1, -1, 11, 11, '#08583f')
  oval(-3, -3, 8, 8, '#0c9a50')
  for (const [x, y, dx, dy] of [
    [-10, 4, -6, 0],
    [-9, -5, -5, -5],
    [-3, -10, -2, -6],
    [5, -9, 3, -6],
    [-2, 0, -4, -5],
  ]) {
    dot(x, y, 3, dark)
    dot(x, y, 2, '#b85433')
    const w = dy === 0 ? 0 : 3,
      h = dx <= -5 ? 3 : 1
    poly(dark, x - w, y + h, x + dx * 1.35, y + dy * 1.35, x + w, y - h, x + 1, y + 1)
    poly(ivory, x - w, y + h - 1, x + dx, y + dy, x + w, y - h + 1, x, y + 1)
  }
}
function curls() {
  for (const [x, y] of [
    [-6, -37],
    [-8, -33],
    [-7, -29],
    [-6, -25],
  ]) {
    dot(x, y, 3, dark)
    dot(x, y, 2, '#b3a5cd')
    r(x - 1, y - 2, 3, 2, white)
    r(x, y, 1, 1, '#64548b')
  }
}
function coronet() {
  poly(dark, -7, 0, -9, -8, -3, -5, 0, -10, 3, -5, 8, -8, 6, 0)
  poly(gold, -6, -1, -8, -7, -3, -4, 0, -8, 3, -4, 7, -7, 5, -1)
  r(-6, -2, 12, 1, white)
  r(-1, -4, 2, 3, ruby)
}
export function scoundrel(x: number, y: number, direction: number, t: number) {
  at(
    x,
    y,
    () => {
      const step = Math.sin(t * 24) * 3
      for (const side of [-1, 1]) {
        r(side * (4 + step) - 2, -6, 6, 6, dark)
        r(side * (4 + step) - 1, -4, 4, 3, gold)
      }
      at(-7, -14, shell, 0.65)
      oval(0, -12, 9, 8, ink)
      oval(0, -12, 7, 6, wine)
      r(-5, -10, 11, 1, gold)
      at(-9, -39, () => head(true))
    },
    direction,
    1,
  )
}
function claw(x: number, y: number) {
  dot(x, y, 5, dark)
  dot(x, y, 4, gold)
  for (const i of [-2, 1]) {
    r(x + i, y, 3, 4, dark)
    r(x + i, y, 2, 3, white)
  }
}
function noble(b: Count) {
  const bob = Math.round(Math.sin(b.time * 6)),
    down = b.vulnerable
  // He withdraws into the shell rather than squashing the standing sprite.
  if (b.pose === 'rush') {
    at(0, -10, shell, 1, 0.77, b.time * 15)
    for (let i = 0; i < 4; i++) r(-24 - i, -3 - i * 4, 5 + Math.sin(b.time * 48 + i) * 4, 1, gold)
    return
  }
  const crouch = down ? 8 : b.pose === 'brace' ? 4 : 0
  const tail = -24 + Math.sin(8 * b.time) * 3
  poly(dark, -11, -24, -5, -4, tail - 3, -1, tail, -9)
  poly(wine, -11, -23, -6, -5, tail - 1, -2, tail + 1, -9)
  line(-7, -6, tail, -3, gold)
  at(-12, -19 + crouch / 2, shell)
  for (const x of [-10, 8]) {
    oval(x, -5, 7, 5, dark)
    oval(x, -5, 6, 4, gold)
    for (const i of [0, 3, 6]) {
      r(x + i - 1, -4, 3, 4, dark)
      r(x + i, -3, 2, 2, white)
    }
  }
  // Velvet frock coat, gilt trim and a lace jabot.
  at(0, crouch / 2, () => {
    oval(0, -16, 13, 13, dark)
    oval(0, -16, 12, 12, wine)
    poly(ruby, -11, -24, 14, -23, 10, -7, 2, -9)
    poly(dark, -6, -21, 12, -20, 9, -7, 3, -6)
    for (let j = 0; j < 3; j++) {
      r(1 + j, -16 + 3 * j, 1, 2, gold)
      r(10 - j, -16 + 3 * j, 1, 2, gold)
    }
    poly(white, -4, -21, 13, -21, 6, -11)
    dot(5, -16, 2, gold)
    dot(5, -16, 1, '#0caab7')
    line(-10, -19, -14, -13, dark, 7)
    line(-10, -19, -14, -13, gold, 5)
    r(-17, -14, 10, 5, dark)
    r(-16, -13, 2, 2, white)
    r(-11, -13, 2, 2, white)
    claw(-13, -8)
    const hand = b.raising ? -22 : -11
    line(11, -17, 20, hand, dark, 5)
    line(11, -17, 20, hand, wine, 3)
    r(23, hand - 7, 3, 18, dark)
    r(24, hand - 7, 1, 17, gold)
    dot(24, hand - 8, 4, dark)
    dot(24, hand - 8, 3, gold)
    dot(24, hand - 8, 2, b.raising ? white : ruby)
    claw(21, hand)
    if (b.raising) sparkle(24, hand - 8, 4 + bob, '#fff993')
  })
  at(b.pose === 'hurt' ? -3 : 0, bob + crouch, () => {
    if (b.hits < 2) curls()
    poly(dark, -2, -34, -8, -38, -9, -45, -6, -43, 1, -37)
    poly(ivory, -2, -35, -7, -39, -8, -44, -1, -37)
    at(-6, -43, () => head(down))
    if (!b.hits) at(5, -41, coronet)
  })
}
function wave(x: number, t: number, dir: number) {
  at(
    x,
    -11,
    () => {
      for (let i = 0; i < 7; i++) {
        const y = Math.sin(t * 23 + i) * 4
        r(-11 - i * 4, y, 6, 2, i % 2 ? gold : ruby)
      }
      dot(0, 0, 14, '#ff334555')
      dot(0, 0, 11, dark)
      dot(0, 0, 9, ruby)
      dot(2, 0, 7, gold)
      dot(3, 0, 4, white)
      sparkle(6, -3, 3, white)
    },
    dir,
    1,
  )
}
export function drawCount(b: Count) {
  if (b.pose === 'gone') return
  for (const x of b.waves) wave(x, b.time, b.direction)
  oval(b.x, -1, 27, 3, '#14162c99')
  if (b.beaten) {
    const p = b.age / 1.65
    scoundrel(
      b.x + 90 * b.direction * p,
      -Math.abs(Math.sin(p * Math.PI * 3)) * 42 * (1 - p),
      -b.direction,
      b.time,
    )
    for (let i = 0; i < 15; i++) {
      const a = i * 2.4
      sparkle(
        b.x + 110 * p * Math.cos(a),
        -42 + 110 * p * Math.sin(a),
        Math.ceil(6 * (1 - p)),
        i % 2 ? white : gold,
      )
    }
    return
  }
  const intro = b.pose === 'entrance' ? Math.max(0, 1 - b.age / 0.8) : 0
  const y = -148 * intro * intro
  if (b.pose === 'brace' || (b.hits === 2 && !b.vulnerable)) {
    for (let i = 0; i < 12; i++) {
      const p = (b.time * 2 + i / 12) % 1
      dot(b.x + Math.sin(i * 8) * 31, -p * 66, Math.ceil(4 * (1 - p)), i % 2 ? '#ff3e59' : '#ffa734')
    }
  }
  const shake = b.pose === 'brace' || b.pose === 'hurt' ? 3 * Math.sin(b.time * 70) : 0
  const scale = b.vulnerable ? 1.5 : 2
  at(b.x + shake, y, () => noble(b), scale * b.direction, scale)
  if (b.vulnerable)
    for (let i = 0; i < 4; i++) {
      const a = b.age * 6 + i * 1.57
      sparkle(b.x + 26 * Math.cos(a), -61 + 7 * Math.sin(a), 5, i % 2 ? '#57faff' : '#ffff86')
    }
}
