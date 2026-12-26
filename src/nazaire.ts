import { cloud, wisps } from './clouds.ts'
import {
  rect as r,
  dot,
  oval,
  poly,
  line,
  at,
  layer,
  white,
  ink,
  text,
  rng,
  gradient,
  round,
} from './pixels.ts'

// Keep deck, viaduct piers and stay anchors on the same road profile.
function road(distance: number) {
  const u = Math.min(1, Math.abs(distance) / 425)
  return -round(9 + 77 * (1 - u * u * (3 - 2 * u)))
}
function bridge() {
  const steel = '#54476c'
  for (const side of [-1, 1])
    at(
      0,
      0,
      () => {
        for (let x = 98; x < 425; x += 41) {
          const y = road(x)
          r(x - 3, y, 7, -y, steel)
          r(x - 3, y, 3, -y, '#ad9da8')
          r(x - 6, y + 5, 13, 6, steel)
          r(x - 6, -4, 13, 4, steel)
          r(x - 5, -3, 6, 3, '#b49597')
        }
        for (let j = 0; j < 10; j++) {
          const a = 92 - j * 9,
            b = 107 + j * 10,
            y = -166 + j * 6
          line(98, y, a, road(a), '#fff4d9')
          line(98, y, b, road(b), '#ffdfb4')
        }
        r(94, -170, 9, 170, steel)
        r(95, -170, 5, 170, '#bda7a2')
        for (let i = 0; i < 10; i++) {
          r(94, -170 + i * 9, 9, 9, i % 2 ? '#f5edd6' : '#dc403b')
          r(100, -170 + i * 9, 3, 9, i % 2 ? '#bcb1c2' : '#a52e42')
        }
        dot(98, -172, 3, '#fa5b45')
        dot(98, -172, 1, white)
        for (let x = 0; x < 425; x++) {
          const y = road(x)
          r(x, y, 1, 9, steel)
          r(x, y, 1, 4, '#e55d47')
          r(x, y - 1, 1, 1, '#ffeecc')
          if (x % 29 === 5) {
            r(x, y - 6, 1, 6, steel)
            r(x - 2, y - 7, 3, 1, white)
          }
        }
      },
      side,
      1,
    )
}
function crane(x: number, y: number, side: number) {
  at(
    x,
    y,
    () => {
      const shade = '#775076'
      for (const a of [-14, 14]) line(a, 0, 0, -53, shade, 5)
      r(-16, -51, 32, 8, shade)
      r(-12, -63, 18, 14, shade)
      r(-10, -61, 7, 5, '#ffb451')
      r(-1, -61, 4, 5, '#ffda88')
      line(-20, -48, 43, -91, shade, 4)
      line(0, -51, 43, -84, shade, 3)
      line(-19, -50, -5, -85, shade, 2)
      line(-5, -85, 43, -90, shade)
      r(43, -90, 1, 46, shade)
      r(41, -46, 5, 4, shade)
    },
    side,
    1,
  )
}
function queenMary() {
  const navy = '#18213d',
    shadow = '#9babc9',
    glass = '#345070',
    ivory = '#fff3db'
  // Stepped aft decks, long promenade and forward bridge with overhanging wings.
  for (let deck = 0; deck < 8; deck++) {
    const x = -181 + deck * 6,
      right = deck < 6 ? 132 : 126 - (deck - 6) * 8,
      y = -43 - deck * 7
    r(x, y, right - x, 8, ivory)
    r(x, y + 5, right - x, 2, shadow)
    for (let i = x + 3; i < right - 4; i += 6) r(i, y + 2, 4, 3, (i + deck) % 5 === 0 ? '#ffbf51' : glass)
  }
  r(-137, -98, 252, 6, ivory)
  r(-134, -97, 241, 2, glass)
  poly(ivory, 78, -98, 135, -98, 127, -85, 78, -85)
  r(82, -96, 50, 5, navy)
  for (let x = 86; x < 130; x += 7) r(x, -96, 2, 5, '#7eb7c9')
  for (const x of [-116, -27, 46, 72]) {
    r(x - 2, -105, 5, 9, shadow)
    dot(x, -105, 5, ivory)
    dot(x + 2, -106, 2, '#ffffff')
  }
  // Raked red funnel and the black, winged cap.
  poly('#d83230', -84, -98, -95, -129, -61, -129, -51, -98)
  poly('#ff6740', -67, -126, -61, -126, -52, -98, -59, -98)
  for (const y of [-120, -114, -108]) r(-87 + (y + 120) / 3, y, 27, 2, '#8e293a')
  poly(navy, -101, -135, -61, -135, -57, -126, -95, -126)
  r(-108, -132, 50, 3, navy)
  r(-103, -128, 12, 5, navy)
  line(88, -98, 84, -136, navy, 2)
  line(85, -130, 113, -98, navy)
  r(75, -123, 21, 2, ivory)
  r(79, -116, 13, 2, ivory)
  dot(85, -136, 2, '#ffcf53')
  // Rows of orange lifeboats mounted below the balcony decks.
  r(-151, -56, 275, 13, glass)
  for (let x = -147; x < 113; x += 22) {
    r(x, -54, 18, 7, ivory)
    r(x - 1, -50, 20, 4, '#ff762b')
    r(x + 1, -46, 16, 2, '#be3f25')
    r(x + 3, -53, 12, 2, '#ffc156')
  }
  // Dark ocean-liner hull with a raised, flared bow, not a flat cruise ship.
  poly(navy, -193, -39, 104, -39, 198, -51, 191, -33, 167, -5, 163, 0, -163, 0, -188, -17)
  poly('#303353', -192, -37, 106, -37, 195, -48, 186, -35, 115, -31, -190, -31)
  line(105, -40, 197, -52, ivory, 2)
  r(-193, -41, 298, 2, ivory)
  poly('#d43837', -182, -12, 174, -12, 164, 0, -165, 0)
  r(-174, -10, 345, 2, '#ff7850')
  for (let x = -176; x < 54; x += 7) {
    r(x, -32, 3, 2, '#ffe798')
    r(x + 3, -23, 2, 2, '#90a9cc')
  }
  dot(182, -38, 3, navy)
  dot(182, -38, 1, shadow)
  r(-182, -63, 2, 23, navy)
  r(-193, -62, 11, 7, '#db3d46')
  r(-189, -62, 2, 7, white)
}

// The ship is moored in the last stretch, centred when the camera stops.
export function estuary(w: number, h: number, base: number, lastCam: number) {
  const horizon = base - 55,
    width = w + Math.ceil(lastCam * 0.42)
  const sky = layer(width, h, () => {
    const rand = rng(14)
    r(0, 0, width, h, gradient(0, horizon, '#7057b1', '#f28a85', '#ffe490'))
    wisps(width, horizon, 14, 'peach', 158)
    for (let x = 49; x < width; x += 276)
      cloud(x, horizon - 131 - rand(26), rand(2) ? 'bank' : 'puff', 'dusk')
    dot(158, horizon - 117, 36, '#ffdf9a55')
    dot(158, horizon - 117, 24, '#fff2bb')
    for (let x = 0; x < width; x += 9) {
      const y = 4 + rand(13)
      r(x, horizon - y, 12, y, '#a87588')
      r(x + 2, horizon - y + 3, 4, 2, '#ffd191')
    }
    at(Math.round(w * 0.44 + 56), horizon, bridge)
    for (let x = width - w - 120; x < width; x += 168) {
      crane(x, horizon, rand(2) ? 1 : -1)
      r(x - 51, horizon - 19, 109, 19, '#694569')
      for (let j = 0; j < 5; j++) {
        const a = x - 51 + j * 22
        poly('#634161', a, horizon - 19, a + 22, horizon - 30, a + 22, horizon - 19)
        r(a + 3, horizon - 16, 13, 4, '#e99466')
      }
    }
    r(0, horizon, width, h - horizon, gradient(horizon, h - horizon, '#e7887d', '#546fa0', '#243f76'))
    for (let i = 0; i < width * 2; i++)
      r(
        rand(width),
        horizon + rand(h - horizon),
        rand(24),
        1 + rand(2),
        ['#ffd19d88', '#53538b8a', '#eef4ff55'][rand(3)],
      )
  })
  const ship = layer(406, 146, () => at(201, 145, queenMary))
  return (cam: number, t: number) => {
    sky(-cam * 0.42, 0)
    const x = w / 2 + (lastCam - cam) * 0.66,
      y = horizon + 7 + Math.sin(t * 1.6)
    if (x < w + 205) {
      oval(x, y + 1, 171, 4, '#443451')
      for (let i = 0; i < 55; i++) {
        const d = (i * 17) % 30
        r(
          x - 158 + ((i * 97) % 302) + Math.sin(t * 3 + i) * 3,
          y + d + 3,
          10 + (i % 9),
          2,
          i % 5 ? '#38274792' : '#fcaa64',
        )
      }
      ship(x - 201, y - 145)
      // The webfont can still be loading when the static layer is painted.
      text('QUEEN MARY 2', x + 114, y - 26, 16, white)
      for (let i = 0; i < 6; i++) {
        const age = (i + t * 1.8) % 6
        oval(x - 83 - age * 9, y - 137 - age * 5, 4 + Math.floor(age * 1.5), 3 + Math.floor(age), '#e3dbef36')
      }
    }
    for (let i = 0; i < 42; i++)
      r(
        ((i * 179 + t * 9) % (w + 30)) - 25,
        horizon + 22 + ((i * 37) % (h - horizon - 25)),
        3 + (i % 12),
        1,
        white,
      )
    for (let i = 0; i < 4; i++) {
      const a = w - ((i * 27 + cam * 0.18 + t * 14) % (w + 40)),
        b = horizon - 146 + Math.sin(i + t) * 8
      for (const s of [-1, 1]) line(a, b, a + s * 5, b + Math.sin(i + t * 4) * 3 - 2, ink, 2)
    }
  }
}

export function dock(w: number, h: number, finish: number) {
  r(0, 0, w, h, ink)
  r(2, 2, w - 4, h, '#534f64')
  r(2, 2, w - 4, 9, '#9295a3')
  r(2, 2, w - 4, 3, '#fff2cc')
  for (let x = 4; x < w - 16; x += 16) {
    poly('#ffbe3d', x, 12, x + 8, 12, x + 2, 19, x - 6, 19)
    r(x + 2, 24, 7, 3, '#766777')
  }
  for (let x = 14; x < w - 20; x += 150) {
    if (Math.abs(x - finish) < 65) continue
    r(x, -11, 11, 11, ink)
    r(x - 2, -12, 15, 4, ink)
    r(x, -11, 11, 2, '#ffad40')
    oval(x + 32, 36, 13, 17, ink)
    oval(x + 32, 36, 6, 9, '#37314b')
    r(x + 24, 22, 10, 2, '#736b88')
  }
  r(finish - 62, 24, 124, 27, ink)
  r(finish - 60, 26, 120, 23, '#34628c')
}
