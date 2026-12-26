import { at, dot, gradient, ink, layer, line, poly, rect as r, rng, round, text, white } from './pixels.ts'
import { cloud } from './clouds.ts'
import { kop } from './kop.ts'
import type { Run } from './game.ts'

// The green canopy dips at the corners, with the floodlights under its front lip.
function roof(x: number) {
  return -219 - round(14 * Math.cos(((x - 210) * Math.PI) / 440) + 4 * Math.sin(x / 75))
}
function canopy(width: number) {
  for (let x = 0; x < width; x += 2) {
    const y = roof(x)
    r(x, y, 2, -159 - y, ink)
    r(x, y, 2, 2, '#fff3b6')
    r(x, y + 2, 2, 10, x % 6 ? '#90c58e' : '#78ad85')
    r(x, y + 12, 2, 3, '#41786b')
    r(x, y + 16, 2, 1, '#97a8a0')
    r(x, y + 23, 2, 1, '#708495')
    r(x, y + 25, 2, 11, '#293751')
  }
  for (let x = 0; x < width; x += 14) {
    line(x, roof(x) + 22, x + 7, roof(x + 7) + 16, '#727f94')
    line(x + 7, roof(x + 7) + 16, x + 14, roof(x + 14) + 22, '#727f94')
    if (x % 56 === 0) line(x, roof(x) + 24, x + 9, roof(x) + 39, '#53607a', 3)
  }
  for (let x = 20; x < width; x += 112) {
    for (let i = 0; i < 5; i++) {
      const a = x + i * 8,
        y = roof(a) + 20
      r(a - 1, y - 4, 9, 8, '#37405c')
      r(a, y - 3, 7, 5, white)
      dot(a + 3, y, 9, '#fffa9526')
    }
    dot(x + 19, roof(x + 19) + 21, 26, '#fffbd019')
  }
}
function terraces(width: number, center: number) {
  const rand = rng(194)
  const shirts = ['#ffd93e', '#f3be38', '#f9e553', '#09845c', '#139279', '#314872', '#f3edd1', '#333452']
  const skin = ['#e59b62', '#945440', '#f4be82', '#b87651']
  // Rows above the concourse recede into the shadow of the roof.
  for (let row = 0; row < 17; row++) {
    const upper = row < 10,
      y = upper ? -191 + row * 6 : -110 + (row - 10) * 10
    const step = upper ? 6 : 9
    for (let x = rand(step); x < width; x += step) {
      if (upper && y < roof(x) + 41) continue
      const top = y + rand(2)
      const color = shirts[rand(shirts.length)]
      r(x, top, step - 1, step, '#1a3951')
      r(x, top, step - 1, step - 2, color)
      if (!rand(8)) continue
      r(x + 2, top - step + 3, step - 4, step - 3, skin[rand(4)])
      r(x + 1, top - step + 2, step - 3, 2, rand(6) ? ink : '#fabd32')
    }
  }
  // Stairways line up on either side of the Loire block.
  for (let x = center + 112; x < width + 120; x += 224) aisle(x)
  for (let x = center - 112; x > -120; x -= 224) aisle(x)
  function aisle(x: number) {
    for (const offset of [0, 112]) {
      for (let y = -128; y > roof(x + offset) + 36; y -= 3) r(x + offset - 4, y, 8, 2, '#b1ac98')
    }
    r(x - 8, -116, 16, 71, '#536679')
    for (let y = -111; y < -45; y += 5) r(x - 7, y, 14, 2, '#e4ce9d')
    r(x - 14, -116, 28, 21, ink)
    r(x - 11, -114, 22, 18, '#0e1b34')
    r(x - 14, -96, 28, 2, '#ffdf8a')
    for (const s of [-1, 1]) {
      r(x + 8 * s, -92, 2, 46, '#b4bebe')
      r(x + 13 * s, -114, 2, 19, '#bcc2bf')
    }
  }
  for (let x = 0; x < width; x += 2) r(x, roof(x) + 35, 2, -roof(x) - 167, '#12275387')
  r(0, -115, width, 70, '#182c4d69')
  r(0, -133, width, 17, ink)
  r(0, -132, width, 12, '#607486')
  r(0, -131, width, 2, '#c7c4a4')
  for (let x = center - 224 * Math.ceil(center / 224); x < width + 112; x += 224) {
    const section = (x - center) / 224
    r(x - 82, -132, 164, 14, '#13634f')
    r(x - 82, -132, 164, 1, '#ffda56')
    text(
      section === 0 ? 'TRIBUNE LOIRE' : section % 2 ? 'ALLEZ LES CANARIS' : 'ICI C’EST NANTES',
      x,
      -125,
      14,
      '#ffe271',
    )
  }
}

export function stadium(run: Run, w: number, h: number, base: number, maxCam: number) {
  const parallax = 0.72,
    width = w + round(maxCam * parallax)
  // At the end of the pan, the one singing section is just behind the goal.
  const center = run.goalX - 56 - maxCam + round(maxCam * parallax)
  const scene = layer(width, h, () => {
    r(0, 0, width, h, gradient(0, base * 0.52, '#5168c1', '#ff907b', '#ffe094'))
    for (let x = 72; x < width; x += 172) {
      const y = roof(x) - 4
      if (base + y > 57) cloud(x, base + y, 'wisp', 'peach')
    }
    at(0, base, () => {
      r(0, -196, width, 196, '#124757')
      canopy(width)
      terraces(width, center)
      // Leave a clear band behind the players so their kits read against the crowd.
      r(0, -46, width, 40, '#123555')
      r(0, -45, width, 3, '#4e8192')
      r(0, -42, width, 2, '#172643')
      r(0, -37, width, 23, '#146568')
      for (let i = 0; i < width; i += 86) {
        for (let j = 0; j < 3; j++)
          poly('#187672', i + j * 10, -15, i + j * 10 + 13, -36, i + j * 10 + 18, -36, i + j * 10 + 5, -15)
        r(i + 60, -38, 2, 26, '#12485a')
      }
      r(0, -11, width, 11, '#329545')
      r(0, -11, width, 2, '#cff27b')
      r(0, 0, width, 80, '#64b53f')
    })
  })
  return (cam: number) => {
    const scroll = round(cam * parallax)
    scene(-scroll, 0)
    const x = center - scroll
    if (x > -130 && x < w + 130) at(x, base, () => kop(run.clock, run.goalTime !== null))
  }
}
