import { at, dot, ink, line, oval, rect as r, round, text, white } from './pixels.ts'

const yellow = '#ffe439',
  green = '#008559'
function flag(t: number) {
  const lean = round(Math.sin(t * 3) * 9)
  line(0, 0, lean, -56, ink, 3)
  line(1, 0, lean + 1, -55, white)
  for (let x = 0; x < 40; x += 2) {
    const y = -56 + round(Math.sin(x * 0.19 - t * 5) * 3 + x * 0.1)
    r(lean + x, y - 1, 2, 24, ink)
    for (let row = 0; row < 3; row++) r(lean + x, y + row * 7, 2, 8, ((x >> 3) + row) % 2 ? green : yellow)
  }
}
function flare(t: number, gold: boolean) {
  // The smoke disperses above the stands, never across the pitch.
  const cloud = gold ? '#ffde42' : '#36e394'
  for (let i = 0; i < 14; i++) {
    const p = (t * 0.58 + i / 14) % 1
    const x = round(p * (22 + 11 * Math.sin(t * 1.6 + p * 7)))
    const y = round(-p * 74)
    const size = round(4 + 13 * p)
    oval(x, y, size, size - 1, cloud + (p < 0.44 ? '77' : p < 0.76 ? '55' : '26'))
    dot(x + round(6 * Math.cos(i)), y - 2, round(size * 0.65), '#fffbb727')
  }
  r(-1, 0, 3, 7, ink)
  dot(0, -2, 11, cloud + '50')
  dot(0, -1, 5, cloud)
  dot(0, -2, 3, white)
  for (let i = 0; i < 6; i++) {
    const p = (t * 2 + i / 6) % 1
    r(Math.sin(i * 17) * p * 10, -p * 16, 2, 2, white)
  }
}
function supporter(index: number, t: number, celebrate: boolean) {
  const shirt = index % 3 ? yellow : green
  const skin = ['#f0aa6a', '#ae6345', '#ffca87', '#754335'][index % 4]
  const lift = round(Math.abs(Math.sin(t * (celebrate ? 7 : 4) + index * 0.37)) * (celebrate ? 9 : 5))
  const y = -lift
  r(-6, y - 12, 13, 12 + lift, ink)
  r(-5, y - 11, 11, 11 + lift, shirt)
  r(-1, y - 10, 3, 8, index % 3 ? green : yellow)
  for (const s of [-1, 1]) {
    const h = y - 18 - (index % 3 ? round(3 * Math.sin(t * 8 + index * s)) : 0)
    line(s * 4, y - 10, s * 7, h, ink, 4)
    line(s * 4 + 1, y - 10, s * 7 + 1, h, skin, 2)
    r(s * 7, h, 4, 4, skin)
  }
  r(-4, y - 18, 9, 8, ink)
  r(-3, y - 17, 7, 7, skin)
  r(-4, y - 19, 9, 3, index % 4 === 0 ? yellow : ink)
  r(-2, y - 15, 1, 1, ink)
  r(2, y - 15, 1, 1, ink)
  r(-1, y - 13, 3, 2, ink)
  if (index % 3 === 0) {
    r(-9, y - 22, 21, 5, ink)
    for (let j = 0; j < 5; j++) r(-8 + j * 4, y - 21, 4, 3, j % 2 ? green : yellow)
    for (const s of [-1, 1]) r(1 + s * 10, y - 21, 2, 7, yellow)
  }
}
// A single lower-tier block, between the two stairways.
export function kop(t: number, celebrate: boolean) {
  r(-103, -114, 207, 67, '#11464d')
  for (let row = 0; row < 3; row++) {
    const y = -94 + row * 16
    for (let i = 0; i < 11; i++) {
      const index = row * 11 + i
      at(-92 + i * 18 + (row % 2) * 4, y, () => supporter(index, t + row * 0.25, celebrate))
    }
    if (row === 0) at(-80, y, () => flag(t))
    if (row === 1) {
      at(57, y, () => flag(t + 1.7))
      at(-72, y - 22, () => flare(t, true))
      at(45, y - 20, () => flare(t + 0.69, false))
    }
  }
  r(-103, -116, 207, 70, '#142d4d33')
  r(-104, -67, 209, 21, ink)
  r(-102, -65, 205, 17, '#0a6649')
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) r(s * (69 + i * 11) - 3, -65, 7, 17, yellow)
  text('KOP LOIRE', 0, -56, 19, yellow)
}
export function celebrateGoal(w: number, h: number, age: number) {
  for (let i = 0; i < 82; i++) {
    const p = (age * (0.62 + 0.07 * (i % 4)) + i * 0.13) % 1
    const x = ((i * 89) % w) + Math.sin(age * 5 + i) * 11
    r(x, p * h, 2 + (i % 3), 4, i % 3 === 0 ? white : i % 2 ? green : yellow)
  }
  const y = h * 0.32 - 5 * Math.abs(Math.sin(age * 6))
  at(w / 2, y, () => {
    r(-144, -28, 288, 56, ink)
    r(-140, -24, 280, 48, yellow)
    r(-137, -21, 274, 42, '#006845')
    for (const s of [-1, 1]) for (let i = -1; i <= 1; i++) line(s * 151, i * 12, s * 165, i * 20, yellow, 4)
    text('GOOOOOAAAAAALL', 0, 4, 37, ink)
    text('GOOOOOAAAAAALL', 0, 1, 37, white)
  })
}
