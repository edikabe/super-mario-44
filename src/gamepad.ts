// Standard mapping is positional: the printed A and B swap on Nintendo pads.
const nintendo = /nintendo|joy.con|switch|057e/i
export interface Pad {
  readonly index: number
  readonly id: string
  readonly connected: boolean
  readonly axes: readonly number[]
  readonly buttons: readonly { readonly pressed: boolean }[]
}

export function readPad(pad: Pad) {
  const pressed = (i: number) => pad.buttons[i]?.pressed ?? false
  const x = pad.axes[0] ?? 0,
    y = pad.axes[1] ?? 0
  const swapped = nintendo.test(pad.id)
  const digital = pressed(14) || pressed(15)
  const axis = digital ? Number(pressed(15)) - Number(pressed(14)) : Math.abs(x) > 0.32 ? Math.sign(x) : 0
  return {
    axis,
    up: pressed(12) || y < -0.55,
    down: pressed(13) || y > 0.55,
    action: pressed(swapped ? 0 : 1) || pressed(2),
    jump: pressed(swapped ? 1 : 0),
    play: pressed(0) || pressed(1) || pressed(2) || pressed(3) || pressed(9),
    start: pressed(9),
    sound: pressed(8),
  }
}
export function labels(id: string) {
  if (/dualsense|dualshock|playstation|054c|sony/i.test(id))
    return { jump: '✕', action: '○ / □', actionIcon: '○', start: 'Options' }
  if (nintendo.test(id)) return { jump: 'A', action: 'B / Y', actionIcon: 'B', start: '+' }
  if (/xbox|xinput|045e/i.test(id)) return { jump: 'A', action: 'B / X', actionIcon: 'B', start: 'Menu' }
  return { jump: 'Bouton 1', action: 'Bouton 2 / 3', actionIcon: '2', start: 'Start' }
}

const neutral = {
  axis: 0,
  up: false,
  down: false,
  jump: false,
  action: false,
  play: false,
  start: false,
  sound: false,
}
export class Controller {
  private active?: Pad
  private last = neutral
  poll(list: readonly (Pad | null)[]) {
    const pads = list.filter((p): p is Pad => !!p?.connected)
    const current = pads.find((p) => p.index === this.active?.index && p.id === this.active.id)
    const lost = !!this.active && !current
    const busy = (p: Pad) => Object.values(readPad(p)).some(Boolean)
    const pad = current && busy(current) ? current : (pads.find(busy) ?? current ?? pads[0])
    const state = pad ? readPad(pad) : neutral
    const previous = this.last
    this.active = pad
    this.last = state
    return {
      id: pad?.id,
      lost,
      axis: state.axis,
      held: state.jump,
      play: state.play && !previous.play,
      action: state.action && !previous.action,
      jump: state.jump && !previous.jump,
      start: state.start && !previous.start,
      sound: state.sound && !previous.sound,
      up: state.up && !previous.up,
      down: state.down && !previous.down,
    }
  }
}

export function connectedPads(): readonly (Gamepad | null)[] {
  // Insecure contexts and embedded previews may deny the Gamepad API.
  try {
    return Array.from(navigator.getGamepads?.() ?? [])
  } catch {
    return []
  }
}
