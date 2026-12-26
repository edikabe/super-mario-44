import { rect as r, dot, oval, poly, line, at, layer, white, round, rng } from './pixels.ts'

const edge = '#38293f',
  iron = '#38435a',
  shade = '#75414a',
  rust = '#aa5140',
  wood = '#cd703e',
  light = '#f29848',
  brass = '#ffbe53',
  glint = '#ffe492',
  teal = '#138c90'
function rail(x: number, y: number, n: number) {
  r(x, y, n, 5, edge)
  r(x, y, n, 2, brass)
  r(x, y + 3, n, 1, wood)
  for (let i = 1; i < n; i += 5) r(x + i, y - 9, 1, 10, edge)
  r(x, y - 9, n, 1, edge)
  r(x, y - 10, n, 1, glint)
  r(x, y - 5, n, 1, shade)
}
function gear(x: number, y: number, s: number) {
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6
    r(x + Math.sin(a) * s - 2, y + Math.cos(a) * s - 2, 5, 5, edge)
  }
  for (const [d, c] of [
    [0, edge],
    [1, brass],
    [3, rust],
    [4, iron],
    [7, edge],
    [8, brass],
    [10, shade],
  ] as const)
    if (d < s) dot(x, y, s - d, c)
  dot(x - 1, y - 1, 2, glint)
}
function leg(x: number, y: number, back = false) {
  at(x, y, () => {
    r(-11, -67, 22, 44, edge)
    r(-9, -47, 16, 24, iron)
    r(-7, -41, 3, 18, '#8b91a0')
    r(4, -48, 4, 36, light)
    r(5, -48, 1, 32, glint)
    for (let i = -38; i < -20; i += 5) r(-11, i, 13, 2, edge)
    for (const [a, b, c] of [
      [-13, 27, edge],
      [-11, 22, back ? shade : rust],
      [-9, 12, back ? rust : wood],
      [-7, 4, back ? wood : light],
    ] as const) {
      r(a, -64, b, 23, c)
      r(a, -25, b, 20, c)
    }
    for (let j of [-44, -25, -12]) {
      r(-13, j, 27, 4, edge)
      r(-11, j + 1, 23, 2, back ? wood : brass)
      for (let i = -9; i < 11; i += 6) r(i, j + 1, 2, 1, shade)
    }
    r(-16, -9, 30, 9, edge)
    r(-14, -8, 26, 6, back ? shade : rust)
    for (let i = -14; i < 4; i += 6) {
      r(i, -6, 5, 4, back ? wood : brass)
      r(i + 1, -7, 3, 2, back ? light : glint)
    }
  })
}
function body() {
  leg(-20, -3, true)
  leg(64, -3, true)
  // Tail and chassis
  line(70, -91, 85, -80, edge, 3)
  line(85, -80, 88, -44, edge, 3)
  line(86, -78, 89, -44, light)
  poly(edge, 88, -47, 95, -34, 89, -35, 85, -39)
  oval(9, -89, 72, 49, edge)
  oval(10, -90, 69, 46, rust)
  oval(9, -96, 68, 39, wood)
  oval(3, -106, 63, 29, light)
  for (let i = -36; i < 70; i += 6) {
    const v = Math.floor(Math.sqrt(1 - ((i - 9) / 68) ** 2) * 40)
    r(i, -91 - v, 1, v * 2, rust)
    r(i + 1, -91 - v, 1, v * 2 - 4, '#ed9249')
  }
  for (let i = 0; i < 3; i++) {
    r(-41, -63 + i * 5, 98, 4, edge)
    r(-40, -63 + i * 5, 97, 1, light)
  }
  leg(48, 0)
  leg(-43, 0)
  // Articulated haunch
  oval(49, -76, 27, 31, edge)
  oval(49, -77, 25, 29, rust)
  oval(46, -81, 20, 24, wood)
  for (let i = -15; i <= 15; i += 5) {
    r(47 + i, -97, 1, 39, rust)
    r(48 + i, -97, 1, 39, light)
  }
  gear(49, -70, 15)
  gear(16, -64, 10)
  gear(-4, -69, 12)
  for (const x of [3, 20, 63]) {
    r(x, -116, 5, 33, edge)
    r(x + 1, -115, 2, 32, brass)
    r(x, -96, 5, 2, shade)
  }
  rail(-10, -84, 86)
  rail(-7, -106, 76)
  // Upper saloon. Copper arches with a turquoise fabric roof.
  r(-43, -136, 97, 23, edge)
  r(-42, -134, 94, 18, iron)
  for (let i = -40; i < 49; i += 13) {
    r(i, -132, 10, 14, teal)
    r(i, -129, 10, 11, '#70d6c3')
    r(i + 1, -131, 3, 12, '#b1edd0')
    r(i + 10, -135, 2, 20, brass)
  }
  rail(-49, -116, 111)
  r(-52, -141, 111, 6, edge)
  r(-51, -140, 109, 3, brass)
  for (let i = -48; i < 57; i += 8) r(i, -137, 5, 2, rust)
  for (let i of [-44, -27, 12, 29, 47]) {
    r(i, -159, 3, 18, edge)
    r(i + 1, -158, 1, 15, brass)
  }
  rail(-50, -143, 105)
  poly(edge, -57, -156, -41, -166, -19, -169, 42, -169, 61, -156)
  poly(teal, -52, -157, -39, -165, -19, -167, 40, -167, 56, -157)
  for (let i = -40; i < 47; i += 12) line(i, -158, i + 3, -165, '#56c299', 2)
  r(-56, -158, 116, 2, edge)
  r(-54, -159, 112, 1, glint)
  r(-12, -183, 3, 15, edge)
  dot(-11, -184, 2, brass)
  poly('#d33c41', -9, -182, 11, -179, 5, -176, 10, -172, -9, -174)
  r(-9, -181, 10, 3, '#ff6944')
  for (let j = 0; j < 2; j++) {
    const x = 45 + j * 10,
      y = -180 + j * 6
    r(x, y, 7, 23, edge)
    r(x + 1, y + 1, 4, 20, iron)
    r(x + 1, y + 1, 1, 20, glint)
    r(x - 1, y, 9, 5, edge)
    r(x, y + 1, 7, 2, brass)
  }
  // Head, temple and eye
  oval(-65, -100, 36, 36, edge)
  oval(-65, -100, 34, 34, wood)
  oval(-71, -104, 27, 29, light)
  poly(brass, -98, -108, -90, -123, -76, -131, -62, -131, -82, -120)
  for (let i = -119; i <= -84; i += 6) line(-96, i + 5, -65, i, rust)
  oval(-83, -94, 11, 10, shade)
  oval(-84, -95, 10, 9, edge)
  dot(-85, -95, 7, brass)
  dot(-86, -95, 5, edge)
  dot(-88, -97, 2, white)
  line(-96, -105, -85, -110, edge, 3)
  line(-85, -110, -76, -108, edge, 3)
  rail(-98, -123, 42)
  // Ear, a fan of riveted plates
  poly(
    edge,
    -71,
    -110,
    -64,
    -127,
    -38,
    -135,
    -21,
    -131,
    -11,
    -117,
    -14,
    -89,
    -23,
    -72,
    -40,
    -62,
    -56,
    -69,
    -67,
    -87,
  )
  poly(
    rust,
    -69,
    -110,
    -62,
    -126,
    -38,
    -132,
    -22,
    -129,
    -13,
    -116,
    -17,
    -89,
    -24,
    -74,
    -40,
    -65,
    -55,
    -70,
    -65,
    -89,
  )
  const rim = [
    [-60, -123],
    [-47, -128],
    [-34, -129],
    [-23, -125],
    [-17, -114],
    [-18, -102],
    [-21, -89],
    [-27, -78],
    [-39, -70],
    [-51, -73],
    [-59, -83],
  ]
  for (const [i, [x, y]] of rim.entries()) {
    if (i) {
      const [a, b] = rim[i - 1]
      poly(i % 2 ? wood : light, -59, -102, x, y, a, b)
      line(x, y, a, b, brass, 2)
    }
    line(-59, -102, x, y, shade)
    dot(x, y, 1, edge)
  }
  gear(-57, -102, 11)
}
const shell = layer(210, 192, () => at(108, 192, body))
// Each drop remembers where the moving nozzle was when it left. The stream
// still falls naturally while the trunk is lowering and the game clock is stopped.
function nozzle(t: number, arrival: number) {
  const lift = Math.min(1, arrival / 0.3, Math.max(0, (2.6 - arrival) / 0.45))
  const wave = Math.sin(t * 1.6)
  return { x: wave * 6 - 7 * lift, y: wave * 12 - 40 * lift }
}
const spray = (() => {
  const rand = rng(44)
  return Array.from({ length: 260 }, (_, i) => ({
    start: 0.24 + i / 140,
    spread: (rand(101) - 50) / 50,
    speed: rand(65),
    side: rand(2) ? 1 : -1,
    size: 1 + rand(3),
  }))
})()
function shower(t: number, arrival: number, heroX: number) {
  for (const [i, drop] of spray.entries()) {
    const age = arrival - drop.start
    if (age < 0) break
    if (age > 1.18) continue
    const offset = nozzle(t - age, drop.start)
    const x0 = -142 - 7 * Math.sin(5) + offset.x,
      y0 = -87 + 48 * Math.sin(2.7) + offset.y
    const core = i % 3 !== 0
    const vx = (heroX - x0) / 0.78 + Math.sin(drop.start * 6) * 17 + drop.spread * (core ? 13 : 86)
    const vy = 340 + drop.speed * (core ? 0.25 : 1)
    const x = x0 + age * vx,
      y = y0 - vy * age + 560 * age * age
    const target = Math.abs(x - heroX) < 14 ? -35 : 0
    if (y >= target) {
      // A second, smaller hop scatters foam at Mario's cap and on the quay.
      const hit = (vy + Math.sqrt(vy * vy + 2240 * (target - y0))) / 1120
      const p = age - hit
      if (p < 0.19) {
        const dx = x0 + vx * hit + drop.side * p * (62 + drop.speed)
        const dy = target - p * (70 + drop.speed) + 720 * p * p
        if (dy <= 1) dot(dx, dy, drop.size === 3 ? 2 : 1, i % 2 ? '#59ddff' : '#e0ffff')
      }
      continue
    }
    const radius = core ? round(5 - age * 3) : drop.size
    dot(x, y, radius + 1, core ? '#1276c9' : '#2aadf1')
    dot(x, y, radius, core ? '#3ec8ff' : '#91faff')
    if (i % 2 === 0) dot(x - 1, y - 1, Math.max(1, radius - 2), i % 4 ? '#dfffff' : '#88faff')
  }
}
export function elephant(x: number, y: number, t: number, arrival = 0, heroX = 0) {
  at(x, y, () => {
    for (let i = 0; i < 7; i++) {
      const p = (t * 0.35 + i / 7) % 1,
        size = round(4 + 7 * p)
      dot(48 + p * 38 + 5 * Math.sin(i * 12 + p * 5), -180 - p * 63, size, '#fffada88')
    }
    shell(-108, -192)
    // Flexible trunk, narrowing towards the nozzle.
    const offset = nozzle(t, arrival)
    const points: number[][] = []
    for (let i = 0; i < 24; i++) {
      const u = i / 23,
        q = u * u
      points.push([
        -90 - 52 * u - 7 * Math.sin(5 * u) + q * offset.x,
        -82 + 48 * Math.sin(u * 2.7) + q * offset.y,
        round(10 - 5 * u),
      ])
    }
    for (let [a, b, s] of points) dot(a, b, s + 2, edge)
    for (const [i, [a, b, s]] of points.entries()) {
      dot(a, b, s, i % 2 ? shade : rust)
      dot(a - 2, b - 1, s - 2, i % 2 ? wood : light)
      dot(a - 4, b - 1, 1, glint)
    }
    const [a, b] = points.at(-1)!
    r(a - 8, b - 5, 16, 6, edge)
    r(a - 7, b - 4, 14, 3, brass)
    r(a - 4, b - 4, 4, 3, white)
    poly(edge, -87, -78, -99, -62, -119, -56, -133, -59, -123, -51, -102, -51, -88, -57, -76, -71)
    poly(white, -86, -76, -99, -60, -119, -55, -130, -58, -122, -53, -103, -53, -89, -59, -78, -71)
    line(-100, -56, -88, -63, '#fec678', 2)
    line(-86, -76, -77, -69, edge, 4)
    line(-86, -75, -77, -68, brass, 2)
    if (arrival > 0) shower(t, arrival, heroX - x)
  })
}
