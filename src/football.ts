import { at, dot, line, ink, oval, rect, sprite, text, white } from './pixels.ts'
import { sparkle } from './art.ts'
import type { Run } from './game.ts'

// A red away kit against the Canaries' yellow. Each number is drawn on a
// three-pixel grid, so it remains legible even when the sprite faces right.
const squad = [
  {
    number: ['111', '001', '010', '010', '010'],
    skin: '#ffbf82',
    shade: '#de7848',
    hair: '#753a23',
    trim: '#bf652e',
    cut: 0,
  },
  {
    number: ['101', '101', '111', '001', '001'],
    skin: '#b76a46',
    shade: '#843b2c',
    hair: '#252037',
    trim: '#4d394b',
    cut: 1,
  },
  {
    number: ['111', '100', '111', '001', '111'],
    skin: '#ffd0a1',
    shade: '#e18c61',
    hair: '#dd7529',
    trim: '#ffd862',
    cut: 2,
  },
  {
    number: ['111', '101', '111', '101', '111'],
    skin: '#965139',
    shade: '#663024',
    hair: '#201f39',
    trim: '#4e4151',
    cut: 0,
  },
  {
    number: ['111', '001', '111', '100', '111'],
    skin: '#e49661',
    shade: '#ae5435',
    hair: '#482030',
    trim: '#844134',
    cut: 2,
  },
  {
    number: ['111', '101', '111', '001', '111'],
    skin: '#ffbf89',
    shade: '#d46e44',
    hair: '#322237',
    trim: '#614057',
    cut: 1,
  },
  {
    number: ['111', '101', '111', '101', '111'],
    skin: '#875338',
    shade: '#562c32',
    hair: '#181633',
    trim: '#583e35',
    cut: 1,
  },
  {
    number: ['111', '001', '111', '001', '111'],
    skin: '#efac74',
    shade: '#bf6236',
    hair: '#814331',
    trim: '#d4754f',
    cut: 0,
  },
]
const haircuts = [
  ['   ### ##  ', ' ##ttthhh# ', '#hhhhhhtth#', ' #hhsshhhh#'],
  ['  ## ## #  ', ' #tthtthh# ', '#thhhhhhht#', '#hhhshhhhh#'],
  ['      ##   ', '  ###htt## ', ' #ttttthhh#', ' #hhsshhhh#'],
]
const face = [' #sssssshh#', ' #skssssh# ', '#ssksstsh# ', '#ssssssdh# ', ' #sddssd#  ', '  ######   ']
const shirt = [
  '    ###ddd###   ',
  '   #wwrwwwrww#  ',
  '  #wrRrrrrrRrw# ',
  '  #rrRrrrrrRrr# ',
  '  #wwRrrrrrRww# ',
  '   ##RrrrrrR##  ',
  '    #RRRRRR#    ',
]
const arms = [
  [' ##         #  ', '#ss###      #d#', '#dsss#      #s#', ' ####        # '],
  ['   ##       ## ', '  #ss#     #ds#', '  #dd#    #ss# ', '   ##      ##  '],
  ['   ##       ##  ', '  #ds#      #ss#', ' #ss#        #s#', '  ##         ## '],
]
const legs = [
  [
    '    #nbbbbn#   ',
    '   #bnnbnbbn#  ',
    '  #ss## ##ss#  ',
    '  #ww#    #ww# ',
    '  #rr#     #wk#',
    ' ##ww#      #k#',
    '#kkk#        # ',
    ' ####          ',
  ],
  [
    '    #nbbbbn#   ',
    '    #nbbnbn#   ',
    '    #ss#ds#    ',
    '    #ww#ww#    ',
    '    #rr#rk#    ',
    '    #ww#kk#    ',
    '   #kkk###     ',
    '   ####        ',
  ],
  [
    '    #nbbbbn#   ',
    '   #bnbbnbn#   ',
    '   #ds##ssd#   ',
    '  #ww#  #ww##  ',
    '  #rr#   #rwk# ',
    ' ##ww#    #kk# ',
    '#kkk#      ##  ',
    ' ####          ',
  ],
]
const slide = [
  '            ##dd###    ',
  '        ## #wwwwwrw#   ',
  '       #ss#wrrrrrrrw#  ',
  '        ##rrrrrrrRrr#  ',
  ' ##       #rrrrrrRww#  ',
  '#kk#     ##RrrrrR##d#  ',
  '#kkwwrwssnnnbbbn# #ss# ',
  ' #kwwrwssbbbbnbn#  #ss#',
  '  ##########nbb#    ## ',
  '            ###        ',
]

function drawKit(index: number, phase: number, sliding: boolean, mirror: boolean) {
  const kit = squad[index % squad.length]
  const colors = {
    '#': ink,
    t: kit.trim,
    h: kit.hair,
    s: kit.skin,
    d: kit.shade,
    k: '#101429',
    r: '#ff3636',
    R: '#bd1634',
    w: white,
    n: '#16203c',
    b: '#39507e',
  }
  function part(x: number, y: number, rows: string[]) {
    at(x, y, () => sprite(rows, colors))
  }
  const bob = phase === 1 ? 1 : 0
  if (sliding) {
    part(-12, -10, slide)
  } else {
    part(-8, -8, legs[phase])
    part(-8, -14 + bob, shirt)
    part(-8, -11 + bob, arms[phase])
  }
  const headX = sliding ? 0 : -6,
    headY = sliding ? -18 : -23 + bob
  part(headX, headY, haircuts[kit.cut])
  part(headX, headY + 4, face)
  const numberX = sliding ? 2 : -1
  at(
    numberX + (mirror ? 3 : 0),
    sliding ? -9 : -13 + bob,
    () => sprite(kit.number, { '1': white }),
    mirror ? -1 : 1,
    1,
  )
}

// The pickup and the charged ball share the same glowing leather panels.
function ballSprite(x: number, y: number, hot: boolean) {
  dot(x, y, 10, hot ? '#9b2518' : ink)
  dot(x, y, 8, hot ? '#fff996' : white)
  const patch = hot ? '#e93614' : ink
  dot(x, y, 3, patch)
  for (let i = 0; i < 5; i++) {
    const a = i * 1.257 + x / 9
    dot(x + 7 * Math.cos(a), y + 7 * Math.sin(a), 2, patch)
  }
}
function flame(x: number, y: number, t: number, direction: number) {
  const flying = direction !== 0
  dot(x, y, 19, '#ff40173d')
  for (let i = 15; i >= 0; i--) {
    const p = i / 15,
      offset = p * (flying ? 64 : 24)
    const sway = Math.sin(t * 23 - p * 9) * p * 6
    const a = flying ? x - direction * offset : x + sway
    const b = flying ? y + sway - p * 6 : y - offset
    const size = Math.round((1 - p) * 13) + 1
    dot(a, b, size, '#ee331a')
    if (size > 2) dot(a, b, size - 2, '#ff8912')
    if (size > 5) dot(a, b, size - 5, '#ffeb37')
  }
  for (let i = 0; i < 8; i++) {
    const p = (t * 2.7 + i * 0.125) % 1
    const side = (i % 2 ? -1 : 1) * (9 + 4 * Math.sin(i + 9 * p))
    rect(
      flying ? x - direction * p * 68 : x + side,
      flying ? y + side - p * 10 : y - p * 32,
      2,
      3,
      i % 3 ? '#ffe84b' : '#ff6119',
    )
  }
}
function explosion(x: number, y: number, age: number) {
  const p = age / 0.32
  if (p >= 1) return
  if (p < 0.44) dot(x, y, Math.round(27 - p * 36), '#fffbb0')
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6,
      radius = (i % 2 ? 34 : 49) * Math.sqrt(p)
    const size = Math.ceil(12 * (1 - p))
    const u = x + radius * Math.cos(a),
      v = y + radius * Math.sin(a) * 0.63 - 22 * p
    dot(u, v, size, '#f03817')
    dot(u, v, Math.round(size * 0.76), '#ff9918')
    dot(u, v, Math.round(size * 0.45), '#fff992')
  }
}
// The keeper sets his feet and tucks in his elbows. Only a save takes him off his feet.
function goalkeeper(run: Run) {
  const keeper = run.keeper
  const { x } = keeper
  // Put both gloves on his head when the crowd celebrates.
  const conceded = run.goalTime === null ? 0 : Math.min(1, (run.clock - run.goalTime) / 0.42)
  const low = keeper.low * (1 - conceded),
    dive = keeper.dive * (1 - conceded)
  const kit = squad[1]
  const palette = {
    '#': ink,
    s: kit.skin,
    d: kit.shade,
    h: kit.hair,
    t: kit.trim,
    k: '#12162e',
    w: white,
    r: '#1de4eb',
    R: '#0786bf',
    n: '#142244',
    b: '#3958be',
  }
  const shift = Math.round(conceded * 2)
  const step = Math.floor(run.clock * 8) % 4
  const stance = dive > 0.1 ? 1 : conceded || low === 1 || step < 2 ? 0 : 2
  const height = 2 - 0.62 * low * (1 - dive)
  oval(x, 1, 14 + 9 * dive, 2, '#17284477')
  at(
    x,
    -12 * height + 8 * dive,
    () => {
      at(-8, 4, () => sprite(legs[stance], palette))
      at(0, shift, () => {
        at(-8, -3, () => sprite(shirt, palette))
        at(-6, -12, () => sprite(haircuts[kit.cut], palette))
        at(-6, -8, () => sprite(face, palette))
        at(-1, -2, () => sprite([' 1 ', '11 ', ' 1 ', ' 1 ', '111'], { '1': ink }))
        for (const side of [-1, 1]) {
          const handX = side * Math.round(7 - 3 * conceded - 2 * dive) - Math.round(2 * low),
            handY = Math.round(1 + 2 * low - 7 * dive - 10 * conceded)
          const elbowY = Math.round(3 - 7 * conceded - 6 * dive)
          line(side * 5 - 2, -2, side * 7 - 2, elbowY - 2, ink, 5)
          line(side * 5 - 1, -1, side * 7 - 1, elbowY - 1, palette.r, 3)
          at(
            handX,
            handY,
            () =>
              at(-3, -4, () =>
                sprite([' ### # ', '#wwww# ', '#wwww##', '#wwwwd#', ' #bbb# ', '  ###  '], palette),
              ),
            -side,
            1,
          )
        }
      })
    },
    2,
    height,
    -1.42 * dive,
  )
}

export function football(run: Run) {
  goalkeeper(run)
  for (const item of run.fireballs) {
    if (item.taken) continue
    const y = item.y + Math.round(3 * Math.sin(run.clock * 5))
    flame(item.x, y, run.clock, 0)
    ballSprite(item.x, y, true)
    sparkle(item.x - 15, y - 11, 4, white)
    sparkle(item.x + 14, y + 6, 3, '#ffed59')
  }
  const goal = run.goalX
  const ball = run.shot
  let x = run.x + run.face * 20,
    y = run.y - 10 - 4 * Math.abs(Math.sin(run.x / 11))
  if (run.goalTime !== null) {
    const p = Math.min((run.clock - run.goalTime) * 3, 1)
    x = run.goalFrom.x + (goal + 44 - run.goalFrom.x) * p
    y = run.goalFrom.y * (1 - p) - 10 * p - Math.min(30, 60 + run.goalFrom.y) * Math.sin(p * Math.PI)
  } else if (ball) {
    x = ball.x
    y = ball.y
    oval(x, 1, 9, 2, '#17284466')
    if (!ball.rebound && !ball.fire && (!ball.clearance || ball.age < 0.26)) {
      for (const side of [-1, 1])
        line(x - 9 * ball.direction, y + side * 5, x - 27 * ball.direction, y + side * 5, '#ffec50', 2)
      line(x, y, x - 37 * ball.direction, y, white, 2)
    }
  }
  const hot = ball && !ball.rebound ? ball.fire : run.fireReady
  if (hot) flame(x, y, run.clock, ball && !ball.rebound ? ball.direction : 0)
  ballSprite(x, y, hot)
}

export function defenders(run: Run) {
  run.enemies.forEach((opponent, index) => {
    const { x, y, launched } = opponent
    if (launched) {
      const age = run.clock - launched.at
      if (launched.fire) {
        if (age >= 0.85) return
        const a = x + age * 195 * launched.direction,
          b = y - 430 * age + 500 * age * age
        at(
          a,
          b - 21,
          () => at(0, 11, () => drawKit(index, 0, false, false)),
          2,
          2,
          age * 14 * launched.direction,
        )
        sparkle(a, b - 51, 5, '#ffcb25')
        explosion(x, y - 18, age)
        return
      }
      if (age >= 0.6) return
      const a = x + age * 135 * launched.direction,
        b = y - 260 * age + 540 * age * age
      at(a, b - 21, () => at(0, 11, () => drawKit(index, 0, false, false)), 2, age > 0.15 ? -2 : 2)
      sparkle(a, b - 49, 4, '#ffeb56')
      return
    }
    if (opponent.dead) return
    const mirror = opponent.challenge ? opponent.challenge.side > 0 : run.x > x + 22
    const slide = run.isTackling(opponent)
    const planted = opponent.challenge?.pose === 'plant'
    const sinceBlock = run.clock - (opponent.blockedAt ?? -Infinity)
    if (sinceBlock < 0.55) {
      const top = y - 64 - sinceBlock * 18
      rect(x - 30, top - 9, 60, 18, ink)
      text('CONTRÉ !', x, top, 16, '#ffde53')
    }
    const step = Math.floor(run.clock * 10 + index) % 4
    oval(x, 1, slide ? 21 : 13, 2, '#17284477')
    at(
      x,
      y,
      () => {
        if (slide) {
          for (let i = 0; i < 4; i++) {
            const p = (run.clock * 3 + i * 0.25) % 1
            rect(10 + p * 8, -1 - 5 * p, 2, 1, i % 2 ? '#bbef44' : '#e9ffe1')
          }
        }
        drawKit(index, planted ? 0 : y < 0 || step === 3 ? 1 : step, slide, mirror)
      },
      mirror ? -2 : 2,
      planted ? 1.7 : 2,
    )
  })
}
