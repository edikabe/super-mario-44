import './style.css'
import { bindTouch, fitTouchViewport } from './touch.ts'
import { Controller, connectedPads, labels } from './gamepad.ts'
import { canvas, layer, oval, round, at, roundedTop } from './pixels.ts'
import { scenery } from './scenery.ts'
import { elephant } from './elephant.ts'
import { logo, bush, sign, flowers, fence, ground, player, biscuit, sparkle } from './art.ts'

import { type GameEvent, type Place, Run, dt, total, stages, stageLives } from './game.ts'
import { world, type Particle } from './world.ts'
import { awaitingGesture, buttonClick, effect, unlock, soundtrack } from './sound.ts'
const $ = (s: string) => document.querySelector<HTMLElement>(s)!
type Mode = 'menu' | 'playing' | 'paused' | 'won' | 'lost'
const audioKey = 'edikabe.super-mario-44.audio'
function loadAudioSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(audioKey) ?? 'null')
    return { muted: saved?.muted === true, musicOn: saved?.musicOn !== false }
  } catch {
    return { muted: false, musicOn: true }
  }
}
function saveAudioSettings() {
  try {
    localStorage.setItem(audioKey, JSON.stringify({ muted, musicOn }))
  } catch {
    // Keep the controls usable even when the browser blocks storage.
  }
}
let { muted, musicOn } = loadAudioSettings()
let mode: Mode = 'menu',
  run: Run,
  draw: ReturnType<typeof world>,
  effects: Particle[] = [],
  touch = matchMedia('(any-pointer: coarse)').matches || navigator.maxTouchPoints > 0
const portrait = matchMedia('(orientation: portrait)')
const rotate = document.querySelector<HTMLDialogElement>('#rotate')!
$('main').classList.toggle('touch', touch)
let w: number,
  h: number,
  base: number,
  sky: ReturnType<typeof scenery>,
  stage: ReturnType<typeof layer>,
  small: boolean,
  center: number,
  topY: number,
  hero: number,
  giant: number,
  gap: number,
  time = 0
function resize() {
  if (portrait.matches) return
  const portable = touch && mode !== 'menu'
  $('main').classList.toggle('portable', portable)
  // Layout size, not the scaled rectangle Safari reports while zoomed.
  const display = $('#display')
  const ratio = display.clientWidth / display.clientHeight
  // Same playfield on every device. Only the wide touch title follows the viewport.
  if (mode === 'menu') {
    w = canvas.width = touch ? round(Math.max(360, Math.min(575, ratio * 460), ratio * 360)) : 576
    h = canvas.height = touch ? round(w / ratio) : 432
  } else {
    w = canvas.width = 448
    h = canvas.height = 336
  }
  const p = display.clientWidth / w
  $('main').style.setProperty('--p', p + 'px')
  if (mode !== 'menu') {
    base = h - Math.max(58, Math.min(154, h * 0.19))
    draw = world(run, w, h, round(base))
    return
  }
  small = w < 535
  base = h - 56
  center = small ? w / 2 : Math.min(w * 0.28, w / 2 - 104)
  topY = small ? Math.max(52, round((h - 460) * 0.46) + 21) : round((h - 360) * 0.55) + 39
  hero = small ? 54 : center - 16
  giant = small ? w - 108 : Math.min(w * 0.8, w - 108)
  gap = small ? 106 : center + 72
  $('#title').style.cssText = `left:${center * p}px;top:${(topY + 169) * p}px`
  sky = scenery(w, h, base)
  stage = layer(w, h, () => {
    const bank = giant - 107
    fence(0, base, gap - 16)
    fence(bank + 8, base, w - bank)
    bush(16, base, 39, 14)
    bush(w - 4, base, 35, 18)
    flowers(23, base, 19)
    flowers(65, base, 16)
    flowers(gap - 16, base, 81)
    flowers(bank + 17, base, 32)
    flowers(w - 24, base, 50)
    if (!small) sign(gap - 39, base)
    at(-3, base, () => roundedTop(gap + 3, 'turf', () => ground(0, 0, gap + 3, 60)))
    at(bank, base, () => roundedTop(w - bank + 4, 'turf', () => ground(0, 0, w - bank + 4, 60, 8)))
    oval(giant, base - 1, 86, 3, '#182444aa')
    oval(hero, base - 1, 21, 3, '#18244499')
  })
}
function menu(t: number) {
  sky(0, t)
  stage(0, 0)
  elephant(giant, base, t)
  player(hero, base, 1, t, 'idle', 3)
  if (!small) {
    // Even at full swing the trunk extends 150 px left of the elephant's origin.
    // Leave room for half a biscuit and a clear 15 px gap, rather than crowding the arc.
    const left = gap + 6
    const right = giant - 150 - 15 - 15
    const count = Math.min(3, 1 + Math.floor((right - left) / 36))
    const start = Math.min(gap + 13, right - (count - 1) * 36)
    for (let i = 0; i < count; i++) biscuit(start + i * 36, base - 41 - (i % 2) * 18, t)
  }
  logo(center, topY - 12, t)
  sparkle(center - 149, topY + 51, round(3 + 2 * Math.sin(t * 4)))
  sparkle(center + 146, topY - 11, 4)
}
const keys = new Map<string, string>()
const thumbs = bindTouch($('#touch'), (key) => {
  if (!muted) buttonClick()
  if (key === 'jump') run.jump()
  if (key === 'action') run.action()
})
const down = (action: string) => [...keys.values()].includes(action) || thumbs.down(action)
function resetInput() {
  keys.clear()
  thumbs.reset()
}
function pauseControls() {
  const pad = usingPad && padId ? labels(padId) : undefined
  const controls = $('#controls')
  const action = run.saltPower
    ? 'Fusil à sel'
    : run.onPitch
      ? run.fireReady
        ? 'Tir de feu'
        : 'Tirer'
      : run.stage.biclown
        ? run.onBike && run.nearbyDock !== run.stage.biclown.dropoff
          ? 'Klaxonner'
          : 'Biclown'
        : 'Action'
  const rows = [
    ['Se déplacer', pad ? 'Stick / croix' : touch ? '← →' : 'Q D / ← →'],
    ['Sauter', pad?.jump ?? (touch ? 'A' : 'Z / ↑ / Espace')],
    [action, pad?.action ?? (touch ? 'B' : 'X / S / ↓')],
  ]
  if (pad || !touch) rows.push(['Reprendre', pad?.start ?? 'Échap / P'])
  controls.replaceChildren()
  for (const [label, key] of rows) {
    const term = document.createElement('dt'),
      value = document.createElement('dd')
    term.textContent = label
    value.textContent = key
    controls.append(term, value)
  }
}
function updateTouch() {
  const controls = $('#touch')
  controls.inert = mode === 'paused'
  controls.hidden =
    !touch ||
    (mode !== 'playing' && mode !== 'paused') ||
    usingPad ||
    run.finished ||
    run.count?.beaten ||
    !!run.passage ||
    run.goalTime !== null
}
function show(next: Mode) {
  mode = next
  resetInput()
  $('#credits').hidden = true
  $('#title').hidden = mode !== 'menu'
  $('#pause').hidden = mode !== 'playing'
  $('#hud').hidden = mode !== 'playing' || !!run.passage
  $('#overlay').hidden = mode === 'menu' || mode === 'playing'
  updateTouch()
  $('#padHint').hidden = !padId || mode !== 'menu'
  selectHome(false)
  $('#help').hidden = true
  stageTitle.hidden = true
  $('#controls').hidden = mode !== 'paused'
  if (mode === 'paused') pauseControls()
  if (!$('#overlay').hidden) {
    const won = mode === 'won',
      lost = mode === 'lost'
    $('#panel h2').textContent = won
      ? run.perfect
        ? 'Le 44 en or !'
        : 'Merci d’avoir joué !'
      : lost
        ? 'GAME OVER'
        : 'Pause'
    $('#resume').textContent = won ? 'Rejouer' : lost ? 'Réessayer' : 'Reprendre'
    $('#panel p').textContent = won
      ? `${run.score} / ${total} biscuits · ${Math.floor(run.elapsed / 60)} min ${String(Math.floor(run.elapsed % 60)).padStart(2, '0')} s\n${run.falls} chute${run.falls === 1 ? '' : 's'}${run.perfect ? '\nFin secrète · L’hermine des ducs' : `\n${total} biscuits pour la fin secrète`}`
      : run.stage.name
  }
}
function burst(x: number, y: number, n: number, palette: 'ice' | 'fire' | 'normal' = 'normal') {
  const colors =
    palette === 'fire'
      ? ['#fff9b0', '#ffcf22', '#ff7620', '#ff361f']
      : palette === 'ice'
        ? ['#27eaff', '#f8ffff', '#99faff', '#519aff']
        : ['#fff8e6', '#ffe043', '#ff7437', '#62fed0']
  for (let i = 0; i < n; i++)
    effects.push({
      x,
      y,
      vx: Math.random() * 180 - 90,
      vy: -Math.random() * 172,
      life: 0.2 + Math.random() * 0.55,
      color: colors[i % 4],
    })
}
let entered = false
function event(name: GameEvent, x = 0, y = 0) {
  if (name === 'saltDust') return burst(x, y, 3, 'ice')
  if (!muted) effect(name)
  if (name === 'enter') {
    entered = true
    effects = []
    return
  }
  if (name === 'rewind' || name === 'horn') return
  if (name === 'chime' || name === 'projector' || name === 'bridge') {
    resetInput()
    $('#hud').hidden = !!run.passage
    updateTouch()
    return
  }
  if (name === 'goal') {
    resetInput()
    $('#touch').hidden = true
  }
  if (name === 'duel') {
    introducing = true
    $('#stage-title span').textContent = 'Duel final'
    $('#stage-title strong').textContent = 'Le comte de la Fosse'
  }
  if (name === 'honk') return
  if (name === 'blast' && run.count?.beaten) updateTouch()
  if (name === 'breakArmor') return burst(x, y, 36, 'fire')
  if (name === 'biscuit') updateCount()
  if (name === 'fall') updateLives()
  if (name === 'win') {
    resetInput()
    $('#hud').hidden = $('#pause').hidden = $('#touch').hidden = true
  }
  if (name === 'blast' || name === 'ignite' || name === 'fireKick')
    return burst(x, y, name === 'blast' ? 32 : 14, 'fire')
  if (name === 'crystal' || name === 'shatter' || name === 'launch')
    return burst(x, y, name === 'shatter' ? 28 : name === 'launch' ? 4 : 12, 'ice')
  burst(x, y, name === 'jump' ? 3 : name === 'goal' || name === 'win' ? 76 : 12)
}
const lifeBar = $('#lives')
for (let i = 0; i < stageLives; i++) lifeBar.append(document.createElement('span'))
function updateLives() {
  lifeBar.setAttribute('aria-label', `${run.lives} vie${run.lives === 1 ? '' : 's'} sur ${stageLives}`)
  Array.from(lifeBar.children).forEach((heart, i) => heart.classList.toggle('empty', i >= run.lives))
}
// Keep the full names on the title cards and in Pause, even on a small screen.
const shortNames: Partial<Record<Place, string>> = {
  guerande: 'Guérande',
  nazaire: 'St-Nazaire',
  brevin: 'St-Brevin',
  navibus: 'Navibus',
  machines: 'Machines',
  beaujoire: 'Beaujoire',
  lu: 'Biscuits LU',
  castle: 'Château',
}
function updateCount() {
  $('#count').textContent = `${String(run.score).padStart(3, '0')}/${total}`
  $('#local-count').textContent =
    `${String(run.items.length - run.remaining).padStart(2, '0')}/${run.items.length}`
}
let displayedSecond = -1
function updateTimer() {
  const seconds = Math.floor(run.elapsed)
  if (seconds === displayedSecond) return
  displayedSecond = seconds
  $('#time').textContent =
    `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
}
const stageTitle = $('#stage-title')
let introducing = false
function updateStageTitle() {
  // Use the stage clock: pausing freezes the intro and respawning never replays it.
  const remaining = run.count ? 1.55 - run.count.time : 2 - run.clock
  if (remaining <= 0 || run.passage || run.finished || run.wait > 0) {
    introducing = false
    stageTitle.hidden = true
    return
  }
  stageTitle.hidden = false
  stageTitle.style.opacity = String(Math.min(1, remaining / 0.3))
}
function scene() {
  entered = false
  $('#hud').hidden = !!run.passage
  introducing = !run.passage
  stageTitle.hidden = true
  const number = String(run.index + 1).padStart(2, '0')
  $('#stage-title span').textContent = `Tableau ${number}/${stages.length}`
  $('#place').textContent = `${number} ${shortNames[run.stage.place] ?? run.stage.name}`
  $('#stage-title strong').textContent = run.stage.name
  resize()
  updateLives()
  updateCount()
  updateTouch()
  updateControlsHint()
}
function start(initialStage = 0) {
  if (!portrait.matches) unlock()
  arrival = 0
  run = new Run(event, initialStage, Math.floor(Math.random() * 12))
  // Only a debug start skips stages. Normal transitions keep the actual score.
  if (import.meta.env.DEV && initialStage > 0) {
    run.score = stages.slice(0, initialStage).reduce((sum, stage) => sum + stage.biscuits.length, 0)
  }
  show('playing')
  scene()
  return run
}
function pause() {
  if (mode === 'playing' && !run.finished) show('paused')
  else if (mode === 'paused') show('playing')
}
$('#play').onclick = () => start()
$('#home').onclick = () => {
  show('menu')
  resize()
}
$('#resume').onclick = () => {
  if (mode === 'lost') {
    run.retry()
    show('playing')
    scene()
  } else if (mode === 'won') start()
  else pause()
}
$('#pause').onclick = pause
const musicButton = $('#music')
function refreshMusicButton() {
  const listen = musicOn && !muted && awaitingGesture()
  const label = listen ? 'Écouter le thème' : musicOn ? 'Couper la musique' : 'Activer la musique'
  if (musicButton.getAttribute('aria-label') === label) return
  musicButton.toggleAttribute('data-listen', listen)
  musicButton.setAttribute('aria-label', label)
}
musicButton.onclick = () => {
  if (musicButton.hasAttribute('data-listen')) {
    unlock()
    return
  }
  musicOn = !musicOn
  if (musicOn) unlock()
  saveAudioSettings()
  refreshAudioButtons()
}
function refreshAudioButtons() {
  musicButton.classList.toggle('muted', !musicOn)
  refreshMusicButton()
  $('#sound').classList.toggle('muted', muted)
  $('#sound').setAttribute('aria-label', muted ? 'Activer le son' : 'Couper le son')
}
refreshAudioButtons()
$('#sound').onclick = () => {
  muted = !muted
  saveAudioSettings()
  refreshAudioButtons()
  if (!muted) {
    unlock()
    effect('biscuit')
  }
}
$('#screen').hidden = !document.fullscreenEnabled
$('#screen').onclick = async () => {
  if (document.fullscreenElement) await document.exitFullscreen()
  else await document.documentElement.requestFullscreen().catch(() => {})
}
document.onfullscreenchange = () => {
  $('#screen').setAttribute(
    'aria-label',
    document.fullscreenElement ? 'Quitter le plein écran' : 'Plein écran',
  )
  fitScreen()
}
window.onblur = () => {
  resetInput()
  if (mode === 'playing') pause()
}
const actions: Record<string, string> = {
  ArrowRight: 'right',
  KeyD: 'right',
  ArrowLeft: 'left',
  KeyQ: 'left',
  KeyA: 'left',
  Space: 'jump',
  ArrowUp: 'jump',
  KeyZ: 'jump',
  KeyW: 'jump',
  ArrowDown: 'action',
  KeyS: 'action',
  KeyX: 'action',
}
window.onkeydown = (e) => {
  if (e.ctrlKey || e.altKey || e.metaKey) return
  if (mode === 'playing' || (mode === 'menu' && !musicButton.contains(document.activeElement))) unlock()
  setInput(false)
  if (e.code === 'Escape' || e.code === 'KeyP') {
    if (!e.repeat) pause()
    return
  }
  if (!actions[e.code] && e.code !== 'Enter') return
  if (e.target instanceof Element && e.target.matches('button:focus-visible') && e.code === 'Enter') return
  e.preventDefault()
  if (e.repeat) return
  if (mode !== 'playing') {
    if (e.code === 'Enter' || e.code === 'Space') {
      if (mode === 'menu') start()
      else $('#resume').click()
    }
    return
  }
  const action = actions[e.code]
  keys.set(e.code, action)
  if (action === 'action') run.action()
  if (action === 'jump') run.jump()
}
window.onkeyup = (e) => keys.delete(e.code)
// Touch browsers may grant audio permission only on click, not pointerdown.
window.addEventListener('click', () => {
  if (awaitingGesture()) unlock()
})
window.addEventListener('pointerdown', (e) => {
  if (mode === 'playing' && !e.composedPath().includes(musicButton)) unlock()
  setInput(false)
  if (e.pointerType === 'touch' && !touch) {
    touch = true
    $('main').classList.add('touch')
    updateTouch()
    if (mode === 'playing') updateControlsHint()
    resize()
  }
})
const controller = new Controller()
let padId: string | undefined,
  usingPad = false,
  chooseHome = false
function selectHome(home: boolean) {
  chooseHome = home
  $('#home').classList.toggle('selected', home)
  $('#resume').classList.toggle('selected', !home && usingPad)
}
function updateControlsHint() {
  const hint = $('#help')
  const pad = usingPad && padId ? labels(padId) : undefined
  hint.hidden = true
  if ((!pad && touch) || run.clock > 5) return
  if (run.onPitch) {
    hint.textContent = `${pad?.action ?? 'X / S / ↓'} · Tirer`
  } else if (run.index === 0) {
    if (pad) hint.textContent = `Stick / croix · ${pad.jump} saut · ${pad.start} pause`
    else
      hint.innerHTML =
        '<span><kbd>Q D</kbd> ou <kbd>← →</kbd> Courir</span><span><kbd>Z ↑ Espace</kbd> Sauter</span>'
  } else return
  hint.hidden = false
}
function setInput(gamepad: boolean) {
  if (usingPad === gamepad) return
  usingPad = gamepad
  thumbs.reset()
  updateTouch()
  if (mode === 'playing') {
    updateControlsHint()
  } else {
    selectHome(false)
    if (mode === 'paused') pauseControls()
  }
}
function pollController() {
  const pad = controller.poll(connectedPads())
  if (padId !== pad.id) {
    padId = pad.id
    $('#padHint').hidden = !padId || mode !== 'menu'
    $('#padHint').textContent = padId
      ? `Manette · ${labels(padId).jump} ou ${labels(padId).start} pour jouer`
      : ''
    if (mode === 'playing') updateControlsHint()
    if (mode === 'paused') pauseControls()
  }
  if (picker?.open) {
    if (!document.hidden) {
      if (pad.up || pad.down || pad.play) setInput(true)
      picker.control(pad)
    }
    return pad
  }
  if (pad.lost && usingPad) {
    setInput(false)
    if (mode === 'playing') pause()
    return pad
  }
  // A visible embedded preview can receive gamepad input before its first click.
  if (document.hidden) return pad
  if (pad.axis || pad.play || pad.jump || pad.action || pad.start || pad.up || pad.down || pad.sound)
    setInput(true)
  if (pad.sound) $('#sound').click()
  if (mode === 'menu') {
    if (pad.play) start()
  } else if (mode === 'playing') {
    if (pad.start) pause()
    else {
      if (pad.jump) run.jump()
      if (pad.action) run.action()
    }
  } else {
    if (pad.up || pad.down) selectHome(pad.down)
    if (pad.start) $('#resume').click()
    else if (pad.jump) $(chooseHome ? '#home' : '#resume').click()
  }
  return pad
}

let last = 0,
  acc = 0,
  arrival = 0
const creditCards = document.querySelectorAll<HTMLElement>('#credits div')
function endSequence(delta: number) {
  arrival += delta
  const endOfRescue = run.perfect ? 10.4 : 4.7
  if (run.perfect) {
    for (const [cue, sound] of [
      [3.5, 'flag'],
      [5.1, 'launch'],
      [5.25, 'crystal'],
      [5.82, 'stomp'],
      [8.5, 'win'],
    ] as const) {
      if (!muted && arrival - delta < cue && arrival >= cue) effect(sound)
    }
  }
  if (arrival > 1 && arrival < endOfRescue && Math.random() < delta * (run.perfect ? 6 : 3)) {
    burst(run.x + Math.random() * 360 - 160, -124 - Math.random() * 100, 32)
  }
  if (arrival < 1.6) return
  if (run.perfect && arrival > 3.5 && arrival < endOfRescue) {
    $('#credits').hidden = true
    return
  }
  const card = arrival < endOfRescue ? 0 : 1 + Math.floor((arrival - endOfRescue) / 2.25)
  if (card >= creditCards.length) {
    show('won')
    return
  }
  $('#credits').hidden = false
  creditCards.forEach((element, i) => {
    element.hidden = i !== card
  })
}
function bikeKey() {
  if (usingPad && padId) return labels(padId).actionIcon
  return touch ? 'B' : 'X'
}
function frame(ms: number) {
  const delta = Math.min(0.06, (ms - last) / 1000)
  last = ms
  if (portrait.matches || rotate.open) {
    // Consume gamepad edges while blocked, without starting or resuming a run.
    controller.poll(connectedPads())
    soundtrack('menu', false)
    requestAnimationFrame(frame)
    return
  }
  const pad = pollController()
  const onTitle = mode === 'menu'
  refreshMusicButton()
  soundtrack(
    onTitle ? 'menu' : run.finished ? 'credits' : run.count ? 'duel' : run.stage.place,
    (onTitle || (mode === 'playing' && !run.wait && (run.finished || !run.count?.beaten))) &&
      !picker?.open &&
      !muted &&
      musicOn &&
      !document.hidden,
    onTitle ? 0 : (run.count?.hits ?? 0),
  )
  if (picker?.open) {
    if (mode === 'menu') menu(time)
    else draw(time, effects, arrival, run.stage.biclown ? bikeKey() : undefined)
    requestAnimationFrame(frame)
    return
  }
  if (mode === 'menu') {
    time += delta
    menu(time)
  } else {
    if (mode === 'playing') {
      time += delta
      acc += delta
      while (acc >= dt) {
        run.tick(
          (usingPad && pad.axis) || Number(down('right')) - Number(down('left')),
          down('jump') || (usingPad && pad.held),
        )
        acc -= dt
      }
      if (entered) scene()
      updateTimer()
      if (introducing) updateStageTitle()
      if (run.clock > 5 && !$('#help').hidden) $('#help').hidden = true
      for (const e of effects) {
        e.life -= delta
        e.x += e.vx * delta
        e.y += e.vy * delta
        e.vy += delta * 260
      }
      effects = effects.filter((e) => e.life > 0)
      if (run.gameOver) show('lost')
      if (run.finished) endSequence(delta)
    }
    draw(time, effects, arrival, run.stage.biclown ? bikeKey() : undefined)
  }
  requestAnimationFrame(frame)
}
let picker: ReturnType<typeof import('./debug.ts').stagePicker> | undefined
rotate.oncancel = (e) => e.preventDefault()
function fitScreen() {
  if (portrait.matches) {
    if (!rotate.open) {
      resetInput()
      if (mode === 'playing' && !picker?.open && !run.finished && run.elapsed > 0) pause()
      rotate.showModal()
    }
    return
  }
  if (rotate.open) rotate.close()
  resize()
}
// Block keyboard shortcuts too, including the development level picker.
window.addEventListener(
  'keydown',
  (event) => {
    if (portrait.matches || rotate.open) event.stopImmediatePropagation()
  },
  true,
)

if (
  import.meta.env.DEV &&
  (import.meta.env.MODE === 'debug' || new URLSearchParams(location.search).has('debug'))
) {
  const { stagePicker } = await import('./debug.ts')
  picker = stagePicker(start, resetInput, updateCount)
}
fitTouchViewport()
fitScreen()
// If autoplay is blocked, the music button becomes an explicit invitation.
if (mode === 'menu' && !muted && musicOn) unlock()
window.addEventListener('resize', fitScreen)
portrait.addEventListener('change', fitScreen)
document.addEventListener('visibilitychange', () => {
  if (document.hidden && mode === 'playing') pause()
})
requestAnimationFrame(frame)
