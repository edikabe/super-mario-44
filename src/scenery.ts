import { rect as r, dot, oval, poly, line, at, layer, rng, gradient, white, ink, text } from './pixels.ts'

export function cloud(x: number, y: number, size: number, seed: number) {
  const rand = rng(seed),
    lobes = []
  for (let i = -size; i <= size; i += 6) {
    const h = (size - Math.abs(i)) * 0.51
    lobes.push([i, rand(6), Math.floor(h * 0.55 + rand(9) + 3)])
  }
  for (const [dy, c] of [
    [6, '#8ad9ed'],
    [3, '#ffdec6'],
    [0, '#fff9de'],
  ] as const) {
    for (const [i, z, s] of lobes) oval(x + i, y + dy - z, s, s, c)
    r(x - size - 10, y + dy, 2 * size + 20, 4, c)
  }
  for (let i = 0; i < 8; i++)
    r(x - size - 28 + rand(size * 2 + 32), y + rand(18) - 3, rand(35) + 8, 1 + rand(3), '#fff9de')
}
function titan(x: number, y: number) {
  const d = '#9d6262',
    mid = '#e8903b',
    yel = '#ffce48',
    hi = '#ffef98'
  at(x, y, () => {
    for (let side of [-1, 1])
      at(
        0,
        0,
        () => {
          poly(d, 2, -63, 12, -63, 28, 0, 16, 0, 4, -42)
          poly(mid, 2, -64, 10, -64, 25, 0, 16, 0, 4, -42)
          line(10, -48, 20, -5, yel, 3)
          r(14, -6, 16, 6, d)
        },
        side,
        1,
      )
    r(-14, -63, 28, 14, d)
    r(-15, -64, 27, 11, yel)
    r(-12, -54, 23, 2, mid)
    r(-6, -88, 13, 24, mid)
    r(-6, -88, 6, 24, yel)
    line(-37, -85, -5, -122, d, 2)
    line(0, -122, 85, -153, d)
    line(3, -120, 54, -126, d)
    poly(d, -12, -80, -4, -125, 3, -125, 8, -80)
    poly(yel, -11, -81, -4, -123, 1, -123, 2, -81)
    poly(d, -5, -91, 85, -156, 88, -151, 3, -79)
    poly(yel, -5, -91, 85, -156, 87, -153, 2, -82)
    line(2, -90, 83, -153, hi, 2)
    line(85, -152, 85, -76, d)
    r(83, -85, 5, 8, mid)
    r(84, -78, 3, 5, d)
    r(-39, -90, 50, 10, d)
    r(-38, -90, 50, 7, mid)
    r(-38, -91, 50, 3, yel)
    r(-41, -89, 16, 14, mid)
    r(-41, -88, 5, 12, yel)
    r(7, -94, 11, 14, d)
    r(8, -94, 9, 13, yel)
    r(10, -92, 7, 6, '#4e7589')
    r(7, -95, 13, 2, hi)
    for (let i = -36; i < 7; i += 5) r(i, -96, 1, 5, d)
    r(-36, -96, 45, 1, d)
  })
}
export function castle(x: number, y: number) {
  const dark = '#485580',
    slate = '#53689d',
    blue = '#6896bc',
    shade = '#c18d82',
    sun = '#ffe4b1',
    sand = '#e9b38c'
  function window(a: number, b: number) {
    r(a - 1, b - 1, 6, 10, white)
    r(a, b, 4, 9, dark)
    r(a, b + 3, 4, 1, sun)
    r(a + 2, b, 1, 9, sun)
  }
  function turret(a: number, b: number, w: number, h: number) {
    r(a - w, b, 2 * w, -b, shade)
    r(a - w, b, w + 4, -b, sand)
    r(a - w + 3, b, w - 5, -b, sun)
    for (let i = 0; i < 5; i++) r(a - w + 2 + i * 5, b + 3, 3, 6, shade)
    r(a - w - 2, b, 2 * w + 4, 4, sun)
    r(a - w - 3, b, 2 * w + 6, 1, dark)
    poly(dark, a - w - 4, b, a - 5, b - h * 0.53, a, b - h, a + 5, b - h * 0.5, a + w + 4, b)
    poly(slate, a - w - 3, b - 2, a, b - h + 6, a + 2, b - 2)
    line(a - w, b - 5, a - 2, b - h + 13, blue, 2)
    r(a, b - h - 8, 1, 10, dark)
    dot(a, b - h, 2, dark)
    window(a - 4, b + 12)
  }
  at(x, y, () => {
    r(-76, -78, 145, 78, sun)
    poly(slate, -82, -77, -57, -109, 54, -109, 76, -77)
    r(-75, -79, 146, 3, dark)
    for (let i = -55; i < 60; i += 17) {
      r(i, -91, 9, 14, sun)
      poly(dark, i - 2, -91, i + 4, -98, i + 11, -91)
      window(i + 2, -88)
      for (let j = 0; j < 3; j++) window(i + 2, -71 + j * 18)
    }
    for (const i of [-52, 39]) {
      r(i, -117, 9, 15, sand)
      r(i - 1, -118, 11, 3, sun)
    }
    turret(7, -90, 13, 43)
    poly('#ef5542', 8, -141, 24, -138, 15, -135, 8, -135)
    turret(-70, -66, 16, 46)
    turret(65, -73, 16, 47)
    r(-101, -39, 202, 39, shade)
    r(-101, -38, 202, 32, sand)
    r(-101, -39, 202, 5, sun)
    for (let i = -99; i < 100; i += 9) {
      r(i, -42, 6, 3, sun)
      r(i, -34, 3, 4, shade)
      if (i % 3 === 0) r(i, -26, 3, 7, dark)
    }
    for (let i of [-92, -36, 38, 86]) {
      r(i - 15, -46, 30, 46, shade)
      r(i - 15, -46, 20, 46, sand)
      r(i - 12, -46, 9, 46, sun)
      r(i - 18, -49, 36, 6, sun)
      r(i - 18, -45, 36, 2, shade)
      for (let j = -17; j < 16; j += 6) r(i + j, -52, 4, 4, sun)
      r(i - 5, -34, 3, 8, dark)
      r(i + 8, -34, 2, 8, dark)
    }
    oval(0, -12, 11, 14, dark)
    r(-11, -13, 23, 13, dark)
  })
}
function lu(x: number, y: number) {
  at(x, y, () => {
    r(-18, -92, 36, 92, '#c47660')
    r(-15, -90, 24, 90, '#ffc586')
    for (let i = -16; i <= 14; i += 9) {
      r(i, -91, 3, 91, '#fff1c1')
      r(i + 3, -53, 5, 17, '#567093')
    }
    r(-21, -97, 42, 9, '#598690')
    r(-21, -95, 42, 3, '#ffca60')
    oval(0, -98, 17, 26, '#48899d')
    oval(-3, -102, 11, 21, '#65beb2')
    r(-18, -105, 36, 3, '#fec769')
    for (let i = -14; i <= 14; i += 7) r(i, -110, 2, 14, '#ffe9a7')
    r(-7, -130, 14, 9, '#586086')
    r(-6, -129, 12, 6, '#ffcd68')
    r(-1, -143, 2, 15, '#556183')
    dot(0, -142, 2, '#ffad50')
    r(-13, -85, 26, 22, '#bb5246')
    r(-8, -81, 3, 13, white)
    r(-8, -71, 7, 3, white)
    r(1, -81, 3, 13, white)
    r(7, -81, 3, 13, white)
    r(1, -71, 9, 3, white)
  })
}
function houses(w: number, far: boolean) {
  const rand = rng(54),
    roofs = far ? ['#80b3cc', '#8cbdd0'] : ['#536598', '#537ba1', '#566897']
  for (let x = -5; x < w; ) {
    const b = 13 + rand(24),
      h = 10 + rand(far ? 48 : 30),
      roof = roofs[rand(roofs.length)]
    r(x, -h, b, h, far ? '#96c5d3' : ['#fbdda9', '#efab89', '#ffe9bb', '#ebb794'][rand(4)])
    poly(roof, x - 1, -h, x + 4, -h - 9, x + b - 4, -h - 9, x + b + 1, -h)
    r(x + b - 6, -h - 12, 3, 9, roof)
    if (far && rand(6) === 0) poly(roof, x, -h, x + 7, -h - 39, x + 14, -h)
    if (!far) {
      r(x + b - 4, -h, 4, h, '#bd8e8d')
      for (let a = x + 3; a < x + b - 5; a += 6) {
        r(a, -h - 5, 3, 5, white)
        for (let z = -h + 3; z < -3; z += 9) r(a, z, 2, 5, roof)
      }
    }
    x += b
  }
}
function trees(w: number) {
  const rand = rng(6)
  for (let i = 0; i < w; i += 3 + rand(9)) {
    const a = rand(11) + 2,
      b = -a - rand(8)
    r(i, b, 2, -b, '#756278')
    dot(i, b, a, '#297586')
    dot(i - 2, b - 2, a - 1, '#4da880')
    dot(i - 3, b - 4, Math.floor(a * 0.65), '#a6ce65')
  }
  r(0, -4, w, 5, '#937484')
  r(0, -5, w, 2, '#ffe09c')
  r(0, 0, w, 3, '#517798')
}
function gull(x: number, y: number, t: number) {
  const v = Math.round(3 * Math.sin(t * 4 + x / 50))
  for (const s of [-1, 1]) {
    line(x, y, x + s * 4, y - 3, '#416790', 2)
    line(x + s * 4, y - 3, x + s * 8, y - 3 + v, '#416790')
  }
}
export function scenery(w: number, h: number, base: number) {
  const y = base - 32,
    width = w
  const sky = layer(w, h, () => {
    r(0, 0, w, y, gradient(0, y, '#218bec', '#49c7fa', '#99e7f6', '#fff0b7'))
    const sunX = w * 0.73,
      sunY = y - 166
    for (const [s, c] of [
      [57, '#fffec028'],
      [47, '#ffffbe55'],
      [37, '#fff6b8'],
      [33, '#fffbd9'],
    ] as const)
      dot(sunX, sunY, s, c)
    if (h > 530) {
      cloud(19, y - 336, 47, 45)
      cloud(w - 24, 112, 65, 57)
    }
    cloud(-8, y - 153, 63, 5)
    cloud(w - 16, y - 136, 75, 8)
    cloud(w * 0.46, y - 103, 46, 6)
    cloud(w * 0.82, y - 101, 55, 9)
    const rand = rng(120)
    for (let i = -20; i < w + 40; i += 60) cloud(i, y - 44 - rand(25), 38 + rand(36), rand(990))
    r(0, y, w, h - y, gradient(y, h - y, '#48b9cc', '#258ccc', '#22569c', '#212d68'))
    for (let i = 0; i < w * 2; i++) {
      const u = rand(w),
        v = rand(h - y)
      r(u, y + v, rand(23) + 2, rand(2) + 1, v < 14 ? '#3e739766' : '#b8f5e244')
    }
  })
  const city = layer(width, 212, () =>
    at(0, 207, () => {
      houses(width, true)
      titan(w - 95, -8)
      castle(w * 0.51, -2)
      lu(60, 0)
      at(0, 8, () => houses(width, false))
      trees(width)
    }),
  )
  return (cam: number, t: number) => {
    sky(0, 0)
    const sx = cam * 0.24
    for (let i = 0; i < 3; i++)
      gull(
        w * 0.57 + i * 25 - ((t * 6 + i * 11 + cam * 0.07) % (w + 120)) + 20,
        y - 183 + Math.sin(t + i) * 4 - (i % 2) * 13,
        t + i,
      )
    city(-sx, y - 207)
    for (let i = 0; i < 75; i++) {
      const x = ((((i * 179 + t * (4 + (i % 7)) - cam * 0.37) % (w + 32)) + w + 32) % (w + 32)) - 16
      r(x, y + 5 + ((i * 47) % (h - y)), 3 + (i % 15), 1 + Number(i % 4 === 0), i % 4 ? '#84e6ec' : '#fff8bc')
    }
  }
}

function street(w: number, h: number, y: number) {
  const rand = rng(7)
  r(0, 0, w, h, gradient(0, y, '#2ca2ea', '#8ae7fa', '#ffefc3'))
  for (let i = 0; i < w; i += 175) cloud(i, y - 171 - rand(35), 64, rand(400))
  at(0, y, () => {
    houses(w, true)
    for (let i = 0; i < w; i += 120) {
      const a = 98 + rand(40),
        c = ['#ffd28d', '#fff0c1', '#ffbc87'][rand(3)]
      r(i, -a, 120, a, c)
      r(i, -a, 6, a, '#ce927a')
      r(i + 5, -a, 3, a, white)
      poly('#455384', i - 1, -a, i + 12, -a - 32, i + 110, -a - 32, i + 122, -a)
      r(i + 12, -a - 42, 9, 24, '#ad6c63')
      r(i + 11, -a - 42, 12, 4, '#f89d68')
      r(i, -a, 120, 4, '#bb826e')
      for (let j = i + 16; j < i + 114; j += 21) {
        r(j, -a - 17, 12, 15, c)
        r(j + 2, -a - 14, 8, 11, '#557095')
        r(j - 1, -a - 19, 14, 2, '#303b66')
        for (let z = 8 - a; z < -52; z += 29) {
          r(j, z, 13, 22, white)
          r(j + 2, z + 2, 9, 18, '#59638a')
          r(j + 2, z + 2, 9, 6, '#7192ad')
          r(j + 6, z + 2, 1, 18, white)
          r(j, z + 9, 13, 1, c)
          r(j - 3, z + 20, 19, 3, '#905870')
          r(j - 2, z + 14, 17, 1, '#494c6d')
          for (let k = -2; k < 16; k += 3) r(j + k, z + 15, 1, 5, '#494c6d')
        }
      }
      const shop = ['#208078', '#b54f48', '#405986', '#376f86'][(i / 120) % 4]
      r(i + 3, -49, 114, 49, shop)
      r(i + 7, -30, 105, 28, ink)
      for (let a = i + 10; a < i + 112; a += 25) r(a, -25, 21, 19, '#ffb473')
      text(['CRÊPERIE', 'BERLINGOTS', 'LIBRAIRIE', 'POMMERAYE'][(i / 120) % 4], i + 60, -40, 15, white)
      for (let j = 0; j < 14; j++) r(i + 4 + j * 8, -33, 8, 8, j % 2 ? '#ee805f' : white)
    }
    r(0, -4, w, 120, '#54587b')
    r(0, 1, w, 4, '#a8b1c7')
    r(0, 12, w, 2, '#252d52')
    for (let i = 90; i < w; i += 182) {
      r(i, -106, 4, 103, '#29395b')
      r(i - 11, -104, 27, 3, ink)
      r(i + 1, -100, 1, 96, '#9097b0')
    }
    r(0, -97, w, 1, ink)
  })
}
function stadium(w: number, h: number, y: number) {
  const rand = rng(194)
  r(0, 0, w, h, gradient(0, y, '#5676d9', '#ff9b7a', '#ffd882'))
  cloud(249, y - 156, 80, 11)
  cloud(711, y - 128, 84, 66)
  at(0, y, () => {
    for (let i = 48; i < w; i += 334) {
      r(i, -174, 6, 98, ink)
      r(i - 28, -190, 62, 23, ink)
      for (let j = -25; j < 32; j += 8) for (let k = -187; k < -168; k += 7) r(i + j, k, 7, 5, '#ffffcc')
      dot(i, -180, 42, '#fffada22')
    }
    r(0, -116, w, 115, '#124757')
    r(0, -124, w, 10, '#207c69')
    r(0, -125, w, 3, '#f5f69a')
    for (let k = 0; k < 8; k++) {
      for (let i = rand(7); i < w; i += 8) {
        const j = -104 + k * 11 + rand(4),
          col = ['#fff5ba', '#ffc344', '#ffed35', '#14965c', '#fae024'][rand(5)]
        r(i, j, 7, 7, col)
        r(i + 1, j - 4, 5, 5, ['#cb7551', '#834638', '#ffba7d'][rand(3)])
        r(i + 1, j - 5, 5, 2, ink)
        if (!rand(5)) {
          r(i - 1, j - 4, 1, 7, col)
          r(i + 7, j - 4, 1, 7, col)
        }
      }
    }
    for (let i = 0; i < w; i += 225) {
      r(i, -79, 163, 24, '#0e644e')
      r(i, -79, 163, 2, '#ffef49')
      r(i, -57, 163, 2, '#ffef49')
      text(i % 2 ? 'ICI C’EST NANTES' : 'ALLEZ LES CANARIS', i + 81, -66, 18, '#ffed3f')
    }
    r(0, -116, w, 98, '#18475858')
    // Leave a clear band behind the players so their kits read against the crowd.
    r(0, -46, w, 40, '#123555')
    r(0, -45, w, 3, '#4e8192')
    r(0, -42, w, 2, '#172643')
    r(0, -37, w, 23, '#146568')
    for (let i = 0; i < w; i += 86) {
      for (let j = 0; j < 3; j++)
        poly('#187672', i + j * 10, -15, i + j * 10 + 13, -36, i + j * 10 + 18, -36, i + j * 10 + 5, -15)
      r(i + 60, -38, 2, 26, '#12485a')
    }
    r(0, -11, w, 11, '#329545')
    r(0, -11, w, 2, '#cff27b')
    r(0, 0, w, 80, '#64b53f')
  })
}
function factory(w: number, h: number, y: number) {
  r(0, 0, w, h, gradient(0, y, '#3a2951', '#a74750', '#e26b45'))
  at(0, y, () => {
    for (let a = -y; a <= 0; a += 12)
      for (let i = 0; i < w; i += 32) {
        r(i + ((a + y) % 24 ? 0 : 16), a, 30, 10, '#ffb97015')
      }
    for (let i = 0; i < w; i += 180) {
      r(i, -218, 166, 135, '#46274a')
      r(i + 4, -214, 158, 127, gradient(-214, 127, '#5d67cc', '#ff9678', '#ffcb86'))
      at(i + 68, -73, () => lu(0, 0))
      r(i, -119, 164, 34, '#714662')
      r(i, -117, 164, 15, '#a2636a')
      for (let j = i + 1; j < i + 160; j += 32) r(j, -216, 4, 132, '#473754')
      r(i, -160, 163, 5, '#473754')
      r(i + 165, -y, 13, y, '#843b4d')
      r(i + 168, -y, 4, y, '#db7451')
      r(i + 38, -y, 2, y - 146, ink)
      poly(ink, i + 23, -137, i + 33, -149, i + 45, -149, i + 56, -137)
      r(i + 26, -137, 27, 3, '#fff39c')
      dot(i + 39, -136, 18, '#ffda812c')
      r(i + 92, -132, 50, 45, '#fff5c3')
      r(i + 94, -130, 46, 41, '#cd3942')
      text('LU', i + 117, -107, 40, white)
    }
    r(0, -70, w, 12, '#593444')
    r(0, -68, w, 8, '#ce7443')
    r(0, -67, w, 2, '#ffab54')
    for (let i = 0; i < w; i += 70) {
      r(i, -73, 7, 19, '#3a2b47')
      r(i + 1, -72, 4, 17, '#ffbd77')
    }
    r(0, -52, w, 160, '#623344')
    for (let i = 0; i < w; i += 124) {
      r(i, -51, 116, 54, '#803547')
      r(i + 4, -47, 108, 52, '#36243a')
      r(i + 10, -37, 96, 54, gradient(-37, 50, '#c74222', '#fc932c', '#ffe157'))
      for (let j = i + 12; j < i + 103; j += 12) r(j, -37, 4, 37, '#672432')
    }
  })
}
// Quai des Antilles seen from the river. Receding spacing and proportions
// follow the views referenced in docs/anneaux.md. Coordinates relative to the quay.
const waterY = (x: number) => -Math.min(20, Math.round(x / 56))
const rings = Array.from({ length: 18 }, (_, i) => {
  const perspective = 1 / (1 + 0.032 * i)
  const x = Math.round(47 + 98 * i * perspective)
  return {
    x,
    rx: Math.round(17 * perspective),
    ry: Math.round(21 * perspective),
    color: ['#5681ff', '#ff4052', '#3bfa96'][i % 3],
  }
})
function antilles(w: number) {
  // Timber fenders and masonry descend from the promenade to the waterline.
  for (let x = 0; x < w; x += 4) {
    const bottom = waterY(x)
    r(x, -43, 4, 43 + bottom, x % 12 ? '#292944' : '#332f4d')
    r(x, bottom - 5, 4, 5, '#1b213c')
    if (x % 36 === 0) {
      r(x, -41, 6, 40 + bottom, '#171f39')
      r(x + 1, -41, 2, 38 + bottom, '#504460')
      r(x, -27, 6, 2, '#262842')
    }
  }
  for (let x = 0; x < w; x += 36) {
    const brace = waterY(x) - 7
    line(x + 6, brace, x + 35, -41, '#151c36', 3)
    line(x + 6, brace - 1, x + 35, -42, '#514363')
  }
  r(0, -51, w, 8, '#675673')
  r(0, -45, w, 4, ink)
  r(0, -45, w, 1, '#cf9590')
  for (let x = 0; x < w; x += 6) r(x, -58, 2, 11, ink)
  r(0, -58, w, 2, ink)
  r(0, -59, w, 1, '#e1aaa0')
  for (let x = 102; x < w; x += 181) {
    r(x, -96, 2, 48, ink)
    dot(x + 1, -95, 10, '#ffc15622')
    dot(x + 1, -95, 6, '#ffd56d44')
    dot(x + 1, -95, 3, '#ffb84c')
    dot(x + 1, -95, 2, white)
    r(x - 3, -99, 9, 2, ink)
  }
  for (const { x, rx, ry, color } of rings) {
    // Short, flared steel shoe on the outside edge, in front of the railing.
    poly(ink, x - 10, -53, x + 10, -53, x + 6, -43, x - 6, -43)
    poly('#9694ae', x - 8, -51, x + 8, -51, x + 4, -46, x - 4, -46)
    r(x - 6, -50, 12, 2, color)
    r(x - 6, -42, 12, 40 + waterY(x), color + '28')
    const cy = -53 - ry
    // Draw each annulus in scanlines: the metal edge, halo and luminous tube
    // stay hollow, so that the warehouses remain visible through each ring.
    for (const [outer, inner, paint] of [
      [6, -6, color + '30'],
      [3, -3, ink],
      [2, -2, color],
      [0, -1, '#ffffffcd'],
    ] as const) {
      for (let y = -ry - outer; y <= ry + outer; y++) {
        const span = (offset: number) =>
          Math.round((rx + offset) * Math.sqrt(Math.max(0, 1 - (y / (ry + offset + 0.3)) ** 2)))
        const a = span(outer),
          b = span(inner)
        if (!b) r(x - a, cy + y, 2 * a + 1, 1, paint)
        else {
          r(x - a, cy + y, a - b + 1, 1, paint)
          r(x + b, cy + y, a - b + 1, 1, paint)
        }
      }
    }
  }
}
function reflections(cam: number, w: number, h: number, t: number) {
  for (const { x, rx, color } of rings) {
    const cx = x - cam
    if (cx < -40 || cx > w + 40) continue
    const bottom = waterY(x)
    for (let d = 0; d < h - bottom; d += 3) {
      const wave = Math.sin(t * 2 + x + d * 1.7) * 3 + Math.sin(d * 2.3 + t + x) * 2
      const reach = rx * (0.66 + 0.27 * Math.cos(d * 4 + x + t)) + d * 0.06
      r(cx + wave - reach, bottom + d, reach * 2, 3, color + (d < 32 ? '50' : '30'))
      r(cx + wave * 1.6 - reach / 2, bottom + d, reach, 1, color + (d < 32 ? 'cc' : '88'))
    }
  }
}
function loire(w: number, h: number, y: number, night: boolean) {
  const rand = rng(477)
  r(
    0,
    0,
    w,
    y,
    gradient(0, y, ...(night ? ['#14163d', '#322264', '#933f82'] : ['#5442a0', '#ec6c91', '#ffc259'])),
  )
  for (let i = 0; i < 240; i++) r(rand(w), rand(y - 60), 1, 1, white)
  dot(267, y - 151, 41, '#ffed9c33')
  dot(267, y - 151, 30, white)
  if (night) dot(277, y - 161, 27, '#332261')
  at(0, y, () => {
    titan(172, -61)
    titan(652, -60)
    for (let i = 0; i < w; i += 27) {
      const a = rand(32) + 63
      r(i, -a, 27, a, '#3c3560')
      poly('#26284d', i, -a, i + 6, -a - 9, i + 21, -a - 9, i + 27, -a)
      for (let j = 3; j < 26; j += 6)
        for (let k = 5; k < a - 48; k += 10) r(i + j, k - a, 3, 5, rand(4) ? '#fda764' : '#64558e')
    }
    r(0, -22, w, h - y + 22, gradient(-22, h - y + 22, '#543b84', '#17326e', ink))
    for (let i = 0; i < w / 2; i++) r(rand(w), rand(h - y + 22) - 22, rand(18) + 2, 1, '#97b0ea44')
    antilles(w)
  })
}
export function backdrop(
  place: 'commerce' | 'beaujoire' | 'lu' | 'navibus' | 'machines',
  w: number,
  h: number,
  base: number,
) {
  const make = { commerce: street, beaujoire: stadium, lu: factory, navibus: loire, machines: loire }[place]
  const river = place === 'machines' || place === 'navibus'
  const width = w + (place === 'commerce' ? 1340 : 1024)
  const scene = layer(width, h, () =>
    make(width, h, base + (place === 'commerce' ? 36 : river ? -34 : 0), place === 'machines'),
  )
  return (cam: number, t: number) => {
    scene(-cam * 0.38, 0)
    if (!river) return
    at(0, base - 34, () => reflections(Math.round(cam * 0.38), w, h - base + 34, t))
    for (let i = 0; i < 36; i++)
      r(((i * 97 + t * 9) % (w + 20)) - 10, base - 23 + ((i * 43) % (h - base + 20)), 3 + (i % 12), 1, white)
  }
}
