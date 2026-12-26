import { at, ink, oval, rect, sprite, text, white } from './pixels.ts'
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

export function defenders(run: Run) {
  run.enemies.forEach((opponent, index) => {
    const { x, y, launched } = opponent
    if (launched) {
      const age = run.clock - launched.at
      if (age >= 0.6) return
      const a = x + age * 135 * launched.direction,
        b = y - 260 * age + 540 * age * age
      at(a, b - 21, () => at(0, 11, () => drawKit(index, 0, false, false)), 2, age > 0.15 ? -2 : 2)
      sparkle(a, b - 49, 4, '#ffeb56')
      return
    }
    if (opponent.dead) return
    const mirror = run.x > x + 22
    const slide = run.isTackling(opponent)
    const sinceBlock = run.clock - (opponent.blockedAt ?? -Infinity)
    if (sinceBlock < 0.55) {
      const top = y - 64 - sinceBlock * 18
      rect(x - 30, top - 9, 60, 18, ink)
      text('CONTRÉ !', x, top, 16, '#ffde53')
    }
    const step = Math.floor(run.clock * 10 + index) % 4
    oval(x, y + 1, slide ? 21 : 13, 2, '#17284477')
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
        drawKit(index, step === 3 ? 1 : step, slide, mirror)
      },
      mirror ? -2 : 2,
      2,
    )
  })
}
