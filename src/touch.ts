// On iOS the thumb must tap a real label. A synthetic click from pointerdown
// does not give the switch the same native activation.
function makeSwitch() {
  const toggle = document.createElement('input')
  toggle.type = 'checkbox'
  toggle.setAttribute('switch', '')
  toggle.id = 'touch-feedback'
  toggle.tabIndex = -1
  toggle.setAttribute('aria-hidden', 'true')
  toggle.style.cssText = 'position:fixed;left:-100px;top:0;pointer-events:none'
  document.body.append(toggle)
  return toggle
}

// Pointer capture keeps a held jump active even if the thumb drifts. Directions
// share a sliding area so a change of direction needs no second press.
export function bindTouch(root: HTMLElement, press: (key: string) => void) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-key]'))
  const toggle = typeof navigator.vibrate === 'function' ? undefined : makeSwitch()
  const held = new Map<number, string>()
  const down = (key: string) => [...held.values()].includes(key)
  function highlight() {
    for (const button of buttons) button.classList.toggle('down', down(button.dataset.key!))
  }
  function activate(e: PointerEvent, key: string) {
    const first = !down(key)
    held.set(e.pointerId, key)
    highlight()
    if (!first) return
    press(key)
    // One short pulse per new key, never on a hold or on release.
    if (e.pointerType === 'touch') navigator.vibrate?.(35)
  }
  function release(e: PointerEvent) {
    if (held.delete(e.pointerId)) highlight()
  }
  for (const group of root.querySelectorAll<HTMLElement>('.dpad, .face-keys')) {
    const [first, second] = group.querySelectorAll<HTMLButtonElement>('[data-key]')
    const rocker = group.classList.contains('dpad')
    function nearest(e: PointerEvent) {
      if (rocker) {
        const box = group.getBoundingClientRect()
        const dx = e.clientX - (box.left + box.width / 2)
        // A little slack at the seam prevents jitter while holding a direction.
        const current = held.get(e.pointerId)
        if (current && Math.abs(dx) < box.width * 0.06) return current
        return dx < 0 ? 'left' : 'right'
      }
      function distance(button: HTMLElement) {
        const box = button.getBoundingClientRect()
        return Math.hypot(e.clientX - box.left - box.width / 2, e.clientY - box.top - box.height / 2)
      }
      return (distance(first) < distance(second) ? first : second).dataset.key!
    }
    const surface = toggle ? document.createElement('label') : group
    if (surface instanceof HTMLLabelElement && toggle) {
      surface.htmlFor = toggle.id
      surface.className = 'tap-surface'
      surface.setAttribute('aria-hidden', 'true')
      group.append(surface)
    }
    group.onpointerdown = (e) => {
      if (root.inert) return
      if (!toggle) e.preventDefault()
      surface.setPointerCapture(e.pointerId)
      activate(e, nearest(e))
    }
    if (rocker) {
      group.onpointermove = (e) => {
        if (!held.has(e.pointerId)) return
        const next = nearest(e)
        if (next !== held.get(e.pointerId)) activate(e, next)
      }
    }
    group.onlostpointercapture = group.onpointercancel = group.onpointerup = release
  }
  // Cancelling touchstart suppresses the native click needed by Safari.
  if (!toggle) {
    root.addEventListener(
      'touchstart',
      (event) => {
        if (event.cancelable) event.preventDefault()
      },
      { passive: false },
    )
  }
  return {
    down,
    reset() {
      held.clear()
      highlight()
    },
  }
}

// Safari may zoom despite touch-action and the viewport meta tag. Keep the
// console inside the visible part of the page without resetting the run or
// rebuilding the game's canvas on each pinch/scroll event.
export function fitTouchViewport() {
  const view = window.visualViewport
  const page = document.documentElement
  function align() {
    if (!view || !view.width || !view.height) return
    const zoomed = view.scale > 1.001
    page.classList.toggle('zoomed', zoomed)
    if (!zoomed) return
    page.style.setProperty('--unzoom', String(1 / view.scale))
    page.style.setProperty('--view-x', `${view.offsetLeft}px`)
    page.style.setProperty('--view-y', `${view.offsetTop}px`)
    page.style.setProperty('--view-center-x', `${view.offsetLeft + view.width / 2}px`)
    page.style.setProperty('--view-center-y', `${view.offsetTop + view.height / 2}px`)
  }
  view?.addEventListener('resize', align)
  view?.addEventListener('scroll', align)
  window.addEventListener('pageshow', align)
  align()

  // WebKit gesture events are separate from the individual thumb pointers.
  // Leave Safari's zoom-out gesture available if the page is already enlarged.
  function preventPinch(event: Event) {
    if (event.cancelable && !page.classList.contains('zoomed')) event.preventDefault()
  }
  const game = document.querySelector('main')!
  for (const type of ['selectstart', 'contextmenu', 'dragstart']) {
    game.addEventListener(type, (event) => event.preventDefault(), true)
  }
  game.addEventListener('gesturestart', preventPinch, { passive: false })
  game.addEventListener('gesturechange', preventPinch, { passive: false })
}
