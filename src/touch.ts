// Pointer capture keeps a held jump active even if the thumb drifts. Directions
// share a sliding area so a change of direction needs no second press.
export function bindTouch(root: HTMLElement, press: (key: string) => void) {
  const buttons = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-key]'))
  const held = new Map<number, string>()
  const down = (key: string) => [...held.values()].includes(key)
  function highlight() {
    for (const button of buttons) button.classList.toggle('down', down(button.dataset.key!))
  }
  function release(e: PointerEvent) {
    if (held.delete(e.pointerId)) highlight()
  }
  for (const button of buttons) {
    const key = button.dataset.key!
    button.onpointerdown = (e) => {
      e.preventDefault()
      button.setPointerCapture(e.pointerId)
      const first = !down(key)
      held.set(e.pointerId, key)
      highlight()
      if (first) press(key)
    }
    if (key === 'left' || key === 'right') {
      button.onpointermove = (e) => {
        if (!held.has(e.pointerId)) return
        const target = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>('[data-key]')
        const next = target?.dataset.key
        if ((next === 'left' || next === 'right') && next !== held.get(e.pointerId)) {
          held.set(e.pointerId, next)
          highlight()
        }
      }
    }
    button.onlostpointercapture = button.onpointercancel = button.onpointerup = release
  }
  // WebKit can start the text loupe on a held finger despite pointer capture.
  // Only game controls use pointer events exclusively: menus need native clicks.
  root.addEventListener(
    'touchstart',
    (event) => {
      if (event.cancelable) event.preventDefault()
    },
    { passive: false },
  )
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
