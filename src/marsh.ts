import { cloud } from './clouds.ts'
import { gwennHaDu } from './finale.ts'
import { rect as r, oval, dot, poly, line, at, layer, white, ink, rng, gradient } from './pixels.ts'
import { channelY, saltDelay, type Platform } from './game.ts'

// Guérande lies beyond the salt pans. Keep its silhouette on the horizon
// while the narrow clay banks (ponts) pass more quickly in front of it.
function ramparts() {
  r(-98, -23, 196, 24, '#bc8574')
  r(-98, -22, 196, 2, '#fff1c1')
  for (let x = -98; x < 97; x += 6) r(x, -25, 4, 3, '#ffe2ac')
  oval(0, -6, 9, 10, '#594d70')
  for (const x of [-85, -19, 19, 85]) {
    const y = Math.abs(x) > 40 ? -30 : -39
    r(x - 10, y, 21, -y, '#986378')
    r(x - 9, y, 15, -y, '#ecad80')
    r(x - 8, y, 6, -y, '#ffe2a1')
    poly('#434275', x - 14, y, x, y - 25, x + 14, y)
    poly('#716699', x - 12, y - 1, x, y - 23, x - 2, y - 1)
    r(x - 11, y, 23, 2, '#fff4c2')
    r(x - 2, y + 6, 3, 7, '#604263')
  }
}
function saltHeap(x: number, y: number, size: number) {
  oval(x, y + 2, size + 4, 2, '#326584')
  poly('#aac4dc', x - size, y, x - 1, y - size * 0.76, x + size, y)
  poly('#fffde5', x - size, y, x - 1, y - size * 0.76, x + size * 0.34, y)
  r(x - size, y - 1, size * 2, 2, '#e1faff')
  r(x - 3, y - Math.floor(size * 0.76), 5, 2, white)
}
function paludier(x: number, y: number, t: number) {
  const dark = '#524462',
    reach = Math.sin(t * 1.6) * 6
  at(x, y, () => {
    // Straw hat, rolled-up trousers, and the long wooden las used to draw salt.
    line(-5, -1, -1, -12, dark, 3)
    line(6, -1, 1, -12, dark, 3)
    r(-3, -15, 8, 7, '#34587b')
    r(-3, -22, 9, 9, white)
    r(-3, -18, 9, 2, '#4981a3')
    r(0, -27, 6, 6, '#ad633d')
    r(-2, -30, 8, 5, '#ffb742')
    r(-6, -27, 17, 2, '#d78436')
    line(-10, -24, 36 + reach, 9, '#694054', 2)
    line(3, -20, 11, -10, '#b66d40', 3)
    r(26 + reach, 9, 22, 2, '#68445c')
    r(22 + reach, 11, 30, 1, white)
    r(30 + reach, 13, 16, 1, '#c7ffff')
  })
}
function reeds(x: number, y: number) {
  for (let i = -3; i <= 3; i++) {
    const tip = y - 9 - ((i * i + 3 * i + 11) % 9)
    line(x + i, y, x + i * 3, tip, '#417559', 2)
    if (i % 2 === 0) r(x + i * 3, tip - 3, 2, 5, '#ab6235')
  }
}

// The player stands on grassy earthen banks, not stone quays. Leave water
// visible underneath the overhang, at the same height as the foreground canal.
export function marshBank(p: Platform) {
  const rand = rng(p.x + 78),
    w = p.w
  r(0, 0, w, 18, ink)
  r(2, 2, w - 4, 14, '#905140')
  r(2, 3, w - 4, 8, '#cf8946')
  r(2, 2, w - 4, 5, '#76ad48')
  r(2, 2, w - 4, 2, '#e5e977')
  for (let x = 6; x < w - 10; x += 6) {
    r(x, 6, 4, rand(4) + 1, '#568743')
    r(x, 12 + rand(3), rand(5) + 1, 2, '#efa960')
    if (rand(4) === 0) r(x, -rand(4), 2, 5, '#b6d84e')
    r(x, 18 + rand(5), rand(8) + 2, 2, '#285577aa')
  }
  reeds(20, 0)
  reeds(w - 18, 0)
}
export function marsh(w: number, h: number, base: number) {
  const width = w + 1024,
    horizon = base - 112,
    waterline = base + channelY - horizon
  const sky = layer(w, h, () => {
    r(0, 0, w, horizon, gradient(0, horizon, '#349ddf', '#b0eaff', '#ffebbb'))
    dot(w * 0.24, horizon - 57, 31, '#ffefab70')
    dot(w * 0.24, horizon - 57, 23, white)
    const rand = rng(44)
    cloud(w * 0.68, Math.max(72, horizon - 109), 'bank')
    for (let x = 34; x < w; x += 105 + rand(43)) {
      if (Math.abs(x - w * 0.24) < 46) continue
      cloud(x, horizon - 32 - rand(22), rand(2) ? 'trail' : 'wisp', 'haze')
      if (Math.abs(x - w * 0.68) > 65) cloud(x + 17, horizon - 78 - rand(8), 'tuft', 'haze')
    }
    for (let x = 0; x < w + 15; x += 24) oval(x, horizon, 33, 8 + rand(10), '#70958a')
  })
  const town = layer(204, 66, () => at(102, 66, ramparts))
  const pans = layer(width, h - horizon + 9, () => {
    const rand = rng(484)
    for (let x = 0; x < width + 16; x += 12) oval(x, 9, 14, rand(7) + 2, '#92ae56')
    at(0, 9, () => {
      r(0, 0, width, h - horizon, gradient(0, h - horizon, '#a8eced', '#53c8d6', '#188cbf', '#205290'))
      // Successively wider basins and diagonal levees give depth to the flat horizon.
      const rows = [0, 7, 18, 35, 57, 86, 127]
      for (let j = 1; j < rows.length; j++) {
        const y = rows[j - 1],
          bottom = rows[j],
          span = 46 + j * 38,
          shift = (bottom - y) * (j % 2 ? 2 : -2)
        for (let x = -span; x < width + span; x += span) {
          const a = x + ((j * 31) % span),
            b = a + shift
          poly(
            ['#ddffef38', '#85ddf04a', '#61f8cf52', '#426cc22c'][rand(4)],
            a,
            y,
            a + span,
            y,
            b + span,
            bottom,
            b,
            bottom,
          )
          line(a, y + 2, b, bottom + 2, '#366d77', j > 3 ? 4 : 2)
          line(a, y, b, bottom, '#ad7953', j > 3 ? 4 : 2)
          line(a, y, b, bottom, '#ffe19a', j > 3 ? 2 : 1)
        }
        r(0, y, width, j > 3 ? 5 : 3, '#4e7771')
        r(0, y, width, j > 3 ? 3 : 2, '#a37842')
        r(0, y, width, 1, '#e0db79')
        if (j >= 3)
          for (let x = 50 + j * 80; x < width; x += 310 + rand(150)) {
            saltHeap(x, y, 3 + j * 2)
            saltHeap(x + 12 + j * 3, y, 2 + j)
          }
      }
      for (let i = 0; i < width * 1.1; i++) {
        const x = rand(width),
          y = rand(h - horizon)
        r(x, y, rand(19) + 2, 1, rand(3) ? '#edfffc54' : '#176fb854')
      }
      for (let x = 104; x < width; x += 334) {
        reeds(x, 87)
        reeds(x + 13, 88)
      }
      // Lower rim of the last pan and the open tidal channel below the jumps.
      r(0, waterline - 5, width, 5, '#79614a')
      r(0, waterline - 6, width, 2, '#a3ba57')
      r(0, waterline, width, 2, '#95eeeb')
    })
  })
  return (cam: number, t: number) => {
    sky(0, 0)
    const gate = w * 0.68 - cam * 0.08
    town(gate - 102, horizon - 66)
    gwennHaDu(gate + 85, horizon - 52, t)
    pans(-cam * 0.38, horizon - 9)
    for (let x = 198 - cam * 0.38; x < w + 24; x += 571) if (x > -54) paludier(x, horizon + 58, t)
    for (let i = 0; i < 86; i++) {
      const y = (i * 47) % (h - horizon - 4),
        wave = Math.sin(t * 2.7 + i)
      const x = ((i * 167 + wave * 5 - cam * 0.38 + width) % (w + 32)) - 22
      if (wave > 0) r(x, horizon + 4 + y, 2 + wave * 14, 1, '#fffce7')
    }
  }
}

// A salt stack has a walkable crown, sloping sides and a fixed waterline.
// The crown gives way at the same instant the player loses support.
export function saltMound(p: Platform, clock: number) {
  const age = p.crackedAt === undefined ? 0 : clock - p.crackedAt
  const fall = Math.max(0, age - saltDelay)
  if (fall > 0.72) return
  const water = channelY - p.y
  const progress = Math.min(1, fall / 0.34)
  const drop = Math.round(water * progress * progress)
  const height = water - drop
  const mid = Math.floor(p.w / 2)
  const radius = mid + Math.round(Math.min(32, water * 0.52) + 8 * progress)
  const rand = rng(p.x)
  if (height > 0) {
    // Draw horizontal runs of crystals. The sunny face is cream, the lee side
    // is blue, and the widening central crack splits them as the pile settles.
    const crack = Math.min(1, age / saltDelay)
    const wobble = Math.round(crack * Math.sin(age * 56) * 2)
    // A small rounded peak rises just behind the landing area.
    const crest = Math.min(7, Math.floor(height / 6))
    const summit = mid + wobble - 4
    poly('#c6e7fb', summit - 19, drop + 2, summit, drop - crest, summit + 22, drop + 2)
    poly('#fffdf0', summit - 20, drop + 2, summit, drop - crest, summit + 9, drop + 2)
    for (let y = 0; y < height; y += 2) {
      const slope = y / height
      const half = Math.round(mid - 14 + Math.min(11, y * 1.5) + (radius - mid + 3) * slope)
      const center = mid + Math.round(wobble * (1 - slope))
      const left = center - half + rand(3),
        right = center + half - rand(3)
      const ridge = center + Math.floor(half * (0.45 - slope * 0.65)) + rand(5)
      const row = drop + y
      r(left - 2, row, right - left + 4, 2, '#394c77')
      r(left, row, right - left, 2, '#91add8')
      r(left, row, ridge - left + 8, 2, '#c6e7fb')
      r(left, row, ridge - left, 2, y < 5 ? '#fff7ce' : '#fffdf0')
      if (y > 5) {
        r(left + rand(8), row, rand(6) + 3, 2, '#d7eaff')
        r(right - 6 - rand(6), row, 5, 2, '#728fc1')
        r(center - rand(half - 4), row, 3, 1, '#bbd7e9')
      }
      if (slope < crack) {
        const split = center + Math.round(Math.sin(y * 0.32) * 4)
        const gap = Math.round(1 + crack + progress * 12 * (1 - slope))
        r(split - gap, row, gap * 2, 2, '#6d87b9')
        r(split, row, gap, 2, ink)
      }
    }
    if (height > 6) {
      for (let x = 12; x < p.w - 10; x += 7) {
        const size = rand(4) + 2
        r(
          x + wobble,
          drop - size + 2 - Math.max(0, crest - Math.round(Math.abs(x - mid) * 0.4)),
          size,
          size,
          '#fffdf0',
        )
      }
      if (age > 0)
        for (const side of [-1, 1]) {
          const x = mid + side * 15 + wobble
          line(x, drop, x - side * 4, drop + 5, ink, 2)
          line(
            x - side * 4,
            drop + 5,
            x + side * 2,
            drop + Math.min(height - 1, Math.round(6 + crack * 14)),
            ink,
            2,
          )
        }
    }
    oval(mid, water, radius, 3, '#467ca2')
    oval(mid, water - 1, radius - 2, 2, '#d7f0ff')
    for (let i = 0; i < 8; i++)
      r(mid - radius + rand(radius * 2 - 12), water + 4 + rand(5), rand(10) + 3, 1, '#b3edff')
  }
  if (age === 0) return
  // Loose chunks roll down the flanks, then hit the channel in a spray.
  for (let i = 0; i < 20; i++) {
    const side = i % 2 ? 1 : -1
    const slide = (age - (i % 10) * 0.064) / 0.38
    if (slide < 0 || slide > 1.5) continue
    const x = mid + side * (mid + 3 + (radius - mid + 6) * slide)
    if (slide < 1) {
      const y = water * slide * slide
      dot(x, y, 3, '#829ccb')
      dot(x - 1, y - 1, 2, white)
    } else {
      const splash = (slide - 1) * 2
      r(x, water - 12 * Math.sin(splash * Math.PI), 2, 3, '#bcffff')
      r(x - 5, water + 2, 11, 1, white)
    }
  }
  if (progress === 1) {
    const fade = (fall - 0.34) / 0.38
    for (let j = 0; j < 20; j++) {
      const x = mid + (rand(2 * radius) - radius) * (0.65 + fade * 0.45)
      r(x, water - (6 + rand(24)) * Math.sin(fade * Math.PI), 2, 3, '#c7ffff')
      r(x - 5, water + rand(7), rand(14) + 3, 1, white)
    }
  }
}
