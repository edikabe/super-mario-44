import { sparkle } from './art.ts'
import { at, dot, gradient, layer, line, oval, poly, rect as r, rng, round } from './pixels.ts'

// A compressed view of the old town, not a second set of ramparts.
// Façade and street references: docs/abords-chateau.md.
function cathedral() {
  const shadow = '#604368',
    stone = '#ba838d',
    light = '#efb891',
    glass = '#463961'
  function lancet(x: number, bottom: number, half: number, height: number, color: string) {
    const shoulder = bottom - height + half
    poly(color, x - half, shoulder, x, bottom - height, x + half + 1, shoulder)
    r(x - half, shoulder, half * 2 + 1, bottom - shoulder, color)
  }
  // Flat-topped twin towers and a tall pointed window above the middle portal.
  r(-43, -107, 86, 107, stone)
  poly(shadow, -21, -106, 0, -125, 21, -106)
  line(-18, -107, 0, -125, light, 2)
  line(0, -125, 18, -107, light, 2)
  for (let i = 0; i < 3; i++) r(-10 + i * 4, -111 - i * 4, 21 - i * 8, 1, stone)
  r(0, -130, 1, 9, shadow)
  r(-2, -128, 5, 1, shadow)
  r(-18, -107, 36, 3, light)
  lancet(0, -69, 13, 35, light)
  lancet(0, -71, 11, 30, shadow)
  for (let x = -8; x <= 8; x += 4) lancet(x, -72, 1, 16, '#e49c93')
  dot(0, -92, 4, '#e9ad93')
  dot(0, -92, 2, '#9b647c')
  for (const x of [-7, 6]) dot(x, -90, 1, '#ffd092')
  for (const side of [-1, 1]) {
    const x = side * 30
    r(x - 13, -133, 26, 133, shadow)
    r(x - 12, -131, 21, 131, stone)
    r(x - 12, -132, 24, 2, light)
    lancet(x, -106, 7, 23, light)
    lancet(x, -107, 5, 20, glass)
    r(x, -124, 1, 18, stone)
    r(x - 12, -105, 24, 3, light)
    for (const dx of [-11, 10]) {
      const u = x + dx
      r(u - 2, -135, 6, 104, shadow)
      r(u - 2, -135, 3, 103, light)
      poly(stone, u - 3, -135, u, -145, u + 4, -135)
      r(u - 1, -142, 1, 7, light)
      for (const y of [-131, -107, -88, -66]) r(u - 3, y, 8, 2, light)
    }
    for (const dx of [-4, 3]) {
      lancet(x + dx, -72, 2, 12, shadow)
      r(x + dx, -80, 1, 8, stone)
    }
    for (let i = 0; i < 5; i++) r(x - 8 + i * 4, -104, 2, 3, shadow)
    lancet(x, -19, 8, 34, shadow)
    lancet(x, -20, 5, 30, glass)
    r(x - 10, -65, 20, 2, light)
  }
  r(-18, -67, 36, 3, light)
  lancet(0, -16, 16, 47, shadow)
  lancet(0, -16, 12, 42, glass)
}

function bouffay(width: number) {
  const rand = rng(44)
  const slate = '#392e58',
    dark = '#392847'
  for (let x = -8; x < width; ) {
    const w = 30 + rand(22),
      y = -32 - rand(21)
    r(x, y, w, -y, ['#82526a', '#69476a', '#995766'][rand(3)])
    poly(slate, x - 2, y, x + 5, y - 12, x + w - 5, y - 12, x + w + 2, y)
    r(x + w - 9, y - 17, 4, 10, slate)
    r(x, y, w, 2, dark)
    for (let i = x + 5; i < x + w - 5; i += 10) {
      poly('#5a3955', i - 1, y - 4, i + 2, y - 9, i + 6, y - 4)
      r(i, y - 5, 4, 5, '#b67b81')
      r(i + 1, y - 4, 2, 4, slate)
      for (let j = y + 5; j < -8; j += 12) {
        r(i, j, 5, 8, slate)
        if (!rand(3)) r(i + 1, j + 1, 3, 6, '#ffb378')
        r(i - 1, j + 8, 7, 1, '#b17578')
      }
    }
    x += w
  }
  // Ochre crossed timbers, projecting storeys and slate gables of the Bouffay.
  for (const [x, top] of [
    [82, -66],
    [558, -73],
    [600, -60],
  ]) {
    const wood = top === -60 ? '#5c3a5a' : '#884556'
    r(x - 18, top, 36, -top, dark)
    poly('#c58678', x - 20, top, x, top - 21, x + 20, top)
    for (const side of [-1, 1]) {
      line(x, top - 22, x + side * 22, top - 1, slate, 3)
      line(x, top - 15, x + side * 14, top, wood, 2)
    }
    r(x - 2, top - 11, 6, 10, slate)
    for (let y = top; y < -16; y += 18) {
      r(x - 20, y, 40, 18, wood)
      for (let j = x - 18; j < x + 16; j += 9) {
        r(j, y + 2, 8, 15, '#d3927b')
        line(j, y + 2, j + 7, y + 16, wood)
        line(j + 7, y + 2, j, y + 16, wood)
      }
      for (const j of [x - 12, x + 5]) {
        r(j, y + 3, 8, 12, dark)
        r(j + 1, y + 4, 6, 10, rand(2) ? '#e59b75' : '#574366')
        r(j + 3, y + 4, 1, 10, dark)
        r(j, y + 7, 8, 1, dark)
      }
      r(x - 21, y, 42, 2, dark)
    }
  }
}

function garden(width: number) {
  const rand = rng(137)
  for (let x = 14; x < width; x += 63 + rand(90)) {
    const y = -22 - rand(18)
    r(x - 2, y, 4, -y, '#352545')
    for (const offset of [-9, 9, 0]) {
      const top = y + (offset ? 6 : -3)
      oval(x + offset, top, 11, 12, '#233053')
      oval(x + offset - 2, top - 3, 9, 9, '#354667')
      oval(x + offset - 3, top - 6, 7, 4, '#525877')
    }
  }
  r(0, -11, width, 11, '#23294c')
  for (let x = 0; x < width; x += 7) oval(x, -11, 6, 2 + rand(4), '#293d5d')
  for (let x = 0; x < width; x += 10) r(x, -18, 1, 13, '#23223e')
  r(0, -16, width, 1, '#23223e')
  r(0, -6, width, 2, '#ad7381')
  r(0, -4, width, 4, '#463354')
  for (let x = 48; x < width; x += 122) {
    r(x - 1, -31, 2, 26, '#262343')
    dot(x, -31, 9, '#ffaf5324')
    r(x - 3, -35, 7, 9, '#32213d')
    r(x - 2, -34, 5, 7, '#ffbd70')
    r(x - 1, -33, 3, 5, '#fff0ab')
    poly('#282242', x - 5, -35, x, -40, x + 6, -35)
  }
}

export function moat(w: number, h: number, base: number, maxCam: number) {
  const horizon = base - 25
  const speed = { sky: 0.03, church: 0.22, town: 0.32, bank: 0.42 }
  const span = (factor: number) => w + Math.ceil(round(maxCam) * factor)
  const skyWidth = span(speed.sky),
    townWidth = span(speed.town),
    bankWidth = span(speed.bank)
  const moonX = Math.min(168, w * 0.32),
    moonY = horizon - 176
  const sky = layer(skyWidth, horizon, () => {
    const rand = rng(1532)
    r(0, 0, skyWidth, horizon, gradient(0, horizon, '#10123b', '#473782', '#c0558f', '#ffb764'))
    for (let i = 0; i < 200; i++) r(rand(skyWidth), rand(horizon), 1, 1, '#fff4cd')
    dot(moonX, moonY, 35, '#ffd68029')
    dot(moonX, moonY, 26, '#fff6b8')
  })
  const church = layer(94, 147, () => at(47, 147, cathedral))
  const town = layer(townWidth, 100, () => at(0, 100, () => bouffay(townWidth)))
  const bank = layer(bankWidth, h - horizon + 64, () =>
    at(0, 64, () => {
      const depth = h - horizon,
        rand = rng(721)
      garden(bankWidth)
      r(0, 0, bankWidth, depth, gradient(0, depth, '#645383', '#282c62', '#172450'))
      for (let i = 0; i < bankWidth; i++) r(rand(bankWidth), rand(depth), rand(11) + 2, 1, '#bda0db47')
    }),
  )
  return (cam: number, t: number) => {
    const drift = round(cam * speed.sky)
    sky(-drift, 0)
    for (let i = 0; i < 15; i++) {
      const x = (i * 177.5) % skyWidth,
        y = horizon - 80 - ((i * 83) % (horizon - 80))
      if (Math.hypot(x - moonX, y - moonY) > 35) sparkle(x - drift, y, round(2 * Math.sin(i + t * 2)))
    }
    church(244 - 47 - cam * speed.church, horizon - 147)
    town(-cam * speed.town, horizon - 100)
    const offset = round(cam * speed.bank)
    bank(-offset, horizon - 64)
    for (let x = 48 - (offset % 122); x < w + 10; x += 122) {
      for (let j = 0; j < 7; j++) {
        const ripple = Math.sin(3 * t + j * 5 + x + offset)
        r(x - 4 + ripple * 4, horizon + 2 + j * 4, 4 + j + 3 * ripple, 1, j < 3 ? '#ffc38b' : '#eb907e99')
      }
    }
  }
}
