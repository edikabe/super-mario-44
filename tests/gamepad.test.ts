import { test } from 'node:test'
import assert from 'node:assert/strict'
import { Controller, labels, readPad, type Pad } from '../src/gamepad.ts'

function pad(buttons: number[] = [], axes = [0, 0], id = 'Xbox Wireless Controller', index = 0): Pad {
  return {
    id,
    index,
    connected: true,
    axes,
    buttons: Array.from({ length: 17 }, (_, i) => ({ pressed: buttons.includes(i) })),
  }
}

test('stick deadzone, D-pad priority and standard physical buttons', () => {
  assert.equal(readPad(pad([], [-0.18, 0.25])).axis, 0)
  assert.equal(readPad(pad([], [-0.82, 0])).axis, -1)
  assert.equal(readPad(pad([15], [-1, 0])).axis, 1)
  assert.equal(readPad(pad([14], [1, 0])).axis, -1)
  assert.ok(readPad(pad([0])).jump)
  assert.ok(readPad(pad([1])).action)
  assert.ok(readPad(pad([9])).start)
  assert.ok(readPad(pad([8])).sound)
  assert.ok(readPad(pad([13])).down)
  assert.ok(readPad(pad([], [0, -0.8])).up)
})

test('buttons emit only once per press, with independent held state', () => {
  const c = new Controller()
  const input = [null, pad([0, 9, 13])]
  assert.ok(c.poll(input).jump)
  const held = c.poll(input)
  assert.ok(held.held && !held.jump && !held.start && !held.down)
  assert.equal(c.poll([pad()]).held, false)
  assert.ok(c.poll(input).start)
})

test('controller selection, hotplug, lost once, sparse devices', () => {
  const c = new Controller()
  const second = pad([1], [0, 0], 'DualSense Wireless Controller', 1)
  assert.equal(c.poll([pad(), second]).id, second.id)
  assert.equal(c.poll([pad(), null]).lost, true)
  assert.equal(c.poll([pad(), null]).lost, false)
  assert.equal(c.poll([]).axis, 0)
  assert.equal(c.poll([null]).lost, false)
  assert.ok(c.poll([{ ...second, buttons: [], axes: [] }]).id)
  assert.equal(c.poll([{ ...second, connected: false }]).held, false)
})

test('button hints track the controller family', () => {
  assert.equal(labels('Xbox Wireless Controller').start, 'Menu')
  assert.equal(labels('Wireless Controller (STANDARD GAMEPAD Vendor: 054c Product: 09cc)').start, 'Options')
  assert.equal(labels('Nintendo Switch Pro Controller').start, '+')
  assert.equal(labels('Generic USB').start, 'Start')
})

test('first press on discovery starts exactly once with any face button or Start', () => {
  for (const button of [0, 1, 2, 3, 9]) {
    const controller = new Controller()
    assert.equal(controller.poll([]).play, false)
    assert.equal(controller.poll([pad([button])]).play, true)
    assert.equal(controller.poll([pad([button])]).play, false)
    controller.poll([pad()])
    assert.equal(controller.poll([pad([button])]).play, true)
  }
  assert.equal(new Controller().poll([pad([8, 15])]).play, false)
})

test('square / X / Y shoots once without triggering jump', () => {
  const controller = new Controller()
  const first = controller.poll([pad([2])])
  assert.ok(first.action && !first.jump)
  assert.ok(!controller.poll([pad([2])]).action)
  controller.poll([pad()])
  assert.ok(controller.poll([pad([2])]).action)
  assert.equal(labels('DualSense').action, '○ / □')
  assert.equal(labels('Xbox').action, 'B / X')
  assert.equal(labels('Switch Pro').action, 'B / Y')
})

test('A jumps and B acts independently on Xbox and Nintendo, cross and circle on Sony', () => {
  for (const [id, jump, action] of [
    ['Xbox', 0, 1],
    ['Nintendo Switch Pro', 1, 0],
    ['DualSense', 0, 1],
  ] as const) {
    const c = new Controller()
    const poll = (...buttons: number[]) => c.poll([pad(buttons, [0, 0], id)])
    const first = poll(action)
    assert.ok(first.action && !first.jump && !first.held)
    const both = poll(action, jump)
    assert.ok(!both.action && both.jump && both.held)
    poll(jump)
    const again = poll(action, jump)
    assert.ok(again.action && !again.jump && again.held)
  }
})
