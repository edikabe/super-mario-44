import { player } from './art.ts'
import { at, dot, ink, line, poly, rect as r, text, white, scaledSprite, sprite, round } from './pixels.ts'
import type { Run } from './game.ts'

const green = '#10c67c',
  yellow = '#ffdb3d',
  red = '#ff403c'

export function cycleLane(w: number, h: number) {
  r(0, 0, w, h, ink)
  r(2, 2, w - 4, h, '#4d5671')
  r(2, 2, w - 4, 25, '#14886b')
  r(2, 2, w - 4, 3, '#86e794')
  r(2, 26, w - 4, 2, white)
  for (let x = 10; x < w - 42; x += 98) {
    for (const i of [0, 8]) {
      line(x + i, 10, x + i + 5, 15, white, 2)
      line(x + i + 5, 15, x + i, 20, white, 2)
    }
    r(x + 23, 14, 20, 2, '#83deae')
    r(x, 34, 40, 4, '#afb3c5')
    if (x + 86 > w) continue
    for (const a of [x + 58, x + 76]) {
      dot(a, 17, 5, white)
      dot(a, 17, 3, '#14886b')
    }
    line(x + 58, 17, x + 64, 10, white, 2)
    line(x + 64, 10, x + 68, 17, white, 2)
    line(x + 68, 17, x + 72, 10, white, 2)
    line(x + 72, 9, x + 76, 17, white, 2)
    r(x + 64, 10, 9, 2, white)
    r(x + 60, 8, 6, 2, white)
    r(x + 70, 7, 5, 2, white)
  }
  for (const x of [3, w - 9]) for (let y = 31; y < h; y += 10) r(x, y, 6, 6, y % 20 === 11 ? yellow : ink)
}

function station(x: number) {
  at(x, 0, () => {
    r(-5, -63, 10, 63, ink)
    r(-3, -63, 5, 60, '#8497ab')
    r(-8, -5, 16, 5, ink)
    r(-38, -81, 76, 25, ink)
    r(-36, -79, 72, 20, '#06664f')
    r(-36, -79, 72, 2, green)
    text('BICLOWN', 0, -68, 17, white)
    for (const side of [-1, 1]) {
      dot(30 * side, -68, 4, ink)
      dot(30 * side, -68, 3, red)
      r(30 * side - 1, -70, 2, 2, white)
      r(32 * side - 3, -25, 7, 25, ink)
      r(32 * side - 1, -23, 3, 18, '#778ea7')
      r(32 * side - 1, -22, 3, 5, green)
    }
  })
}
function wheel(x: number, angle: number) {
  for (let i = 0; i < 4; i++) {
    const a = angle + (i * Math.PI) / 2
    line(x, -11, x + 9 * Math.cos(a), -11 + 9 * Math.sin(a), '#8fb1d3')
  }
  for (let y = -11; y <= 11; y++) {
    const span = Math.round(Math.sqrt(121 - y * y))
    for (const s of [-1, 1]) {
      const inside = Math.round(Math.sqrt(Math.max(0, 64 - y * y)))
      r(x + (s === 1 ? inside : -span), -11 + y, span - inside + 1, 1, ink)
      if (Math.abs(y) <= 8) r(x + s * inside, -11 + y, 1, 1, white)
    }
  }
  dot(x, -11, 2, yellow)
}
function frame(angle: number) {
  wheel(-16, angle)
  wheel(16, angle)
  for (const [a, b, c, d] of [
    [-16, -11, -6, -24],
    [-16, -11, 0, -10],
    [-6, -24, 0, -10],
    [0, -10, 11, -22],
    [11, -30, 16, -11],
  ]) {
    line(a - 2, b - 2, c - 2, d - 2, ink, 5)
    line(a - 1, b - 1, c - 1, d - 1, green, 3)
  }
  r(-12, -27, 12, 4, ink)
  r(-11, -27, 9, 2, yellow)
  dot(0, -10, 4, ink)
  dot(0, -10, 2, white)
  r(-25, -22, 12, 5, ink)
  r(-24, -21, 10, 3, yellow)
  r(-25, -20, 3, 4, red)
  r(7, -32, 10, 3, ink)
  // Basket and a red bulb horn on the handlebars.
  poly(ink, 13, -30, 28, -30, 25, -20, 15, -20)
  r(15, -28, 10, 5, yellow)
  r(16, -26, 8, 2, '#e78d2e')
  dot(17, -34, 4, ink)
  dot(17, -34, 3, red)
  r(16, -36, 2, 2, white)
  poly(yellow, 19, -34, 25, -37, 25, -31)
}
export function stations(run: Run) {
  const lane = run.stage.biclown!
  station(lane.pickup)
  station(lane.dropoff)
  if (run.bikeDock !== undefined) at(run.bikeDock, 0, () => frame(0))
}
export function bikeHint(run: Run, key: string) {
  const dock = run.nearbyDock
  if (dock === undefined || dock !== run.bikeDock) return
  // A small brass button beside the handlebar, no tutorial bubble.
  const x = dock + 21,
    y = -46 + Math.round(1.5 * Math.sin(run.clock * 6))
  dot(x, y, 9, ink)
  dot(x, y, 7, yellow)
  if (key === '○') {
    dot(x, y, 5, ink)
    dot(x, y, 3, yellow)
  } else text(key, x, y, 16, ink)
}
function hornPulse(age: number) {
  for (const start of [0, 0.14]) {
    const p = (age - start) / 0.15
    if (p < 0 || p >= 1) continue
    const x = 27 + 10 * p
    for (const i of [-1, 0, 1]) {
      const y = -35 + i * (4 + p * 5)
      line(x, y, x + 6, y + i * 4, ink, 3)
      line(x + 1, y + 1, x + 6, y + 1 + i * 4, p < 0.6 ? yellow : white, 2)
    }
  }
}
export function cyclist(run: Run, t: number) {
  // Wheels and pedals follow distance, so they stop when the player stops.
  const spin = (run.x * run.face) / 11
  const crank = run.support ? spin / 2 : 0
  at(
    run.x,
    run.y,
    () => {
      function leg(phase: number) {
        const x = Math.cos(phase) * 5,
          y = -11 + Math.sin(phase) * 5
        const knee = x + 3
        line(-9, -28, knee - 3, y - 10, ink, 7)
        line(knee - 3, y - 10, x - 3, y - 3, ink, 7)
        line(-8, -27, knee - 2, y - 9, '#2152c4', 5)
        line(knee - 2, y - 9, x - 2, y - 2, '#2152c4', 5)
        r(x - 3, y - 3, 10, 5, ink)
        r(x - 2, y - 2, 8, 3, '#8a4926')
      }
      leg(crank + Math.PI)
      frame(spin)
      hornPulse(run.clock - run.honkedAt)
      leg(crank)
      player(-3, -16, 1, t, 'cycle', 2)
      line(-5, -38, 9, -33, ink, 6)
      line(-4, -37, 10, -32, '#f13926', 4)
      dot(10, -31, 4, ink)
      dot(10, -31, 3, white)
    },
    run.face,
    1,
  )
}

// Red shell and face sampled on the 15 px grid of the supplied Koopa image.
const rider = [
  '            #####     ',
  '           #cw#ww#    ',
  '          #cwwwwww#   ',
  '          #cww#w#w#   ',
  '         ##cww#w#w#   ',
  '         #occw#w#w##  ',
  '        #ooocwwoyyy## ',
  '       #oooyoooyywwy# ',
  '       #ooyyyoyyy#w#y#',
  '       #ooyyyoyyyyyyy#',
  '       #oooyo#oyyyyyy#',
  '     ##d#oooo#oooyyyo#',
  '    #r#r#ooo####oooo# ',
  '   #ww####ooooyy#oo## ',
  '  #rr#r#ww#ooo#####   ',
  '  #r#r#ww##oo###      ',
  ' ###rr####b###bb#     ',
  ' #dr##oyy#bbbbbb#     ',
  ' #dd#oyyy#bbbbb###    ',
  ' #d#oyy###bbb###y#    ',
  '  ##oyyyy##bbb#yy#    ',
  ' #s#ooyyy#b####yy#    ',
  ' #sb#oyyy#bbbb#oo#    ',
  ' #########sss####     ',
  ' #ww##ssss#####       ',
  '#ddrw#######www#      ',
  '#dr###     #drr##     ',
  '#orrww#   #dddrww#    ',
  ' #yyyy#   #oyyyyy#    ',
  '  #####   ########    ',
]
const riderColors = {
  '#': ink,
  w: '#ffffff',
  c: '#9affff',
  y: '#ffc400',
  o: '#ff8100',
  r: '#ff1712',
  d: '#a60c18',
  b: '#ffffd6',
  s: '#d2f7a8',
}
export function traffic(run: Run) {
  for (const { x, from, to } of run.scooters) {
    if (x >= from || x <= to) continue
    const distance = from - x,
      spin = distance / 6
    at(
      x,
      0,
      () => {
        // Scooter deck, spinning hubs, bar and brake light.
        for (let j = 0; j < 3; j++)
          r(-31 - ((distance + 9 * j) % 15), -11 - 8 * j, 11 + j * 4, 2, '#ffffe4cf')
        r(-20, -10, 38, 7, ink)
        r(-18, -8, 34, 2, '#3af8f4')
        for (const wx of [-17, 17]) {
          dot(wx, -6, 6, ink)
          dot(wx, -6, 3, '#8e98ba')
          dot(wx + 2 * Math.cos(spin), -6 + 2 * Math.sin(spin), 1, white)
        }
        r(-23, -12, 7, 4, ink)
        r(-22, -11, 5, 2, red)
        line(15, -31, 17, -7, ink, 5)
        line(16, -30, 18, -8, '#39deef', 2)
        r(10, -32, 13, 5, ink)
        r(18, -30, 4, 2, yellow)
        const y = -9 + round(Math.sin(spin * 0.56))
        scaledSprite(-3, y, 1.25, () => at(-11, -30, () => sprite(rider, riderColors)))
        line(-5, y - 12, 11, -30, ink, 7)
        line(-4, y - 11, 12, -29, '#ffb314', 4)
        dot(12, -29, 5, ink)
        dot(12, -29, 3, yellow)
        r(10, -31, 4, 1, white)
      },
      -1,
      1,
    )
  }
}
