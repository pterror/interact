import { describe, expect, test } from 'bun:test'

import { rebinding } from '../src/rebinding.js'
import { SYNTAX, bind, run } from './test-input.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { Override, RebindingInput } from '../src/rebinding.js' */

const DEFAULTS = [
  bind('open', { keys: ['$mod+o'], mouse: ['$mod+click'] }),
  bind('save', { keys: ['$mod+s'] }),
  bind('close', { keys: ['$mod+w'] }),
]

/**
 * Rebinding over the defaults, driven by edits
 * @param {readonly Override[]} [overrides] - The overrides kept before
 * @returns {Readonly<{ send: (input: RebindingInput) => readonly unknown[], state: () => ReturnType<typeof rebinding.init<string>>[0] }>} The run
 */
function edits(overrides = []) {
  let [state] = rebinding.init({ defaults: DEFAULTS, overrides, syntax: SYNTAX })
  return {
    send(input) {
      const [next, effects] = rebinding.step(state, input)
      state = next
      return effects
    },
    state: () => state,
  }
}

describe('rebinding', () => {
  test('puts a binding in a slot, in place of one or added, keeping only what differs', () => {
    const it = edits()
    expect(it.send({ binding: '$mod+p', field: 'keys', id: 'open', index: 0, type: 'put' })).toEqual([
      { overrides: [{ bindings: ['$mod+p'], field: 'keys', id: 'open' }], type: 'keep' },
    ])
    it.send({ binding: '$mod+shift+o', field: 'keys', id: 'open', index: null, type: 'put' })
    expect(rebinding.bindings(it.state()).at(0)).toEqual(
      bind('open', { keys: ['$mod+p', '$mod+shift+o'], mouse: ['$mod+click'] }),
    )
    expect(rebinding.changed(it.state(), 'open')).toBe(true)
    expect(rebinding.changed(it.state(), 'save')).toBe(false)
  })

  test('drops an override that comes back to the defaults', () => {
    const it = edits()
    it.send({ binding: '$mod+p', field: 'keys', id: 'open', index: 0, type: 'put' })
    it.send({ binding: '$mod+o', field: 'keys', id: 'open', index: 0, type: 'put' })
    expect([rebinding.overrides(it.state()), rebinding.changed(it.state(), 'open')]).toEqual([[], false])
  })

  test('takes a binding away', () => {
    const it = edits()
    it.send({ field: 'mouse', id: 'open', index: 0, type: 'remove' })
    expect(rebinding.overrides(it.state())).toEqual([{ bindings: [], field: 'mouse', id: 'open' }])
  })

  test("puts a binding in place of another binding's same one", () => {
    const it = edits()
    it.send({ binding: 'Ctrl + S', field: 'keys', from: 'save', id: 'close', index: 0, type: 'replace' })
    expect(rebinding.bindings(it.state()).map((each) => each.keys)).toEqual([['$mod+o'], [], ['Ctrl + S']])
  })

  test('resets one binding or all, keeping nothing when nothing changes', () => {
    const it = edits()
    it.send({ binding: 'x', field: 'keys', id: 'open', index: null, type: 'put' })
    it.send({ binding: 'y', field: 'keys', id: 'save', index: null, type: 'put' })
    it.send({ id: 'open', type: 'reset' })
    expect(rebinding.overrides(it.state())).toEqual([{ bindings: ['$mod+s', 'y'], field: 'keys', id: 'save' }])
    expect(it.send({ id: 'open', type: 'reset' })).toEqual([])
    it.send({ type: 'resetAll' })
    expect(rebinding.overrides(it.state())).toEqual([])
    expect(it.send({ type: 'resetAll' })).toEqual([])
  })

  test('takes overrides loaded from elsewhere, ignoring bindings the defaults lack', () => {
    const it = edits()
    const loaded = [
      { bindings: ['a'], field: /** @type {const} */ ('keys'), id: 'nonexistent' },
      { bindings: ['$mod+p'], field: /** @type {const} */ ('keys'), id: 'open' },
    ]
    expect(it.send({ overrides: loaded, type: 'loaded' })).toEqual([])
    expect(rebinding.bindings(it.state()).map((each) => each.id)).toEqual(['open', 'save', 'close'])
    expect(rebinding.bindings(it.state()).at(0)?.keys).toEqual(['$mod+p'])
    expect(rebinding.changed(it.state(), 'nonexistent')).toBe(false)
  })

  test('edits nothing for a binding the defaults lack', () => {
    const it = edits()
    expect(it.send({ binding: 'x', field: 'keys', id: 'nonexistent', index: null, type: 'put' })).toEqual([])
  })
})

describe('conflict', () => {
  test('finds the other binding a string is already bound to', () => {
    const { state } = edits()
    expect(rebinding.conflict(state(), 'keys', '$mod+k', '')).toBe(null)
    expect(rebinding.conflict(state(), 'keys', '$mod+s', '')).toBe('save')
    expect(rebinding.conflict(state(), 'mouse', '$mod+click', '')).toBe('open')
    expect(rebinding.conflict(state(), 'keys', '$mod+s', 'save')).toBe(null)
  })

  test('compares bindings by how they trigger', () => {
    const { state } = edits()
    expect(rebinding.conflict(state(), 'keys', 'Ctrl + S', '')).toBe('save')
    expect(rebinding.conflict(state(), 'keys', 'ctrl+banana', '')).toBe(null)
  })

  test('tells releases and steps from a press', () => {
    let [state] = rebinding.init({
      defaults: [bind('press', { keys: ['k', 'g i'], mouse: ['middle'] }), bind('release', { keys: ['j:up'] })],
      overrides: [],
      syntax: SYNTAX,
    })
    expect(rebinding.conflict(state, 'keys', 'k:up', '')).toBe(null)
    expect(rebinding.conflict(state, 'mouse', 'middle:up', '')).toBe(null)
    expect(rebinding.conflict(state, 'keys', 'K', '')).toBe('press')
    expect(rebinding.conflict(state, 'keys', 'g', '')).toBe(null)
    expect(rebinding.conflict(state, 'keys', 'G  I', '')).toBe('press')
    expect(rebinding.conflict(state, 'keys', 'J:UP', '')).toBe('release')
    ;[state] = rebinding.step(state, { binding: 'x', field: 'keys', id: 'press', index: 0, type: 'put' })
    expect(rebinding.conflict(state, 'keys', 'k', '')).toBe(null)
  })
})

describe('rebinding a widget', () => {
  test("rebinds the listbox's next to j, and the bindings follow", () => {
    const defaults = [bind('next', { keys: ['ArrowDown'] }), bind('previous', { keys: ['ArrowUp'] })]
    let [state] = rebinding.init({ defaults, overrides: [], syntax: SYNTAX })
    ;[state] = rebinding.step(state, { binding: 'j', field: 'keys', id: 'next', index: 0, type: 'put' })
    const keys = run([{ bindings: rebinding.bindings(state), scope: 'listbox' }])
    const where = { path: [{ conditions: [], modal: false, scope: 'listbox' }], text: false }
    keys.tap('ArrowDown', { code: 'ArrowDown', where })
    keys.tap('j', { where })
    expect(keys.ran).toEqual(['next:press'])
  })
})

describe('rebinding is pure (C2)', () => {
  test('step and readers', () => {
    checkPure(
      rebinding,
      () => rebinding.init({ defaults: DEFAULTS, overrides: [], syntax: SYNTAX }),
      (draw) => {
        const id = pick(draw, ['open', 'save', 'close', 'other'])
        const field = pick(draw, /** @type {const} */ (['keys', 'mouse', 'pad']))
        const binding = pick(draw, ['$mod+s', 'x', 'ctrl+s', 'click', 'a'])
        const index = draw() < 0.5 ? null : below(draw, 2)
        /** @type {readonly RebindingInput[]} */
        const inputs = [
          { binding, field, id, index, type: 'put' },
          { field, id, index: below(draw, 2), type: 'remove' },
          { binding, field, from: pick(draw, ['open', 'save']), id, index, type: 'replace' },
          { id, type: 'reset' },
          { type: 'resetAll' },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        bindings: rebinding.bindings(state),
        changed: rebinding.changed(state, 'open'),
        conflict: rebinding.conflict(state, 'keys', 'x', ''),
        overrides: rebinding.overrides(state),
      }),
      { inputs: 30, runs: 40 },
    )
  })
})
