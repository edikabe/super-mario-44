import { at, rect, rng } from './pixels.ts'

// Half profiles: height of the top edge of each column, from the left to the
// centre. The 48×23 and 80×23 silhouettes come from the supplied Paris clip.
// Smaller tiers are redrawn on their own grid so they keep a one-pixel rim.
const large = {
  top: [8, 7, 6, 5, 5, 4, 4, 4, 4, 4, 4, 5, 5, 6, 4, 3, 2, 1, 0, 0, 0, 0, 0, 0],
  height: 23,
  shadow: 6,
  shoulder: 8,
  corner: 4,
}
const small = { top: [5, 4, 3, 2, 2, 2, 3, 2, 1, 0, 0, 0], height: 12, shadow: 3, shoulder: 4, corner: 2 }
const tiny = { top: [3, 2, 2, 2, 1, 0, 0], height: 7, shadow: 2, shoulder: 2, corner: 1 }
const shapes = { puff: large, bank: large, tuft: small, wisp: small, speck: tiny, trail: tiny }
const colors = {
  day: ['#253554', '#fffefd', '#cce2f8'],
  dusk: ['#663f69', '#ffe9cf', '#f3ac9d'],
  haze: ['#76b6d2', '#fffef0', '#d3edfb'],
  peach: ['#bf7890', '#ffddbf', '#f6ac99'],
}
export function cloud(
  x: number,
  base: number,
  shape: keyof typeof shapes,
  tone: keyof typeof colors = 'day',
  scale = 1,
) {
  const { top, height, shadow, shoulder, corner } = shapes[shape]
  const [edge, light, shade] = colors[tone]
  const mirror = top.slice().reverse()
  // Join two crowns at the low point of their shared side lobe.
  const wide = shape === 'bank' || shape === 'wisp' || shape === 'trail'
  const middle = wide ? [...mirror.slice(0, -shoulder), ...top.slice(shoulder)] : []
  const profile = [...top, ...middle, ...mirror]
  at(
    x,
    base - height * scale,
    () => {
      for (let i = 0; i < profile.length; i++) {
        const a = i - profile.length / 2,
          inset = Math.min(i, profile.length - 1 - i)
        const y = profile[i],
          bottom = height - Math.max(0, corner - inset)
        rect(a, y, 1, bottom - y, edge)
        if (!inset) continue
        const innerTop = Math.max(y + 1, profile[i - 1], profile[i + 1])
        rect(a, innerTop, 1, height - shadow - innerTop, light)
        rect(a, height - shadow, 1, bottom - 1 - height + shadow, shade)
      }
    },
    scale,
  )
}

// Stagger little banks in two bands instead of painting fine horizontal lines.
export function wisps(
  width: number,
  horizon: number,
  seed: number,
  tone: 'haze' | 'peach' = 'haze',
  sunX?: number,
) {
  const rand = rng(seed)
  for (let x = 28; x < width; x += 105 + rand(48)) {
    cloud(x, horizon - 28 - rand(30), rand(2) ? 'speck' : 'wisp', tone)
    const y = horizon - 72 - rand(13),
      shape = rand(2) ? 'trail' : 'tuft'
    if (sunX === undefined || Math.abs(x + 54 - sunX) > 48) cloud(x + 54, y, shape, tone)
  }
}
