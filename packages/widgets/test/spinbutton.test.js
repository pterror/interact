import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { spinbuttonBindings, spinbuttonSyntax } from '../src/spinbutton-bindings.js'
import { PLAIN_SPINBUTTON, defaultSpinbutton, spinbutton } from '../src/spinbutton.js'

/** @import { Part, View } from '@pterror/interact-behavior/view' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */
/** @import { Spinbutton, SpinbuttonInput, SpinbuttonParams } from '../src/spinbutton.js' */

/** The field's part */
const FIELD = { item: null, part: 'field' }

/**
 * @param {Partial<SpinbuttonParams>} given - What differs from a quantity of 1, from 0 to 10, named Quantity
 * @returns {SpinbuttonParams} The parameters
 */
function paramsOf(given) {
  return {
    buttons: false,
    decreaseLabel: 'Decrease',
    disabled: false,
    increaseLabel: 'Increase',
    invalid: false,
    label: 'Quantity',
    max: 10,
    min: 0,
    page: 3,
    placeholder: null,
    readOnly: false,
    required: false,
    step: 1,
    value: 1,
    ...given,
  }
}

/**
 * @param {unknown} effect - An effect
 * @returns {effect is Readonly<{ op: Readonly<{ set: number | null }> }>} Whether it is a change to the number
 */
function isChange(effect) {
  if (typeof effect !== 'object' || effect === null || !('op' in effect)) {
    return false
  }
  const { op } = effect
  return typeof op === 'object' && op !== null && 'set' in op && (op.set === null || typeof op.set === 'number')
}

/**
 * @param {View} view - A view
 * @param {string} id - A part's id
 * @returns {Part} The part
 */
function partIn(view, id) {
  /**
   * @param {Part} one - A part
   * @returns {Part | null} The one with the id, in it
   */
  const find = (one) => {
    if (one.id === id) {
      return one
    }
    for (const content of one.content) {
      const found = 'part' in content ? find(content.part) : null
      if (found !== null) {
        return found
      }
    }
    return null
  }
  const found = find(view.root)
  if (found === null) {
    throw new Error(`No part ${id}`)
  }
  return found
}

/**
 * A spinbutton run with its bindings, focused
 * @param {SpinbuttonParams} params - Its parameters
 * @param {Spinbutton} widget - The spinbutton wired
 * @returns {Readonly<{
 *   field: () => Part,
 *   view: () => View,
 *   changes: () => readonly (number | null)[],
 *   input: (input: RendererInput) => void,
 *   send: (input: SpinbuttonInput) => void,
 *   params: (params: SpinbuttonParams) => void,
 *   type: (value: string) => void,
 *   key: (key: string) => void,
 *   press: (part: string) => void,
 * }>} The run
 */
function started(params, widget = defaultSpinbutton) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...spinbuttonSyntax, mac: false },
    tables: [spinbuttonBindings],
  })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget,
  })
  run.input({ part: FIELD, type: 'focused' })
  const view = () => {
    const last = views.at(-1)
    if (last === undefined) {
      throw new Error('No view drawn')
    }
    return last
  }
  const base = { alt: false, ctrl: false, meta: false, now: 0, repeat: false, shift: false }
  return {
    changes: () => effects.flatMap((effect) => (isChange(effect) ? [effect.op.set] : [])),
    field: () => partIn(view(), 'field'),
    input: (input) => {
      run.input(input)
    },
    key: (key) => {
      run.input({ ...base, code: key, key, type: 'keyDown' })
      run.input({ ...base, code: key, key, type: 'keyUp' })
    },
    press: (part) => {
      const pointer = { ...base, button: 0, item: null, kind: 'mouse', part, pointer: 1, x: 0, y: 0 }
      run.input({ ...pointer, phase: 'down', type: 'pointer' })
      run.input({ ...pointer, phase: 'up', type: 'pointer' })
    },
    params: (next) => {
      run.params(next)
      run.send({ params: next, type: 'params' })
    },
    send: (input) => {
      run.send(input)
    },
    type: (value) => {
      const selection = { direction: /** @type {const} */ ('none'), end: value.length, start: value.length }
      run.input({ composing: false, inputType: 'insertText', part: FIELD, selection, type: 'edited', value })
    },
    view,
  }
}

describe('the spinbutton', () => {
  test('is a field whose role is spinbutton, its number, bounds, name and states ARIA’s', () => {
    const run = started(paramsOf({ required: true }))
    const field = run.field()
    expect(field.role).toBe('spinbutton')
    expect(field.field?.value).toBe('1')
    expect(field.aria).toEqual({
      describedby: { outside: 'description' },
      invalid: false,
      label: 'Quantity',
      labelledby: { outside: 'label' },
      required: true,
      valuemax: 10,
      valuemin: 0,
      valuenow: 1,
      valuetext: null,
    })
    expect(run.view().focus).toEqual(FIELD)
  })

  test('Up Arrow increases the number, Down Arrow decreases it, each a change for the app', () => {
    const run = started(paramsOf({}))
    run.key('ArrowUp')
    run.key('ArrowUp')
    run.key('ArrowDown')
    expect(run.changes()).toEqual([2, 3, 2])
    expect(run.field().aria['valuenow']).toBe(2)
    expect(run.field().field?.value).toBe('2')
  })

  test('Page Up and Page Down move by a page, held to the bounds', () => {
    const run = started(paramsOf({ value: 8 }))
    run.key('PageUp')
    run.key('PageDown')
    run.key('PageDown')
    run.key('PageDown')
    run.key('PageDown')
    expect(run.changes()).toEqual([10, 7, 4, 1, 0])
  })

  test('Home goes to the minimum and End to the maximum; with no bound, they are the field’s own', () => {
    const run = started(paramsOf({ value: 4 }))
    run.key('End')
    run.key('Home')
    expect(run.changes()).toEqual([10, 0])
    const open = started(paramsOf({ max: null, min: null, value: 4 }))
    open.key('Home')
    open.key('End')
    expect(open.changes()).toEqual([])
    expect(open.field().aria).toMatchObject({ valuemax: null, valuemin: null })
    expect(open.field().states).toEqual({ disabled: false, invalid: false, maximum: false, minimum: false })
  })

  test('typed text is the field’s until committed: Enter makes it the number, on a step and in bounds', () => {
    const run = started(paramsOf({ step: 0.5 }))
    run.type('7.3')
    expect(run.changes()).toEqual([])
    expect(run.field().aria).toMatchObject({ invalid: true, valuenow: 7.3 })
    run.key('Enter')
    expect(run.changes()).toEqual([7.5])
    expect(run.field().field?.value).toBe('7.5')
    run.type('40')
    run.key('Enter')
    expect(run.changes()).toEqual([7.5, 10])
  })

  test('a move commits typed text and moves on from it; focus leaving commits it', () => {
    const run = started(paramsOf({}))
    run.type('5')
    run.key('ArrowUp')
    expect(run.changes()).toEqual([5, 6])
    run.type('3')
    run.input({ part: null, type: 'focused' })
    expect(run.changes()).toEqual([5, 6, 3])
  })

  test('text that reads as no number is invalid, and goes back to the number’s own when committed', () => {
    const run = started(paramsOf({ value: 4 }))
    run.type('4x')
    expect(run.field().aria).toMatchObject({ invalid: true, valuenow: null, valuetext: '4x' })
    run.key('Enter')
    expect(run.changes()).toEqual([])
    expect(run.field().field?.value).toBe('4')
    expect(run.field().aria['invalid']).toBe(false)
  })

  test('empty text commits no number, and a step from none goes to the step nearest 0', () => {
    const run = started(paramsOf({ min: 2 }))
    run.type('')
    run.key('Enter')
    expect(run.field().aria['valuenow']).toBe(null)
    run.key('ArrowUp')
    expect(run.changes()).toEqual([null, 2])
  })

  test('the buttons, out of the Tab sequence and named, step as they are pressed; focus stays on the field', () => {
    const run = started(paramsOf({ buttons: true, value: 9 }))
    const increase = partIn(run.view(), 'increase')
    expect(increase).toMatchObject({ aria: { disabled: false, label: 'Increase' }, role: 'button', tabindex: -1 })
    expect(increase.content).toEqual([{ slot: 'increase' }])
    run.press('increase')
    expect(partIn(run.view(), 'increase').aria['disabled']).toBe(true)
    run.input({ part: { item: null, part: 'increase' }, type: 'focused' })
    run.press('decrease')
    expect(run.changes()).toEqual([10, 9])
    expect(run.view().focus).toEqual(FIELD)
  })

  test('a disabled or read-only spinbutton takes no move and no typing', () => {
    for (const given of [{ disabled: true }, { readOnly: true }]) {
      const run = started(paramsOf({ ...given, buttons: true }))
      run.key('ArrowUp')
      run.type('5')
      run.key('Enter')
      run.press('increase')
      expect(run.changes()).toEqual([])
      expect(run.field().field).toMatchObject({ value: '1', ...given })
    }
  })

  test('the app’s number shows unless text is typed; a rejected change goes back to it', () => {
    const run = started(paramsOf({}))
    run.key('ArrowUp')
    run.send({ id: 1, type: 'rejected', value: 'value' })
    expect(run.field().field?.value).toBe('1')
    run.send({ type: 'value', value: 6 })
    expect(run.field().field?.value).toBe('6')
    run.type('2')
    run.send({ type: 'value', value: 7 })
    expect(run.field().field?.value).toBe('2')
  })

  test('the implementations read and write the text, and give the text read for the number', () => {
    const comma = spinbutton({
      format: (value) => String(value).replace('.', ','),
      parse: (text) => {
        const read = Number(text.replace(',', '.'))
        return Number.isFinite(read) ? read : null
      },
      valueText: (value) => `${String(value)} kg`,
    })
    const run = started(paramsOf({ step: 0.1, value: 1.5 }), comma)
    expect(run.field().field?.value).toBe('1,5')
    run.type('2,3')
    run.key('Enter')
    expect(run.changes()).toEqual([2.3])
    expect(run.field().aria['valuetext']).toBe('2.3 kg')
  })

  test('new parameters hold the number to the new scale', () => {
    const run = started(paramsOf({ value: 9 }))
    run.params(paramsOf({ max: 5, value: 9 }))
    expect(run.field().aria).toMatchObject({ valuemax: 5, valuenow: 5 })
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf({ buttons: true })
    const widget = spinbutton(PLAIN_SPINBUTTON)
    checkPure(
      widget,
      () => widget.init(params),
      (draw) => {
        const commands = /** @type {const} */ ([
          'increase',
          'decrease',
          'increasePage',
          'decreasePage',
          'toMinimum',
          'toMaximum',
          'commit',
        ])
        const value = pick(draw, ['', '3', '7.5', 'x', '-2', '40'])
        const inputs = /** @type {readonly SpinbuttonInput[]} */ ([
          { command: pick(draw, commands), item: null, now: 0, text: '', type: 'command' },
          {
            composing: false,
            inputType: 'insertText',
            part: FIELD,
            selection: { direction: 'none', end: 0, start: 0 },
            type: 'edited',
            value,
          },
          { type: 'value', value: pick(draw, [null, 2, 11]) },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'value',
          },
          { button: 0, part: pick(draw, ['increase', 'decrease', null]), phase: 'down', type: 'pointer' },
          { part: pick(draw, [null, FIELD]), type: 'focused' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({ text: widget.text(state), value: widget.value(state), view: widget.view(state, params) }),
      { inputs: 60, runs: 20 },
    )
  })
})
