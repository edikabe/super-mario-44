import './debug.css'
import { Count, courtyard } from './count.ts'
import { stages, total, passageDuration, type Run } from './game.ts'

/** Development only: direct links and a small level picker. */
export function stagePicker(launch: (index: number) => Run, resetInput: () => void, updateCount: () => void) {
  const url = new URL(location.href)
  const dialog = document.createElement('dialog')
  dialog.id = 'stage-picker'
  dialog.setAttribute('aria-label', 'Choisir un tableau')
  dialog.innerHTML = `<h2>Choisir un tableau</h2><p>DEBUG · 1 à 9 puis 0 pour le château · F2 pour revenir</p>`
  const trigger = document.createElement('button')
  trigger.textContent = 'F2'
  trigger.title = 'Debug : choisir un tableau (F2)'
  trigger.setAttribute('aria-label', trigger.title)
  document.querySelector('nav')!.prepend(trigger)
  document.querySelector('main')!.append(dialog)
  const buttons = stages.map(({ name }, i) => {
    const button = document.createElement('button')
    button.textContent = `${i + 1} · ${name}`
    button.onclick = () => load(i)
    dialog.append(button)
    return button
  })
  const close = document.createElement('button')
  close.textContent = 'Fermer'
  close.onclick = () => dialog.close()
  dialog.append(close)
  buttons.push(close)
  function load(index: number, ending: string | null = null) {
    dialog.close()
    if (!ending) url.searchParams.delete('fin')
    url.searchParams.set('debug', String(index + 1))
    history.replaceState(null, '', url)
    const run = launch(index)
    if (run.onPitch && ending === 'feu') {
      run.checkpoint = true
      run.clock = 5
      run.x = run.fireballs[0].x - 48
      for (const defender of run.enemies) if (defender.start < run.fireballs[0].x) defender.dead = true
    }
    if (run.onPitch && ending === 'but') {
      run.clock = 5
      run.checkpoint = true
      run.x = run.goalX - 135
      for (const defender of run.enemies) defender.dead = true
    }
    if (ending === 'sel' || (ending === 'lances' && run.stage.place === 'castle')) {
      const approaches: Partial<Record<typeof run.stage.place, number>> = {
        baule: 766,
        guerande: 1662,
        navibus: 1526,
      }
      const x = ending === 'lances' ? 567 : approaches[run.stage.place]
      if (x) {
        run.clock = 5
        run.x = x
        run.checkpoint = x >= run.stage.restart
        run.support = run.platforms.find((p) => p.x <= x && x < p.x + p.w)
        run.y = run.support?.y ?? 0
      }
    }
    if (run.stage.biclown && (ending === 'biclown' || ending === 'pouet' || ending === 'koopa')) {
      run.checkpoint = true
      run.clock = 4
      run.spawn()
      if (ending === 'pouet' || ending === 'koopa') {
        run.x = ending === 'koopa' ? 1220 : 2240
        run.support = run.platforms.find((p) => p.x <= run.x && p.x + p.w >= run.x)
        run.bikeDock = undefined
      }
    }
    if (run.passage?.kind === 'rewind' && (ending === 'atelier' || ending === 'horloge')) {
      // Let the usual projector cue restore controls and the HUD on the next tick.
      run.passage.age = passageDuration.rewind
      if (ending === 'horloge') {
        run.checkpoint = true
        run.x = run.stage.end - 28
        run.support = run.platforms.at(-1)
        for (const e of run.enemies) e.dead = true
      }
    }
    if (
      (run.stage.place === 'lu' && ending === 'presses') ||
      (run.stage.place === 'castle' && ending === 'douves')
    ) {
      run.checkpoint = true
      run.clock = 4
      if (run.passage) run.passage.age = passageDuration.rewind
      run.spawn()
      for (const b of run.items)
        if (b.x < run.x) {
          b.taken = true
          run.score++
        }
      updateCount()
    }
    if (run.stage.place === 'nazaire') {
      if (ending === 'port') run.clock = 4
      if (ending === 'pont') {
        run.clock = 18
        run.checkpoint = true
        run.x = run.stage.end - 44
        run.support = run.platforms.at(-1)
      }
    }
    if (
      run.stage.place === 'castle' &&
      (ending === 'boss' || ending === '44' || ending === String(total) || ending === 'simple')
    ) {
      run.score = ending === 'simple' ? total - 1 : total
      for (const b of run.items) b.taken = true
      run.checkpoint = true
      run.clock = 5
      if (ending === 'boss') run.x = courtyard.left
      else {
        run.count = new Count()
        run.count.pose = 'gone'
        run.x = run.stage.end
      }
      run.support = run.platforms.at(-1)
      updateCount()
    }
  }
  function toggle() {
    if (dialog.open) {
      dialog.close()
      return
    }
    resetInput()
    dialog.showModal()
    const i = Number(url.searchParams.get('debug')) - 1
    ;(buttons[i] ?? buttons[0]).focus()
  }
  trigger.onclick = toggle
  function navigate(step: number) {
    const i = buttons.findIndex((b) => b === document.activeElement)
    buttons[(i + step + buttons.length) % buttons.length].focus()
  }
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      const digit = Number(e.code.match(/^(?:Digit|Numpad)(\d)$/)?.[1])
      const num = digit === 0 ? 10 : digit
      if (num >= 1 && num <= stages.length) {
        if (!e.repeat) load(num - 1)
      } else if (e.code === 'F2') {
        if (!e.repeat) toggle()
      } else if (dialog.open) {
        if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'KeyZ') navigate(-1)
        else if (e.code === 'ArrowDown' || e.code === 'KeyS') navigate(1)
        else {
          e.stopImmediatePropagation()
          return
        }
      } else return
      e.preventDefault()
      e.stopImmediatePropagation()
    },
    true,
  )
  const initial = Number(url.searchParams.get('debug'))
  if (Number.isInteger(initial) && initial >= 1 && initial <= stages.length)
    load(initial - 1, url.searchParams.get('fin'))
  else if (!url.searchParams.has('menu')) toggle()
  return {
    get open() {
      return dialog.open
    },
    control(pad: { up: boolean; down: boolean; play: boolean }) {
      if (pad.up || pad.down) navigate(pad.down ? 1 : -1)
      if (pad.play) buttons.find((b) => b === document.activeElement)?.click()
    },
  }
}
