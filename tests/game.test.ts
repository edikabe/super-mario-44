import { test } from 'node:test'
import assert from 'node:assert/strict'
import {
  armored,
  channelY,
  lanceReach,
  dt,
  passageDuration,
  saltMuzzle,
  Run,
  stages,
  total,
  rotor,
  type GameEvent,
} from '../src/game.ts'

import { courtyard } from '../src/count.ts'

// Play the duel with the same two buttons as the player. Never write the boss state.
function fight(game: Run, salt: boolean, lead = 65) {
  const b = game.count!
  const dx = b.x - game.x
  if (b.waves.some((x) => (game.x - x) * b.direction > 0 && Math.abs(x - game.x) < lead)) game.jump()
  if (b.pose === 'rush' && Math.abs(dx) < 112 && dx * b.direction < 0) game.jump()
  let target = b.crystalX
  if (b.pose === 'rush') target = b.direction < 0 ? courtyard.right - 79 : courtyard.left + 79
  if (b.vulnerable && !salt) {
    target = b.x
    if (Math.abs(dx) < 86) game.jump()
  }
  let axis = Math.abs(target - game.x) < 6 ? 0 : Math.sign(target - game.x)
  if (salt && game.saltPower && b.vulnerable) {
    axis = Math.sign(dx)
    if (game.face === axis) game.action()
  }
  game.tick(axis, true)
}
function traverse(useCrystals: boolean) {
  // Horizontal positions at which to press jump, not teleports.
  const jumps = [
    [251, 467, 652, 848, 1251, 1425, 1658, 1880, 2050],
    [222, 390, 550, 711, 1038, 1194, 1356, 1521, 1735, 1940, 2100, 2300, 2464, 2628],
    [329, 603, 775, 960, 1125, 1455, 1636, 1790, 1965, 2148, 2355, 2535, 2708],
    // Without the gull to bounce on, jump from the sand for the next biscuit.
    [225, 412, 571, 727, 886, 1225, 1386, 1530, 1713, 1910, 2113, 2300],
    [218, 376, 688, 970, 1207, 1391, 1618, 1805, 2015, 2224, 2608],
    [459, 629, 807, 1163, 1340, 1758, 1948],
    [239, 476, 727, 967, 1215, 1457, 1697, 1947, 2130],
    [242, 655, 956, 1360, 1660, 1938, 2210, 2480, 2740, 3040, 3444, 3818],
    [
      218, 356, 512, 668, 923, 1304, 1495, 1680, 1860, 2066, 2648, 2800, 2946, 3135, 3332, 3744, 3935, 4495,
      4678,
    ],
    [235, 413, 599, 1205, 1385, 1582, 1776, 1956, 2438, 2611, 2788, 2988, 3164, 3516, 3696, 4074],
  ]
  const events: GameEvent[] = []
  const game = new Run((e) => events.push(e))
  const armoredHits = new Set<string>()
  // Wait on safe ground for the cutters to rise and the spirits to pass.
  const waits: [number, number, number][] = [
    [8, 2250, 228],
    [8, 2440, 39],
    [8, 4120, 205],
    [8, 4295, 12],
    [9, 2210, 243],
    [9, 3860, 142],
  ]
  let idle = 0
  for (
    let i = 0;
    i < (230 + passageDuration.bridge + passageDuration.rewind + passageDuration.forward) / dt &&
    !game.finished;
    i++
  ) {
    if (game.count) {
      fight(game, useCrystals)
      assert.equal(game.falls, 0, 'courtyard')
      continue
    }
    if (waits[0]?.[0] === game.index && game.x >= waits[0][1]) idle = waits.shift()![2]
    const route = jumps[game.index]
    if (game.x >= route[0]) {
      game.jump()
      route.shift()
    }
    if (useCrystals && game.saltPower && i % 30 === 0) game.action()
    const lane = game.stage.biclown
    if (lane && game.x >= (game.onBike ? lane.dropoff : lane.pickup) && game.bikeDock !== lane.dropoff)
      game.action()
    const ride = game.support
    const stay = ride?.stop && ride.x < ride.stop && game.x > ride.x + (ride.type === 'tram' ? 73 : 62)
    const previous = game.stage
    const enemies = game.enemies
    const items = game.items
    game.tick(stay || idle > 0 ? 0 : 1, true)
    if (idle > 0) idle--
    if (game.stage !== previous) {
      if (previous.place === 'machines' && useCrystals) {
        // Even with continuous volleys, the first and last wasps must be dodged on this route.
        assert.deepEqual(
          enemies.filter((e) => !e.dead).map((e) => e.start),
          [343, 879, 1418, 1631],
        )
      }
      for (const e of enemies) if (armored(e.kind) && e.dead) armoredHits.add(e.kind)
      assert.ok(
        items.every((b) => b.taken),
        previous.name,
      )
    }
    assert.equal(game.falls, 0, game.stage.name + ' near ' + game.x)
  }
  assert.ok(game.finished)
  assert.ok(game.perfect)
  assert.equal(game.count?.hits, 3)
  assert.equal(events.slice(0, events.indexOf('duel')).filter((e) => e === 'crystal').length, 8)
  assert.deepEqual(armoredHits, new Set(useCrystals ? ['crab', 'gear', 'wasp', 'roller'] : []))
  assert.equal(events.filter((e) => e === 'shower').length, 1)
  assert.equal(events.filter((e) => e === 'kite').length, 1)
  assert.equal(events.filter((e) => e === 'horn').length, 1)
  assert.equal(events.filter((e) => e === 'bell').length, 2)
  assert.equal(total, 132)
  assert.equal(game.score, total)
  assert.equal(events.filter((e) => e === 'enter').length, 10)
  assert.equal(events.filter((e) => e === 'flag').length, 10)
  assert.equal(events.filter((e) => e === 'goal').length, 1)
  assert.equal(events.filter((e) => e === 'win').length, 1)
  return events
}
test('all ten scenes and 132 biscuits are reachable without firing a crystal', () => {
  assert.ok(!traverse(false).includes('shatter'))
})
test('all 132 biscuits are reachable while shooting and dodging the remaining wasps', () => {
  const events = traverse(true)
  assert.equal(events.filter((e) => e === 'crystal').length, 11)
  assert.equal(events.filter((e) => e === 'shatter').length, 12)
})

test('a collision with the first sand worm preserves biscuits and cannot duplicate them', () => {
  const game = new Run()
  for (let i = 0; i < 3 / dt && game.falls === 0; i++) game.tick(1, false)
  assert.equal(game.falls, 1)
  assert.equal(game.score, 2)
  for (let i = 0; i < 1 / dt; i++) game.tick(0, false)
  assert.equal(game.x, 76)
  for (let i = 0; i < 1.2 / dt; i++) game.tick(1, false)
  assert.equal(game.score, 2)
})

test('the 1909 reels freeze gameplay, preserve the score and only run once', () => {
  const events: GameEvent[] = []
  const game = new Run(
    (e) => events.push(e),
    stages.findIndex((s) => s.place === 'commerce'),
  )
  game.x = game.stage.end
  game.tick(1, false)
  assert.equal(game.stage.place, 'lu')
  assert.equal(game.passage?.kind, 'rewind')
  const before = game.elapsed
  for (let i = 0; i < Math.floor(passageDuration.rewind / dt) - 1; i++) {
    game.jump()
    game.action()
    game.tick(1, true)
  }
  assert.equal(game.elapsed, before)
  assert.equal(game.clock, 0)
  assert.equal(game.x, 76)
  assert.equal(game.remaining, 13)
  for (let i = 0; i < 5; i++) game.tick(0, false)
  assert.equal(game.passage, undefined)
  assert.equal(game.y, 0)
  game.x = 150
  game.tick(0, false)
  game.fall()
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.equal(game.passage, undefined)
  assert.equal(game.score, 1)
  game.x = game.stage.end
  game.tick(1, true)
  const exitTime = game.elapsed
  for (let i = 0; i < Math.floor(passageDuration.forward / dt) - 2; i++) game.tick(-1, true)
  assert.equal(game.stage.place, 'lu')
  assert.equal(game.elapsed, exitTime)
  for (let i = 0; i < 5; i++) game.tick(0, false)
  assert.equal(game.stage.place, 'castle')
  assert.equal(game.score, 1)
  assert.deepEqual(
    events.filter((e) => ['rewind', 'projector', 'chime'].includes(e)),
    ['rewind', 'projector', 'chime'],
  )
})

test('retry starts in the workshop rather than replaying the postcard', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'lu'),
  )
  for (let i = 0; i < 6 / dt; i++) game.tick(0, false)
  for (let n = 0; n < 3; n++) {
    game.fall()
    for (let i = 0; i < 60; i++) game.tick(0, false)
  }
  assert.ok(game.gameOver)
  game.retry()
  assert.equal(game.passage, undefined)
  game.tick(1, false)
  assert.ok(game.x > 76)
})

test('every checkpoint restarts on a safe platform', () => {
  const game = new Run()
  for (const [index, stage] of stages.entries()) {
    game.enter(index)
    for (let i = 0; game.passage && i < 6 / dt; i++) game.tick(0, false)
    game.x = stage.restart
    game.tick(0, false)
    assert.ok(game.checkpoint)
    game.fall()
    for (let i = 0; i < 2 / dt; i++) game.tick(0, false)
    assert.equal(game.x, stage.restart)
    assert.ok(game.support)
    assert.equal(game.falls, index + 1)
  }
})

test('a held jump goes higher than a tap', () => {
  function height(held: boolean) {
    const game = new Run()
    game.jump()
    let peak = 0
    for (let i = 0; i < 1 / dt; i++) {
      game.tick(0, held)
      peak = Math.max(peak, -game.y)
    }
    return peak
  }
  assert.ok(height(true) > 80)
  assert.ok(height(false) < 30)
})

const beaujoire = stages.findIndex((s) => s.place === 'beaujoire')

test('every lineup can be beaten by reading the slides, not by kicking at a fixed distance', () => {
  for (let lineup = 0; lineup < 12; lineup++) {
    for (const timed of [false, true]) {
      const events: GameEvent[] = []
      const game = new Run((e) => events.push(e), beaujoire, lineup)
      let seen = 0
      for (let i = 0; i < 16 / dt && game.onPitch && !game.falls; i++) {
        if (game.shot?.clearance) {
          game.tick(-1, false)
          continue
        }
        const e = game.enemies.find((e) => !e.dead && e.x > game.x)
        seen = e && game.isTackling(e) ? seen + 1 : 0
        if (e ? (timed ? seen === 14 : e.x - game.x < 55) : game.x > game.goalX - 160) game.action()
        game.tick(1, false)
      }
      if (!timed) {
        assert.ok(events.includes('block'))
        assert.equal(game.falls, 1)
        continue
      }
      assert.equal(game.falls, 0)
      assert.equal(game.stage.place, 'commerce')
      assert.equal(events.filter((e) => e === 'kick').length, 9 + events.filter((e) => e === 'save').length)
      assert.equal(events.filter((e) => e === 'tackle').length, 8)
      assert.equal(events.filter((e) => e === 'goal').length, 1)
      assert.equal(game.shot, undefined)
    }
  }
})

test('a standing defender contests a high ball, then lands instead of hopping repeatedly', () => {
  const game = new Run(undefined, beaujoire, 1)
  const defender = game.enemies[0]
  game.x = defender.start - 95
  game.jump()
  let peak = 0
  for (let i = 0; i < 1 / dt; i++) {
    game.tick(0, true)
    peak = Math.min(peak, defender.y)
    if (defender.y < 0) assert.ok(!game.isTackling(defender))
  }
  assert.ok(peak < -20)
  assert.equal(defender.y, 0)
})

test('a goal celebrates once then switches to Commerce without walking into the net', () => {
  const events: GameEvent[] = []
  const game = new Run((e) => events.push(e), beaujoire)
  game.x = game.goalX - 135
  game.clock = 0.24 // Lift the shot over the keeper as he comes out low.
  const x = game.x
  game.action()
  for (let i = 0; i < 0.6 / dt; i++) game.tick(0, false)
  assert.notEqual(game.goalTime, null)
  assert.equal(game.x, x)
  for (let i = 0; i < 1.6 / dt; i++) {
    game.action()
    game.jump()
    game.tick(-1, true)
  }
  assert.equal(game.x, x)
  assert.ok(game.onPitch)
  for (let i = 0; i < 1 / dt; i++) game.tick(0, false)
  assert.equal(game.stage.place, 'commerce')
  assert.equal(game.goalTime, null)
  assert.equal(game.x, 76)
  assert.equal(events.filter((e) => e === 'goal').length, 1)
})

test('a wasp rotor hits beyond the hull, cannot be stomped, and leaves room above', () => {
  for (const offset of [0, rotor.radius + 4, rotor.radius + 13]) {
    const game = new Run(
      undefined,
      stages.findIndex((s) => s.place === 'machines'),
    )
    const wasp = game.enemies[0]
    game.tick(0, false)
    game.support = undefined
    game.x = wasp.x + offset
    game.y = wasp.y - rotor.height - rotor.halfThickness - 6
    game.vy = 160
    game.tick(0, false)
    assert.equal(game.falls, 0)
    game.y = wasp.y - rotor.height - 1
    game.tick(0, false)
    assert.equal(game.falls, offset > rotor.radius + 9 ? 0 : 1)
    assert.ok(!wasp.dead)
  }
})

test('one timed fire pickup can beat two or three defenders with separate kicks and keep all 13 biscuits', () => {
  for (const kicks of [
    [1190, 1350],
    [1190, 1350, 1490],
  ]) {
    const events: GameEvent[] = []
    const game = new Run((e) => events.push(e), beaujoire)
    const jumps = [239, 476, 727, 967, 1215, 1457, 1697, 1947, 2130]
    let next = 0
    for (let i = 0; i < 16 / dt && game.onPitch; i++) {
      if (game.x >= jumps[0]) {
        game.jump()
        jumps.shift()
      }
      if (game.x >= kicks[next]) {
        game.action()
        next++
      }
      game.tick(1, true)
    }
    assert.equal(game.stage.place, 'commerce')
    assert.equal(game.score, 13)
    assert.equal(game.falls, 0)
    assert.equal(game.fireReady, false)
    assert.equal(game.fireballs.length, 0)
    assert.equal(events.filter((e) => e === 'ignite').length, 1)
    assert.deepEqual(
      events.filter((e) => e === 'fireKick' || e === 'blast'),
      kicks.flatMap(() => ['fireKick', 'blast']),
    )
    assert.ok(!events.includes('block') && !events.includes('kick'))
  }
})

function pickUpFire(game: Run) {
  const item = game.fireballs[0]
  game.x = item.x
  game.y = item.y + 15
  game.support = undefined
  game.tick(0, false)
  assert.ok(game.fireReady)
}

test('fire lasts 2.75 seconds, including rebounds, and a final kick stays hot in flight', () => {
  const game = new Run(undefined, beaujoire)
  pickUpFire(game)
  for (let i = 0; i < 2.75 / dt - 2; i++) game.tick(0, false)
  game.action()
  game.tick(0, false)
  assert.ok(game.shot?.fire && game.fireReady)
  game.tick(0, false)
  assert.equal(game.fireReady, false)
  for (let i = 0; i < 0.7 / dt; i++) game.tick(0, false)
  assert.equal(game.enemies.filter((e) => e.launched?.fire).length, 1)
  game.action()
  game.tick(0, false)
  assert.equal(game.shot?.fire, false)
})

test('fire rebounds off the first defender instead of scoring through him; a fall restores the pickup', () => {
  const game = new Run(undefined, beaujoire)
  pickUpFire(game)
  game.x = game.goalX - 280
  game.y = 0
  game.action()
  for (let i = 0; i < 0.12 / dt; i++) game.tick(1, false)
  assert.ok(game.enemies.at(-1)?.launched?.fire)
  assert.ok(game.shot?.rebound)
  assert.ok(game.x > game.goalX - 270)
  for (let i = 0; i < 0.6 / dt; i++) game.tick(0, false)
  assert.equal(game.goalTime, null)
  assert.equal(game.shot, undefined)
  assert.equal(game.fireReady, true)
  game.fall()
  for (let i = 0; i < 1 / dt; i++) game.tick(0, false)
  assert.ok(!game.fireReady && !game.fireballs[0].taken)
})

test('a parried ball bounces behind the shooter and stays loose until chased down', () => {
  const events: GameEvent[] = []
  const game = new Run((e) => events.push(e), beaujoire)
  game.x = game.goalX - 135
  game.clock = 1.6
  const from = game.x
  game.action()
  for (let i = 0; i < 0.44 / dt; i++) game.tick(0, false)
  assert.ok(game.shot?.clearance && game.shot.y < -32)
  assert.ok(!game.keeper.ready && game.keeper.dive > 0)
  for (let i = 0; i < 2 / dt; i++) {
    game.action()
    game.tick(0, false)
  }
  assert.equal(game.x, from)
  assert.ok(game.shot.x < from - 60)
  assert.equal(game.shot.y, -10)
  assert.equal(game.goalTime, null)
  assert.ok(game.keeper.ready)
  assert.deepEqual(
    events.filter((e) => e === 'kick' || e === 'save'),
    ['kick', 'save'],
  )
  for (let i = 0; i < 1 / dt && game.shot; i++) game.tick(-1, false)
  assert.equal(game.shot, undefined)
  assert.equal(game.lives, 3)
})

test('a dribble can be stopped, but a quick recovery beats the keeper before he gets up', () => {
  for (let lineup = 0; lineup < 12; lineup++) {
    const events: GameEvent[] = []
    const game = new Run((e) => events.push(e), beaujoire, lineup)
    game.x = game.goalX - 116
    for (let i = 0; i < 0.8 / dt; i++) game.tick(1, false)
    assert.ok(game.shot?.clearance)
    assert.equal(game.goalTime, null)
    for (let i = 0; i < 1 / dt && game.shot; i++) game.tick(-1, false)
    assert.equal(game.shot, undefined)
    game.action()
    for (let i = 0; i < 0.4 / dt; i++) game.tick(1, false)
    assert.deepEqual(
      events.filter((e) => e === 'save' || e === 'goal'),
      ['save', 'goal'],
    )
    assert.equal(game.lives, 3)
  }
})

test('a high volley dips under the crossbar even against a standing keeper', () => {
  const game = new Run(undefined, beaujoire)
  game.x = game.goalX - 135
  game.clock = 1.4
  game.jump()
  for (let i = 0; i < 0.4 / dt; i++) game.tick(0, true)
  assert.ok(game.y < -70)
  game.action()
  for (let i = 0; i < 0.3 / dt; i++) game.tick(0, true)
  assert.notEqual(game.goalTime, null)
  assert.ok(game.goalFrom.y >= -61 && game.goalFrom.y < -50)
})

test('a distant defender blocks the ball and stays up after it returns', () => {
  const beach = new Run()
  beach.action()
  beach.tick(0, false)
  assert.equal(beach.shot, undefined)
  const events: GameEvent[] = []
  const game = new Run(
    (e) => events.push(e),
    stages.findIndex((s) => s.place === 'beaujoire'),
  )
  game.action()
  game.tick(-1, false)
  assert.equal(game.shot?.direction, -1)
  for (let i = 0; i < 1 / dt; i++) game.tick(0, false)
  assert.equal(game.shot, undefined)
  assert.ok(game.enemies.every((e) => !e.dead))
  game.action()
  game.tick(1, false)
  for (let i = 0; i < 1 / dt; i++) game.tick(0, false)
  assert.equal(events.filter((e) => e === 'block').length, 1)
  assert.ok(game.enemies.every((e) => !e.dead))
  assert.equal(game.shot, undefined)
})

test('springs record their own contact time without delaying takeoff', () => {
  const game = new Run(undefined, 5)
  for (const [x, y] of game.stage.springs!) {
    game.x = x
    game.y = y
    game.vy = 0
    game.tick(0, false)
    assert.deepEqual(game.lastSpring, { x, y, time: game.clock })
    assert.equal(game.vy, -550)
    game.tick(0, false)
    assert.ok(game.y < y)
  }
  game.enter(0)
  assert.equal(game.lastSpring, undefined)
})

test('a salt mound gives way and resets after a fall', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'guerande'),
  )
  const p = game.platforms.find((p) => p.type === 'salt')!
  game.x = p.x + 20
  game.y = p.y
  game.tick(0, false)
  assert.equal(game.support, p)
  for (let n = 0; n < 0.3 / dt; n++) game.tick(0, false)
  assert.equal(game.support, p)
  const crown = p.y
  for (let n = 0; n < 0.12 / dt; n++) game.tick(0, false)
  assert.equal(game.support, undefined)
  assert.ok(game.y > crown)
  assert.equal(p.y, crown, 'the mound stays anchored while its top crumbles')
  for (let n = 0; n < 1 / dt; n++) game.tick(0, false)
  assert.equal(game.falls, 1)
  assert.equal(game.platforms.find((p) => p.type === 'salt')!.crackedAt, undefined)
})

test('foam warns without damage, but the following wave can knock the player down', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'brevin'),
  )
  game.clock = 2.2
  const wave = game.waves[0]
  assert.ok(wave.warning)
  game.x = wave.x
  game.y = wave.y
  game.tick(0, false)
  assert.equal(game.falls, 0)
  for (let n = 0; n < 0.45 / dt; n++) game.tick(0, false)
  assert.equal(game.falls, 1)
})

test('reaching the gate cannot bypass the count; a lost life restores the duel, not the whole stage', () => {
  const game = new Run(undefined, stages.length - 1)
  game.x = game.stage.end
  game.score = total
  game.items.forEach((b) => (b.taken = true))
  for (let i = 0; i < 5 / dt && !game.falls; i++) game.tick(1, false)
  assert.equal(game.falls, 1)
  assert.ok(!game.finished)
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.equal(game.x, courtyard.left)
  assert.equal(game.score, total)
  assert.equal(game.remaining, 0)
  for (let i = 0; i < 7 / dt && !game.count?.hits; i++) fight(game, true)
  assert.equal(game.count?.hits, 1)
  assert.equal(game.shards.length, 0)
  for (let i = 0; i < 6 / dt && game.falls === 1; i++) game.tick(0, false)
  assert.equal(game.falls, 2)
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.equal(game.count?.hits, 0)
  assert.equal(game.crystals.length, 0)
  assert.equal(game.saltPower, 0)
  for (let i = 0; i < 7 / dt; i++) game.tick(0, false)
  assert.ok(game.gameOver)
  game.retry()
  assert.equal(game.score, total - 13)
  assert.equal(game.count, undefined)
  assert.equal(game.remaining, 13)
  assert.equal(game.lives, 3)
})

test('missed openings replenish the salt and a volley can never skip a phase', () => {
  const events: GameEvent[] = []
  const game = new Run((e) => events.push(e), stages.length - 1)
  game.x = courtyard.left + 79
  for (let i = 0; i < 36 / dt && !game.finished; i++) {
    const b = game.count
    if (b && events.filter((e) => e === 'open').length >= 2) fight(game, true)
    else {
      if (b?.waves.some((x) => x > game.x && x - game.x < 62)) game.jump()
      if (game.saltPower && game.face === -1) game.action()
      game.tick(-Number(!!game.saltPower), true)
    }
  }
  assert.equal(game.falls, 0)
  assert.ok(game.finished)
  assert.equal(events.filter((e) => e === 'open').length, 4)
  assert.equal(events.filter((e) => e === 'rush').length, 2)
  assert.equal(events.filter((e) => e === 'cast').length, 4)
  assert.equal(events.filter((e) => e === 'breakArmor').length, 2)
  assert.equal(events.filter((e) => e === 'blast').length, 1)
  assert.ok(events.filter((e) => e === 'launch').length > 6)
})

test('the three phases allow a range of jump timings, on foot or with salt', () => {
  for (const salt of [false, true])
    for (let lead = 48; lead <= 88; lead += 2) {
      const game = new Run(undefined, stages.length - 1)
      game.x = courtyard.left
      game.tick(0, false)
      for (let i = 0; i < 25 / dt && !game.finished && !game.falls; i++) fight(game, salt, lead)
      assert.ok(game.finished, `salt=${salt}, lead=${lead}`)
    }
})

test('both rescues require victory and only 132 biscuits earn the secret ending', () => {
  for (const score of [total - 1, total]) {
    const events: GameEvent[] = []
    const game = new Run((e) => events.push(e), stages.length - 1)
    assert.equal(game.stage.place, 'castle')
    game.x = courtyard.left
    game.score = score
    game.tick(0, false)
    for (let i = 0; i < 26 / dt && !game.finished; i++) fight(game, true)
    assert.equal(game.count?.pose, 'gone')
    assert.ok(game.finished)
    assert.equal(game.perfect, score === total)
    assert.equal(events.filter((e) => e === 'win').length, 1)
  }
})

test('a rising container catches falling feet and carries them through a full cycle', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'nazaire'),
  )
  game.clock = 1.3
  game.tick(0, false)
  const p = game.platforms.find((p) => p.lift)!
  game.support = undefined
  game.x = p.x + p.w / 2
  game.y = p.y - 0.25
  game.vy = 160
  const feet = game.y
  game.tick(0, false)
  assert.ok(p.y < feet, 'the roof moved past the previous foot position')
  assert.equal(game.support, p)
  for (let i = 0; i < 3 / dt; i++) {
    game.tick(0, false)
    assert.equal(game.support, p)
    assert.equal(game.y, p.y)
  }
  game.jump()
  game.tick(0, true)
  assert.ok(game.y < p.y)
})

test('a descending container cannot catch a player who started below the roof', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'nazaire'),
  )
  game.tick(0, false)
  const p = game.platforms.find((p) => p.lift)!
  game.support = undefined
  game.x = p.x + p.w / 2
  game.y = p.y + 0.25
  game.vy = 160
  game.tick(0, false)
  assert.equal(game.support, undefined)
})

test('a short landing on the first worm’s body bounces instead of losing a heart', () => {
  const game = new Run()
  for (let i = 0; i < 60 && game.x < 119; i++) game.tick(1, true)
  game.jump()
  for (let i = 0; i < 120 && !game.enemies[0].dead && !game.falls; i++) game.tick(1, true)
  assert.equal(game.lives, 3)
  assert.ok(game.enemies[0].dead)
  assert.ok(game.vy < 0)
})

test('both ends of either sand worm can be stomped down to the last airborne tick', () => {
  for (const index of [0, 1])
    for (const offset of [-24, -12, 0, 12, 24])
      for (const height of [2, 7, 13, 16]) {
        const game = new Run()
        const worm = game.enemies.filter((e) => e.kind === 'worm')[index]
        game.tick(0, false)
        game.support = undefined
        game.x = worm.x + offset
        game.y = worm.y - height
        game.vy = 360
        game.tick(0, true)
        assert.ok(
          worm.dead && game.vy < 0 && !game.support,
          `worm=${index}, offset=${offset}, height=${height}`,
        )
        assert.equal(game.lives, 3)
      }
})

test('sand worms stay on the sand, gulls dive, and both can be stomped', () => {
  for (const kind of ['worm', 'gull']) {
    const game = new Run()
    const enemy = game.enemies.find((e) => e.kind === kind)!
    const heights = new Set<number>()
    for (let i = 0; i < 3 / dt; i++) {
      game.tick(0, false)
      heights.add(Math.round(enemy.y))
    }
    assert.equal(heights.size === 1, kind === 'worm')
    game.support = undefined
    game.x = enemy.x
    game.y = enemy.y - 21
    game.vy = 320
    game.tick(0, false)
    assert.ok(enemy.dead)
    assert.ok(game.vy < 0)
    assert.equal(game.falls, 0)
  }
})

test('both Guérande shrimp swim below the channel, leap and dive back in', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'guerande'),
  )
  const shrimp = game.enemies.filter((e) => e.kind === 'shrimp')
  assert.equal(shrimp.length, 2)
  const cycles = shrimp.map(() => ({ under: 0, jumps: 0, airborne: false }))
  for (let i = 0; i < 5 / dt; i++) {
    game.tick(0, false)
    shrimp.forEach((e, j) => {
      const cycle = cycles[j]
      if (e.y < 0) cycle.airborne = true
      if (e.y >= channelY + 21) {
        cycle.under++
        if (cycle.airborne) cycle.jumps++
        cycle.airborne = false
      }
    })
  }
  for (const cycle of cycles) {
    assert.ok(cycle.under > 2 / dt, 'mostly swimming, not hovering')
    assert.ok(cycle.jumps >= 2)
  }
})

test('Saint-Nazaire: leave the liner once, then cross the bridge to Saint-Brevin', () => {
  const events: GameEvent[] = []
  const game = new Run(
    (e) => events.push(e),
    stages.findIndex((s) => s.place === 'nazaire'),
  )
  assert.equal(game.support?.type, 'dock')
  for (let i = 0; i < 80; i++) game.tick(1, false)
  assert.ok(game.x > 150)
  assert.equal(events.filter((e) => e === 'horn').length, 1)
  game.fall()
  for (let i = 0; i < 130; i++) game.tick(1, false)
  assert.equal(events.filter((e) => e === 'horn').length, 1)
  game.x = game.stage.end - 44
  game.support = game.platforms.at(-1)
  for (let i = 0; i < 60 && !game.passage; i++) game.tick(1, false)
  assert.equal(game.passage?.kind, 'bridge')
  const elapsed = game.elapsed,
    x = game.x
  for (let i = 0; i < passageDuration.bridge / dt - 2; i++) {
    game.jump()
    game.tick(-1, true)
  }
  assert.equal(game.x, x)
  assert.equal(game.elapsed, elapsed)
  assert.equal(game.stage.place, 'nazaire')
  for (let i = 0; i < 4; i++) game.tick(0, false)
  assert.equal(game.stage.place, 'brevin')
  assert.equal(game.passage, undefined)
  assert.deepEqual(
    events.filter((e) => ['horn', 'bridge', 'enter'].includes(e)),
    ['enter', 'horn', 'bridge', 'enter'],
  )
})

test('Biclown stays parked until action, honks on the move and resets after a fall', () => {
  const events: GameEvent[] = []
  const game = new Run(
    (e) => events.push(e),
    stages.findIndex((s) => s.place === 'commerce'),
  )
  const { pickup, dropoff } = game.stage.biclown!
  game.checkpoint = true
  game.spawn()
  game.action()
  assert.equal(game.onBike, false)
  for (let n = 0; n < 100 && game.x < pickup + 12; n++) game.tick(1, false)
  assert.equal(game.bikeDock, pickup)
  game.action()
  assert.ok(game.onBike)
  for (let n = 0; n < 40; n++) game.tick(1, false)
  assert.ok(game.vx > 200)
  game.action()
  assert.ok(game.onBike)
  game.x = dropoff
  game.tick(0, false)
  assert.ok(game.onBike)
  game.action()
  assert.equal(game.bikeDock, dropoff)
  assert.equal(events.filter((e) => e === 'bell').length, 2)
  assert.equal(events.filter((e) => e === 'honk').length, 1)
  game.action()
  assert.ok(game.onBike)
  game.fall()
  game.action()
  for (let n = 0; n < 1 / dt; n++) game.tick(0, false)
  assert.equal(game.x, game.stage.restart)
  assert.equal(game.bikeDock, pickup)
})

test('the Biclown horn scares only pigeons within 96 px of the horn at that instant', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'commerce'),
  )
  const lane = game.stage.biclown!
  game.checkpoint = true
  game.spawn()
  assert.equal(game.nearbyDock, undefined)
  game.x = lane.pickup - 52
  assert.equal(game.nearbyDock, lane.pickup)
  game.action()
  game.action()
  assert.ok(game.onBike)
  game.x = 2240
  game.tick(0, false)
  const [near, far, high] = game.enemies.filter((e) => e.kind === 'pigeon' && Math.abs(e.x - game.x) > 200)
  const cone = game.enemies.find((e) => e.kind === 'cone')!
  near.x = game.x + 23 + 96
  far.x = near.x + 1
  high.x = cone.x = game.x + 50
  near.y = far.y = -22
  high.y = -120
  game.action()
  assert.ok(near.fleeing && !far.fleeing && !high.fleeing && !cone.fleeing)
  assert.ok(game.enemies.filter((e) => e.start >= 2300 && e.start <= 2350).every((e) => e.fleeing))
  const y = near.y
  for (let i = 0; i < 0.3 / dt; i++) game.tick(1, false)
  assert.ok(near.y < y - 60)
  assert.equal(game.falls, 0)
  game.spawn()
  assert.ok(game.enemies.every((e) => !e.fleeing))
})

test('Commerce: on foot or on the Biclown, both riders can be cleared without contact', () => {
  for (const bike of [false, true])
    for (const offset of [-5, 0, 5]) {
      const game = new Run(
        undefined,
        stages.findIndex((s) => s.place === 'commerce'),
      )
      const lane = game.stage.biclown!
      game.checkpoint = true
      game.spawn()
      const jumps = (
        bike ? [1360, 1660, 1938, 2210, 2480, 2740, 3040] : [1380, 1695, 1974, 2242, 2516, 2770, 3060]
      ).map((x) => x + offset)
      for (let i = 0; i < 16 / dt && !game.falls && game.x < lane.dropoff; i++) {
        if (game.x >= jumps[0]) {
          game.jump()
          jumps.shift()
        }
        if (bike && !game.onBike && game.x >= lane.pickup) game.action()
        game.tick(1, true)
      }
      assert.ok(game.x >= lane.dropoff && game.falls === 0)
      assert.equal(game.onBike, bike)
      assert.equal(game.scooters.length, 2)
      assert.ok(game.scooters.every((r) => r.x < game.x && r.speed > 244))
      assert.ok(game.items.filter((b) => b.x >= lane.pickup && b.x < lane.dropoff).every((b) => b.taken))
    }
})

test('Commerce: riders ignore the horn and salt, landing on them costs a heart', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'commerce'),
  )
  game.checkpoint = true
  game.spawn()
  game.x = game.stage.biclown!.pickup
  game.action()
  assert.ok(game.onBike)
  const rider = game.scooters[0]
  game.x = rider.trigger
  for (let i = 0; i < 160 && rider.x > game.x + 85; i++) game.tick(0, false)
  const before = rider.x
  game.action()
  game.shards.push({ x: rider.x - 4, y: -15, vx: 560, vy: 0, ticks: 1 })
  game.tick(0, false)
  assert.equal(game.shards.length, 1)
  assert.equal(rider.x, before - rider.speed * dt)
  game.support = undefined
  game.x = rider.x
  game.y = -46
  game.vy = 280
  game.tick(0, false)
  assert.equal(game.lives, 2)
  assert.ok(game.vy > 0)
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.equal(game.x, game.stage.restart)
  assert.ok(game.scooters.every((r) => r.x === r.from))
})

test('the LU cutters leave a walkable gap when raised and crush on contact', () => {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'lu'),
  )
  game.passage = undefined
  assert.equal(game.presses.length, 4)
  for (const [x, offset] of game.stage.presses!) {
    game.spawn()
    game.x = x
    game.clock = 1.5 - offset
    game.tick(0, false)
    assert.equal(game.wait, 0)
    game.clock = 2.5 - offset
    game.tick(0, false)
    assert.ok(game.wait > 0)
    game.lives = 3
  }
})

test('both knights thrust ahead, pull back when turning and leave their helmets exposed', () => {
  for (const index of [0, 1])
    for (const face of [-1, 1]) {
      for (const approach of ['front', 'behind', 'above', 'turn']) {
        const game = new Run(undefined, stages.length - 1)
        const guard = game.enemies.filter((e) => e.kind === 'guard')[index]
        // Let the actual patrol reach the intended pose before approaching.
        const turning = approach === 'turn'
        for (let i = 0; i < 4 / dt; i++) {
          game.tick(0, false)
          if (guard.facing === face && lanceReach(guard, game.clock) === (turning ? 24 : 50)) break
        }
        assert.equal(guard.facing, face)
        assert.equal(lanceReach(guard, game.clock), turning ? 24 : 50)
        game.x = guard.x + (approach === 'above' ? 0 : approach === 'behind' ? -46 : 46) * face
        game.support = undefined
        if (approach === 'above') {
          game.y = guard.y - 21
          game.vy = 300
        }
        game.tick(0, true)
        assert.equal(game.lives, approach === 'front' ? 2 : 3, approach)
        assert.equal(!!guard.dead, approach === 'above', approach)
        if (approach === 'above') assert.ok(game.vy < 0)
      }
    }
})

test('the new castle monsters cannot be stomped; spirits and serpents leave a safe opening', () => {
  for (const kind of ['serpent', 'specter', 'gargoyle']) {
    const game = new Run(undefined, stages.length - 1)
    const e = game.enemies.find((e) => e.kind === kind)!
    const heights = []
    for (let i = 0; i < 3 / dt; i++) {
      game.tick(0, false)
      heights.push(e.y)
    }
    if (kind !== 'gargoyle') assert.ok(Math.max(...heights) - Math.min(...heights) > 120)
    game.x = e.x
    game.y = e.y - (kind === 'serpent' ? 18 : 37)
    game.support = undefined
    game.vy = 600
    game.tick(0, true)
    assert.ok(!e.dead && game.lives === 2, kind)
  }
})

test('three lives per stage, final fall freezes the run, retry resets only the current stage', () => {
  const game = new Run()
  game.score = 14
  game.enter(1)
  game.items[0].taken = true
  game.score++
  game.checkpoint = true
  for (const left of [2, 1, 0]) {
    game.fall()
    game.fall()
    assert.equal(game.lives, left)
    assert.equal(game.gameOver, false)
    for (let i = 0; i < 0.6 / dt; i++) game.tick(0, false)
    assert.equal(game.gameOver, left === 0)
    assert.equal(game.score, 15)
    if (left) assert.equal(game.x, game.stage.restart)
  }
  const elapsed = game.elapsed
  game.tick(1, true)
  assert.equal(game.elapsed, elapsed)
  game.retry()
  assert.equal(game.index, 1)
  assert.equal(game.lives, 3)
  assert.equal(game.checkpoint, false)
  assert.equal(game.score, 14)
  assert.equal(game.remaining, 14)
  assert.equal(game.falls, 3)
  assert.equal(game.elapsed, elapsed)
  game.fall()
  game.enter(2)
  assert.equal(game.lives, 3)
})

test('spikes cost a life even when descending with an active crystal', () => {
  for (const kind of ['crab', 'gear', 'roller']) {
    const game = new Run(
      undefined,
      stages.findIndex((s) => s.crystals && s.enemies.some(([k]) => k === kind)),
    )
    for (let i = 0; game.passage && i < 6 / dt; i++) game.tick(0, false)
    const e = game.enemies.find((e) => e.kind === kind)!
    const pickup = game.crystals[0]
    game.x = pickup.x
    game.y = pickup.y + 15
    game.tick(0, false)
    assert.ok(game.saltPower > 0)
    game.support = undefined
    game.x = e.x
    game.y = e.y - 32
    game.vy = 220
    game.tick(0, false)
    assert.equal(game.lives, 2, kind)
    assert.ok(!e.dead)
  }
})

function saltGun() {
  const game = new Run(
    undefined,
    stages.findIndex((s) => s.place === 'guerande'),
  )
  game.x = game.crystals[0].x
  game.tick(0, false)
  assert.equal(game.saltPower, 1)
  return game
}

test('the first salt gun is in Guérande, not on the beach', () => {
  const beach = new Run()
  assert.equal(beach.crystals.length, 0)
  beach.action()
  assert.equal(beach.shards.length, 0)
  const game = saltGun()
  assert.equal(game.score, 0)
  game.action()
  for (let i = 0; i < 30; i++) game.tick(0, false)
  assert.ok(game.enemies.find((e) => e.kind === 'crab')!.dead)
})

test('a salt volley fans out around a straight centre even if the player jumps and turns', () => {
  const game = saltGun()
  game.enemies = []
  // Shoot from the edge, so the two lower grains start over the gap.
  game.x = 1958
  game.platforms = [game.support!]
  game.action()
  const first = game.shards[0]
  const origin = game.x + saltMuzzle.x
  assert.equal(first.x, origin)
  assert.equal(first.y, game.y + saltMuzzle.y)
  game.jump()
  for (let i = 0; i < 21; i++) game.tick(-1, true)
  game.action()
  assert.equal(game.shards.length, 10)
  const second = game.shards[5],
    high = game.y + saltMuzzle.y
  assert.ok(high < first.y - 40)
  const left = game.x - saltMuzzle.x
  for (let i = 0; i < 25; i++) game.tick(1, true)
  assert.ok(Math.abs(first.x - origin - 46 * 560 * dt) < 1e-6)
  assert.ok(Math.abs(second.x - left + 25 * 560 * dt) < 1e-6)
  assert.equal(first.y, saltMuzzle.y)
  assert.equal(second.y, high)
  for (const [i, grain] of game.shards.entries()) {
    const right = i < 5
    const ticks = right ? 46 : 25
    assert.equal(Math.sign(grain.vx), right ? 1 : -1)
    assert.ok(Math.abs(grain.y - (right ? first.y : high) - grain.vy * ticks * dt) < 1e-6)
  }
  assert.deepEqual(
    game.shards
      .slice(0, 5)
      .map((g) => g.vy)
      .sort((a, b) => a - b),
    [-75, -36, 0, 36, 75],
  )
  for (let i = 0; i < 35; i++) game.tick(0, false)
  assert.equal(game.shards.length, 0)
})

test('the two low grains break on the bank while the others fly on', () => {
  const events: GameEvent[] = []
  const game = new Run(
    (e) => events.push(e),
    stages.findIndex((s) => s.place === 'guerande'),
  )
  game.x = game.crystals[0].x
  game.enemies = []
  game.tick(0, false)
  // Leave enough bank for the shallower grain to reach the ground.
  game.x = game.support!.x + 12
  game.action()
  for (let i = 0; i < 52; i++) game.tick(0, false)
  assert.equal(events.filter((e) => e === 'launch').length, 1)
  assert.equal(events.filter((e) => e === 'saltDust').length, 2)
  assert.equal(game.shards.length, 3)
  assert.ok(game.shards.every((g) => g.vy <= 0))
})

test('a single volley hits separate heights but leaves an enemy outside the spread alone', () => {
  const game = saltGun()
  const [low, high] = game.enemies.filter((e) => e.kind === 'crab')
  const outside = game.enemies.find((e) => e.kind === 'gull')!
  for (const [i, e] of [low, high, outside].entries()) {
    e.start = e.x = game.x + 215
    e.y = e.homeY = [0, -44, -100][i]
    e.range = 0
  }
  game.enemies = [outside, high, low]
  game.action()
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.ok(high.dead && low.dead && !outside.dead)
  assert.equal(game.shards.length, 0)
})

test('a moving enemy can enter the line of fire after launch', () => {
  const game = saltGun()
  const crab = game.enemies.find((e) => e.kind === 'crab')!
  crab.x = crab.start = game.x + 160
  crab.range = 0
  crab.y = crab.homeY = -54
  game.action()
  for (let i = 0; i < 12; i++) game.tick(0, false)
  crab.y = crab.homeY = 0
  for (let i = 0; i < 30; i++) game.tick(0, false)
  assert.ok(crab.dead)
  for (let i = 0; i < 18; i++) game.tick(0, false)
  assert.equal(game.shards.length, 0)
})

test('an airborne salt shot can pass over the stunned count without curving down', () => {
  const game = new Run(undefined, stages.length - 1)
  game.x = courtyard.left + 79
  for (let i = 0; i < 7 / dt && !game.saltPower; i++) {
    if (game.count?.waves.some((x) => x > game.x && x - game.x < 62)) game.jump()
    game.tick(0, true)
  }
  assert.ok(game.saltPower && game.count?.vulnerable)
  game.jump()
  // Fire at the apex, high enough for even the lowest grain to pass over him.
  for (let i = 0; i < 63; i++) game.tick(0, true)
  game.action()
  const y = game.shards[0].y
  assert.ok(y < -game.count.height - 10)
  for (let i = 0; i < 60; i++) {
    assert.equal(game.shards[0].y, y)
    game.tick(0, true)
  }
  assert.equal(game.shards.length, 0)
  assert.equal(game.count.hits, 0)
  for (let i = 0; i < 10; i++) game.tick(0, false)
  game.action()
  for (let i = 0; i < 50; i++) game.tick(0, false)
  assert.equal(game.count.hits, 1)
})

test('the crabs keep separate patrols and a stationary volley cannot reach both', () => {
  for (const place of ['baule', 'guerande', 'navibus']) {
    const game = new Run(
      undefined,
      stages.findIndex((s) => s.place === place),
    )
    const [first, second] = game.enemies.filter((e) => e.kind === 'crab')
    const bank = game.platforms.find((p) => p.x <= first.start && first.start < p.x + p.w)!
    assert.ok(second.start - second.range > bank.x + bank.w, place)
    assert.ok(second.start - second.range > first.start + first.range + 310, place)
    if (place === 'baule') continue
    game.x = game.crystals[0].x
    game.y = first.y
    game.tick(0, false)
    assert.ok(game.saltPower)
    for (let i = 0; i < 120; i++) {
      game.action()
      game.tick(0, false)
    }
    assert.ok(first.dead && !second.dead, place)
  }
})

test('a single pickup allows repeated shots and expires after exactly three seconds of play', () => {
  const game = saltGun()
  game.enemies = []
  game.action()
  game.action()
  assert.equal(game.shards.length, 5)
  for (let i = 0; i < 30; i++) game.tick(0, false)
  game.action()
  assert.equal(game.shards.filter((g) => g.ticks === 0).length, 5)
  for (let i = 30; i < 3 / dt - 1; i++) game.tick(0, false)
  assert.ok(game.saltPower > 0)
  game.tick(0, false)
  assert.equal(game.saltPower, 0)
  game.action()
  assert.equal(game.shards.length, 0)
})

test('two shots can land independently after the gun disappears', () => {
  const game = saltGun()
  game.enemies = game.enemies.filter((e) => e.kind === 'crab')
  game.enemies.forEach((e, i) => {
    e.start = e.x = game.x + 180 + 65 * i
    e.range = 0
  })
  for (let i = 0; i < 3 / dt - 26; i++) game.tick(0, false)
  game.action()
  for (let i = 0; i < 21; i++) game.tick(0, false)
  game.action()
  assert.equal(game.shards.filter((g) => g.vy === 0).length, 2)
  for (let i = 0; i < 5; i++) game.tick(0, false)
  assert.equal(game.saltPower, 0)
  assert.equal(game.shards.filter((g) => g.vy === 0).length, 2)
  for (let i = 0; i < 60; i++) game.tick(0, false)
  assert.equal(game.enemies.filter((e) => e.dead).length, 2)
})

test('a fall restores the pickup and stage changes clear active shots', () => {
  const game = saltGun()
  game.action()
  game.fall()
  for (let i = 0; i < 0.5 / dt; i++) game.tick(0, false)
  assert.equal(game.saltPower, 0)
  assert.equal(game.shards.length, 0)
  assert.ok(!game.crystals[0].taken)
  game.x = game.crystals[0].x
  game.tick(0, false)
  game.action()
  assert.equal(game.shards.length, 5)
  game.enter(game.index + 1)
  assert.equal(game.shards.length, 0)
  assert.equal(game.saltPower, 0)
})

test('all five fish mostly swim submerged and come back down head first', () => {
  let count = 0
  for (const place of ['brevin', 'navibus']) {
    const run = new Run(
      undefined,
      stages.findIndex((s) => s.place === place),
    )
    const swimmers = run.enemies
      .filter((e) => e.kind === 'fish')
      .map((e) => ({ e, under: 0, leaps: 0, airborne: false, facing: 0, rising: false, diving: false }))
    count += swimmers.length
    const ticks = 30 / dt
    for (let i = 0; i < ticks; i++) {
      run.tick(0, false)
      for (const stats of swimmers) {
        const e = stats.e
        if (e.y >= channelY + 30) stats.under++
        if (e.y < channelY) {
          if (!stats.airborne) {
            stats.airborne = true
            stats.facing = e.facing
            stats.leaps++
          }
          assert.equal(e.facing, stats.facing)
          if ((e.tilt ?? 0) < -0.4) stats.rising = true
          if ((e.tilt ?? 0) > 0.4) stats.diving = true
        } else stats.airborne = false
      }
    }
    for (const s of swimmers) {
      assert.ok(s.under / ticks > 0.67)
      assert.ok(s.leaps >= 9 && s.leaps <= 12)
      assert.ok(s.rising && s.diving)
    }
  }
  assert.equal(count, 5)
})
