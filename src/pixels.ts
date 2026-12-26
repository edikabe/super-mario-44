export const canvas = document.querySelector('canvas')!
let ctx = canvas.getContext('2d', { alpha: false })!
export const ink = '#182444',
  white = '#fff9dc'
export const round = Math.round
// Local SVG sprites use the same pixel grid on the canvas and in the HUD.
export function picture(url: string) {
  const image = new Image()
  image.src = url
  return (x: number, y: number, w: number, h: number) => {
    if (image.naturalWidth) ctx.drawImage(image, round(x - w / 2), round(y - h / 2), w, h)
  }
}
// Apply an alternate ink palette to selected drawings only, including offscreen sprites.
let palette: ((color: string) => string) | undefined
export function withPalette(map: (color: string) => string, draw: () => void) {
  const previous = palette
  palette = map
  try {
    draw()
  } finally {
    palette = previous
  }
}
export function opacity(alpha: number, draw: () => void) {
  if (alpha <= 0) return
  ctx.save()
  ctx.globalAlpha *= Math.min(1, alpha)
  draw()
  ctx.restore()
}
export function rect(x: number, y: number, w: number, h: number, c: string | CanvasGradient) {
  ctx.fillStyle = palette && typeof c === 'string' ? palette(c) : c
  ctx.fillRect(round(x), round(y), round(w), round(h))
}
export function at(x: number, y: number, fn: () => void, scale = 1, sy = scale, angle = 0) {
  ctx.save()
  ctx.translate(round(x), round(y))
  ctx.scale(scale, sy)
  if (angle) ctx.rotate(angle)
  fn()
  ctx.restore()
}
export function layer(w: number, h: number, fn: () => void) {
  const old = ctx,
    bg = document.createElement('canvas')
  bg.width = w
  bg.height = h
  ctx = bg.getContext('2d')!
  fn()
  ctx = old
  return (x: number, y: number) => ctx.drawImage(bg, round(x), round(y))
}
export function oval(x: number, y: number, rx: number, ry: number, c: string) {
  for (let i = -ry; i <= ry; i++) {
    const d = round(rx * Math.sqrt(1 - (i * i) / (ry + 0.3) ** 2))
    rect(x - d, y + i, 2 * d + 1, 1, c)
  }
}
export function dot(x: number, y: number, r: number, c: string) {
  oval(x, y, r, r, c)
}
export function line(x: number, y: number, a: number, b: number, c: string, w = 1) {
  const n = Math.max(Math.abs(a - x), Math.abs(y - b), 1)
  for (let i = 0; i <= n; i++) rect(x + ((a - x) * i) / n, y + ((b - y) * i) / n, w, w, c)
}
// Integer scanlines keep distant roofs and cables as crisp as the sprites.
export function poly(c: string, ...p: number[]) {
  const rows = p.filter((_, i) => i % 2)
  for (let y = Math.min(...rows); y < Math.max(...rows); y++) {
    const hits = []
    for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
      const a = p[i + 1],
        b = p[j + 1]
      if (a <= y != b <= y) hits.push(round(p[i] + ((y - a) * (p[j] - p[i])) / (b - a)))
    }
    hits.sort((a, b) => a - b)
    for (let i = 0; i < hits.length; i += 2) rect(hits[i], y, hits[i + 1] - hits[i], 1, c)
  }
}
export function rng(seed: number) {
  return (n: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return Math.floor((seed * n) / 4294967296)
  }
}
export function gradient(y: number, h: number, ...colors: string[]) {
  let g = ctx.createLinearGradient(0, y, 0, y + h)
  colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c))
  return g
}
export function sprite(rows: string[], palette: Record<string, string>) {
  rows.forEach((r, y) =>
    [...r].forEach((p, x) => {
      if (palette[p]) rect(x, y, 1, 1, palette[p])
    }),
  )
}
export function text(s: string, x: number, y: number, size: number, c: string) {
  ctx.font = `${size}px "Jersey 10", monospace`
  ctx.fillStyle = c
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.fillText(s, round(x), round(y))
}

// Rasterize sprites at their native resolution before non-integer scaling.
const buffer = document.createElement('canvas')
buffer.width = buffer.height = 48
const spriteContext = buffer.getContext('2d')!
export function scaledSprite(
  x: number,
  y: number,
  scale: number,
  draw: () => void,
  water?: { level: number; tint: string },
) {
  const old = ctx
  ctx = spriteContext
  ctx.clearRect(0, 0, 48, 48)
  at(24, 36, draw)
  if (water && y > water.level) {
    ctx.save()
    ctx.globalCompositeOperation = 'source-atop'
    rect(0, 36 - (y - water.level) / scale, 48, 48, water.tint)
    ctx.restore()
  }
  ctx = old
  ctx.imageSmoothingEnabled = false
  ctx.drawImage(buffer, round(x) - 24 * scale, round(y) - 36 * scale, 48 * scale, 48 * scale)
}

// Clip just the top corners, leaving decorations above the platform and
// everything below the lip (e.g. wheels, hulls and pilings) untouched.
const shoulders = {
  sand: [13, 9, 7, 5, 4, 3, 3, 2, 2, 1, 1, 1],
  turf: [8, 5, 3, 2, 2, 1, 1],
  stone: [6, 4, 2, 1, 1],
  metal: [4, 2, 1, 1],
}
export function roundedTop(w: number, material: keyof typeof shoulders, draw: () => void) {
  const edge = shoulders[material]
  const { width, height } = ctx.canvas
  ctx.save()
  ctx.beginPath()
  ctx.rect(-width, -height, 3 * width, height)
  for (const [y, x] of edge.entries()) ctx.rect(x, y, w - 2 * x, 1)
  ctx.rect(-width, edge.length, 3 * width, height)
  ctx.clip()
  draw()
  // Rebuild a two-pixel outline following the new silhouette, not the old square.
  for (let y = 0; y < edge.length + 2; y++) {
    const x = edge[y] ?? 0
    const thickness = (edge[Math.max(0, y - 2)] ?? 0) + 2 - x
    const color = material === 'sand' ? '#693e45' : ink
    rect(x, y, thickness, 1, color)
    rect(w - x - thickness, y, thickness, 1, color)
    if (material === 'sand' && y >= 2) {
      rect(x + thickness, y, 3, 1, '#fff4b1')
      rect(w - x - thickness - 3, y, 3, 1, '#eeaf57')
    }
  }
  ctx.restore()
}
