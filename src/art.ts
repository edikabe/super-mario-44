import { rect as r, dot, poly, line, at, layer, rng, sprite, picture, white, ink, round } from './pixels.ts'

const letters: Record<string, string[]> = {
  U: ['1100011', '1100011', '1100011', '1100011', '1100011', '1100011', '1111111', '0111110'],
  P: ['1111110', '1111111', '1100011', '1100011', '1111111', '1111110', '1100000', '1100000'],
  M: ['110000011', '111000111', '111101111', '110111011', '110010011', '110000011', '110000011', '110000011'],
  I: ['1111', '1111', '0110', '0110', '0110', '0110', '1111', '1111'],
  '6': ['0011110', '0111110', '1100000', '1111110', '1100011', '1100011', '1111111', '0111110'],
  '4': ['0001110', '0011110', '0110110', '1100110', '1111111', '1111111', '0000110', '0000110'],
  L: ['110000', '110000', '110000', '110000', '110000', '110000', '111111', '111111'],
  '-': ['00000', '00000', '00000', '11111', '11111', '00000', '00000', '00000'],
  V: ['1100011', '1100011', '1100011', '1100011', '1100011', '0110110', '0111110', '0011100'],
  Y: ['1100011', '1100011', '1100011', '0110110', '0011100', '0011100', '0011100', '0011100'],
  G: ['0111110', '1111111', '1100011', '1100000', '1101111', '1100011', '1111111', '0111110'],
  Q: ['0111110', '1111111', '1100011', '1100011', '1100011', '1101111', '1111110', '0111011'],
  N: ['1100011', '1110011', '1111011', '1111011', '1101111', '1100111', '1100011', '1100011'],
  A: ['0111110', '1111111', '1100011', '1100011', '1111111', '1111111', '1100011', '1100011'],
  T: ['111111', '111111', '001100', '001100', '001100', '001100', '001100', '001100'],
  E: ['111111', '111111', '110000', '111110', '111110', '110000', '111111', '111111'],
  S: ['0111110', '1111111', '1100000', '1111110', '0111111', '0000011', '1111111', '0111110'],
  R: ['1111110', '1111111', '1100011', '1111111', '1111100', '1101110', '1100111', '1100011'],
  O: ['0111110', '1111111', '1100011', '1100011', '1100011', '1100011', '1111111', '0111110'],
}
function word(text: string, z: number, y: number, outline: number, colors: string[]) {
  const cells: number[][] = []
  let x = 0
  for (const ch of text) {
    if (ch === ' ') {
      x += 3
      continue
    }
    const rows = letters[ch]
    rows.forEach((row, j) =>
      [...row].forEach((v, i) => {
        if (v === '1') cells.push([(x + i) * z, j * z])
      }),
    )
    x += rows[0].length + 1
  }
  at(160 - ((x - 1) * z) / 2, y, () => {
    for (const [a, b] of cells) r(a - outline, b - outline, z + outline * 2, z + outline * 2 + z + 1, ink)
    for (const [a, b] of cells) r(a, b + 2, z, z * 2, colors[3])
    for (const [a, b] of cells) {
      r(a, b, z, z, colors[b < z * 5 ? 0 : b < z * 7 ? 1 : 2])
      if (b === 0) r(a, b, z, 2, '#fffcdc')
    }
  })
}
const logoImage = layer(320, 145, () => {
  const gold = ['#ffdf43', '#ffbc28', '#ff9921', '#ae3a3b']
  word('SUPER', 3, 5, 4, gold)
  word('MARIO 64', 5, 40, 5, ['#fffee6', '#ffe9b2', '#ffcd88', '#bd5150'])
  // A red marker correction, not another typeset digit.
  const marker = '#ed253c'
  line(223, 39, 261, 79, ink, 6)
  line(224, 40, 262, 80, marker, 4)
  line(224, 39, 250, 63, marker, 2)
  for (const [pad, color] of [[4, ink], [2, white], [0, marker]] as const) {
    const width = 5 + 2 * pad
    line(259 - pad, 5 - pad, 245 - pad, 29 - pad, color, width)
    line(245 - pad, 29 - pad, 274 - pad, 22 - pad, color, width)
    line(265 - pad, 12 - pad, 268 - pad, 37 - pad, color, width)
  }
  word('VOYAGE EN', 2, 96, 3, gold)
  word('LOIRE-ATLANTIQUE', 2, 119, 3, gold)
  for (let side of [-1, 1])
    at(
      side === 1 ? 227 : 89,
      14,
      () => {
        for (let i = -1; i <= 1; i++) {
          line(0, i * 6, 12, i * 11, ink, 7)
          line(2, i * 6 + 2, 14, i * 11 + 2, '#ffec6e', 3)
        }
      },
      side,
      1,
    )
})
export function logo(x: number, y: number, t: number) {
  logoImage(x - 160, y + Math.sin(t * 2) * 1.5)
}
// Pixel poses adapted from the supplied insta-mario-paris.mp4 (0:00–0:03).
// Align each pose to the same sole; costumes never change the hitbox.
const faceRows = [
  '     rrrrr      ',
  '    rrrrwrrrr   ',
  '    hhhsskss    ',
  '   hshsssksss   ',
  '   hshhssshsss  ',
  '   hhsssshhhh   ',
  '     sssssss    ',
]
const poses = {
  cycle: [
    '   rrrbrrbr     ',
    '  rrrrbrrbrr    ',
    '  rrbbbbbbb     ',
    '  bbbybbybb     ',
    '  bbbbbbbb      ',
    '   bbbbb        ',
  ],
  idle: [
    '    rrbrrbr     ',
    '   rrrbrrbrrr   ',
    '  wwrbbbbbrww   ',
    '  wwwbybbywww   ',
    '  wwbbbbbbbww   ',
    '    bbbbbbb     ',
    '    bbb bbb     ',
    '   hhh   hhh    ',
    '  hhhh   hhhh   ',
  ],
  stride: [
    '   rrrbrrbr     ',
    '  wrrrbbrrbrww  ',
    '  wwwrbbbbbrww  ',
    '  ww bbybbybr   ',
    '    bbbbbbbbhh  ',
    '  hbbbbbbbbbhh  ',
    '  hhbbb  bbbhh  ',
    '  hhh           ',
    '   hhh          ',
  ],
  kick: [
    '   rrrbrrbr     ',
    ' wrrrrbrrbrrww  ',
    ' wwwrbbbbbrwww  ',
    ' ww bbybbyb   hh',
    '    bbbbbbbbbbhh',
    '    bbbbbbbbbbhh',
    '    bbb         ',
    '    hhh         ',
    '   hhhh         ',
  ],
  step: [
    '     rrbrrb     ',
    '    rrrbbrbr    ',
    '    rrrbbbbbr   ',
    '    rwwbbybyb   ',
    '     wwwbbbbb   ',
    '      wbbbhh    ',
    '     bbbbbhhh   ',
    '     hhhh       ',
    '     hhhhh      ',
  ],
  jump: [
    '  rrrrbrrrbrrr  ',
    ' wwrrrbbrrbrr   ',
    ' wwwrbbbbbbb hh ',
    '  w bbybbbybbhh ',
    ' h  bbbbbbbbbhh ',
    ' hhbbbbbbbbbbhh ',
    ' hhhbbb         ',
    '  hh            ',
    '                ',
  ],
}
const classic = { r: '#f13926', b: '#2152c4', w: '#fffdf1', h: '#56281a', s: '#ffbd7c', k: ink, y: '#ffde36' }
const canaries = { ...classic, r: '#ffdb26', b: '#007444' }
const baker = { ...classic, r: '#fffcf2', b: '#e1edf9', y: ink }
const toque = [
  '    ww www ww   ',
  '   wwwwwwwwwww  ',
  '   wwbwwbwwbww  ',
  '    wbwwbwwbw   ',
  '    wwwwwwwww   ',
]
export function player(
  x: number,
  y: number,
  face: number,
  t: number,
  pose: 'idle' | 'air' | 'run' | 'kick' | 'cycle',
  scale = 1,
  scene?: import('./game.ts').Place,
  armed = false,
) {
  const chef = scene === 'lu'
  const palette = chef ? baker : scene === 'beaujoire' ? canaries : classic
  const leap = pose === 'air'
  const stride = pose === 'run' && Math.floor(t * 12) % 2 === 0
  const body =
    pose === 'cycle'
      ? poses.cycle
      : pose === 'kick'
        ? poses.kick
        : leap
          ? poses.jump
          : stride
            ? poses.stride
            : pose === 'run'
              ? poses.step
              : poses.idle
  const nod = !leap && (stride || (pose === 'idle' && Math.sin(t * 3) > 0.6)) ? 1 : 0
  at(
    x,
    y,
    () => {
      // Draw the border on the canvas pixel grid, one pixel thinner than a sprite cell.
      const grid = Math.max(1, round(scale))
      const edge = Math.max(1, grid - 1)
      const size = grid + 2 * edge
      const paint = (outline: boolean) => {
        function draw(rows: string[], top: number) {
          if (!outline) {
            at(-8, top, () => sprite(rows, palette))
            return
          }
          rows.forEach((row, j) => {
            for (let i = 0; i < row.length; i++) {
              if (row[i] !== ' ') r((i - 8) * grid - edge, (top + j) * grid - edge, size, size, ink)
            }
          })
        }
        if (leap && !armed)
          draw(
            [
              '             www',
              '             www',
              '             wwr',
              '              rr',
              '              rr',
              '              rr',
              '             rrr',
              '             rr ',
            ],
            -18,
          )
        // Both hands are on the salt gun, including during jumps.
        draw(
          armed
            ? [
                '    rrbrrbr     ',
                '   rrrbrrbr     ',
                '   rrrbbbbbb    ',
                '   rrbbbbbbb    ',
                ...body.slice(4),
              ]
            : body,
          -10,
        )
        draw(chef ? faceRows.slice(2) : faceRows, (chef ? -15 : -17) + nod)
        if (chef) draw(toque, -20 + nod)
      }
      at(0, 0, () => paint(true), 1 / grid)
      paint(false)
      if (pose === 'idle' && t % 4 < 0.1) r(1, -15 + nod, 1, 1, palette.s)
    },
    face * scale,
    scale,
  )
}
export function sparkle(x: number, y: number, size: number, c = white) {
  if (size < 1) return
  r(x - size, y, size * 2 + 1, 1, c)
  r(x, y - size, 1, size * 2 + 1, c)
  if (size > 2) r(x - 1, y - 1, 3, 3, c)
}
const petitBeurre = picture(new URL('../biscuit.svg', import.meta.url).href)
export function biscuit(x: number, y: number, t: number, mini = false) {
  if (mini) return petitBeurre(x, y, 11, 8)
  const phase = t * 3 + x
  const top = y + 2 * Math.sin(phase)
  petitBeurre(x, top, 30, 22)
  sparkle(x + 12, top - 8, round(3 * Math.sin(phase)), white)
}
export function ground(x: number, y: number, w: number, h: number, seed = 1) {
  const rand = rng(seed),
    shades = ['#414564', '#484668', '#3a4163', '#535071', '#373959']
  at(x, y, () => {
    r(0, 0, w, h, ink)
    for (let row = 0; row * 12 < h - 15; row++) {
      const b = 17 + row * 12
      for (let a = 2; a < w - 3; ) {
        const l = Math.min(17 + rand(20), w - a - 2)
        r(a, b, l, 10, shades[rand(5)])
        r(a + 2, b, l - 4, 1, '#666185')
        r(a, b + 1, 1, 7, '#746887')
        r(a + l - 2, b + 2, 2, 8, '#2d3455')
        for (let i = 0; i < 3; i++) r(a + rand(l - 2), b + 3 + rand(6), 2, 1, '#2f3554')
        a += l + 2
      }
    }
    r(2, 2, w - 4, 11, '#aa634f')
    r(2, 2, w - 4, 7, '#ed995a')
    r(2, 2, w - 4, 2, '#ffdf87')
    for (let i = 3; i < w - 9; i += 12) {
      r(i, 10, rand(6) + 2, 2, '#80475a')
      r(i + 2, 6, rand(4) + 1, 2, '#ffbe6e')
    }
    for (let i = 1; i < w - 4; ) {
      const a = Math.min(w - i - 1, 5 + rand(12)),
        d = 4 + rand(5)
      r(i, d, a, 3, ink)
      r(i, 2, a, d, '#228069')
      r(i, 1, a, d - 1, '#83ce3d')
      r(i, 1, a, 2, '#dbf553')
      r(i + 1, 3, rand(a), 2, '#b9eb44')
      i += a
    }
  })
}
export function bush(x: number, y: number, s: number, seed: number) {
  const rand = rng(seed)
  for (let i = -s; i < s; i += 5) {
    const h = rand(7) + round(Math.sqrt(s * s - i * i) * 0.48),
      a = x + i
    r(a - 5, y - h, 11, h, '#165565')
    dot(a, y - h, 6, '#165565')
    dot(a - 1, y - h, 5, '#189575')
    dot(a - 2, y - h - 2, 3, '#64c64b')
    r(a - 4, y - h - 5, 3, 2, '#bef25d')
  }
}
export function flowers(x: number, y: number, seed: number) {
  const rand = rng(seed)
  for (let i = 0; i < 8; i++) {
    const a = x + rand(25) - 12,
      b = y - rand(8) - 4
    r(a, b, 1, y - b, '#327442')
    r(a + 1, b + 3, 2, 2, '#85c53b')
    if (i % 2 === 0) {
      dot(a, b, 2, i % 4 ? white : '#ff6343')
      r(a, b, 1, 1, '#ffbd23')
    }
  }
}
export function sign(x: number, y: number) {
  at(x, y, () => {
    r(-4, -26, 8, 26, ink)
    r(-2, -24, 4, 24, '#96503c')
    r(-2, -21, 1, 20, '#ffc460')
    poly(ink, -18, -32, 10, -32, 21, -22, 10, -12, -18, -12)
    poly('#98453c', -16, -30, 10, -30, 18, -22, 10, -14, -16, -14)
    poly('#ed8d3b', -16, -30, 9, -30, 16, -23, 10, -17, -16, -17)
    r(-15, -30, 24, 2, '#ffca65')
    r(-10, -24, 18, 4, white)
    poly(white, 3, -29, 12, -22, 3, -15)
    r(-14, -24, 2, 2, ink)
  })
}
export function fence(x: number, y: number, w: number) {
  const c = '#293959'
  r(x, y - 20, w, 3, c)
  r(x, y - 10, w, 2, c)
  r(x, y - 20, w, 1, '#678291')
  for (let a = x; a <= x + w; a += 9) r(a, y - 18, 2, 18, c)
  for (let a = x; a <= x + w; a += 36) {
    r(a - 1, y - 23, 5, 23, c)
    dot(a + 1, y - 23, 3, c)
    r(a, y - 25, 2, 2, '#ffb745')
  }
}
