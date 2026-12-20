import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { textFieldBindings, textFieldSyntax } from '../src/text-field-bindings.js'
import { textField } from '../src/text-field.js'

/** @import { TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */
/** @import { TextFieldInput, TextFieldParams } from '../src/text-field.js' */

/** The field's part */
const FIELD = { item: null, part: 'field' }

/**
 * @param {Partial<TextFieldParams>} given - What differs from an empty single-line field named Name
 * @returns {TextFieldParams} The parameters
 */
function paramsOf(given) {
  return {
    autocomplete: null,
    disabled: false,
    invalid: false,
    label: 'Name',
    multiline: false,
    placeholder: null,
    readOnly: false,
    required: false,
    type: 'text',
    value: '',
    ...given,
  }
}

/**
 * @param {number} at - Where the caret is
 * @returns {TextSelection} A caret there
 */
function caret(at) {
  return { direction: 'none', end: at, start: at }
}

/**
 * A text field run with its bindings, focused
 * @param {TextFieldParams} params - Its parameters
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   input: (input: RendererInput) => void,
 *   send: (input: TextFieldInput) => void,
 *   type: (value: string) => void,
 *   key: (key: string) => void,
 * }>} The run
 */
function started(params) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...textFieldSyntax, mac: false },
    tables: [textFieldBindings],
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
    widget: textField,
  })
  run.input({ part: FIELD, type: 'focused' })
  return {
    effects,
    input: (input) => {
      run.input(input)
    },
    key: (key) => {
      const base = { alt: false, code: key, ctrl: false, key, meta: false, now: 0, repeat: false, shift: false }
      run.input({ ...base, type: 'keyDown' })
      run.input({ ...base, type: 'keyUp' })
    },
    send: (input) => {
      run.send(input)
    },
    type: (value) => {
      run.input({
        composing: false,
        inputType: 'insertText',
        part: FIELD,
        selection: caret(value.length),
        type: 'edited',
        value,
      })
    },
    view: () => {
      const last = views.at(-1)
      if (last === undefined) {
        throw new Error('No view drawn')
      }
      return last
    },
  }
}

describe('the text field', () => {
  test('is one field, a textbox by its element, named, its states ARIA’s and its own HTML’s', () => {
    const params = paramsOf({
      autocomplete: 'name',
      invalid: true,
      placeholder: 'Ada',
      required: true,
      type: 'email',
      value: 'a@b',
    })
    const [state] = textField.init(params)
    const { root } = textField.view(state, params)
    expect(root.role).toBe(null)
    expect(root.aria).toEqual({
      describedby: { outside: 'description' },
      invalid: true,
      label: 'Name',
      labelledby: { outside: 'label' },
      required: true,
    })
    expect(root.field).toMatchObject({ autocomplete: 'name', placeholder: 'Ada', type: 'email', value: 'a@b' })
    expect(root.states).toEqual({ disabled: false, invalid: true, multiline: false })
  })

  test('each edit is a change for the app, shown until the app settles it, the selection kept', () => {
    const run = started(paramsOf({}))
    run.type('A')
    run.type('Ad')
    expect(run.effects).toEqual([
      { id: 1, op: { set: 'A' }, type: 'change', value: 'value' },
      { id: 2, op: { set: 'Ad' }, type: 'change', value: 'value' },
    ])
    expect(run.view().root.field).toMatchObject({ selection: caret(2), value: 'Ad' })
    run.send({ id: 1, type: 'confirmed', value: 'value' })
    run.send({ type: 'value', value: 'A' })
    expect(run.view().root.field?.value).toBe('Ad')
    run.send({ id: 2, type: 'rejected', value: 'value' })
    expect(run.view().root.field?.value).toBe('A')
  })

  test('the app’s text shows when it changes, the selection moved by the platform kept', () => {
    const run = started(paramsOf({ value: 'Ada' }))
    run.input({ part: FIELD, selection: { direction: 'forward', end: 3, start: 0 }, type: 'textSelected' })
    run.send({ type: 'value', value: 'Ada L' })
    expect(run.view().root.field).toMatchObject({
      selection: { direction: 'forward', end: 3, start: 0 },
      value: 'Ada L',
    })
  })

  test('commits on Enter in a single line, and as focus leaves after an edit; not without one', () => {
    const run = started(paramsOf({}))
    run.key('Enter')
    run.type('Ada')
    run.key('Enter')
    run.input({ part: null, type: 'focused' })
    run.input({ part: FIELD, type: 'focused' })
    run.type('Ada!')
    run.input({ part: null, type: 'focused' })
    const commits = run.effects.filter(
      (effect) => typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'commit',
    )
    expect(commits).toEqual([
      { type: 'commit', value: 'Ada' },
      { type: 'commit', value: 'Ada!' },
    ])
  })

  test('Enter in a multiline field is the platform’s new line, no commit', () => {
    const run = started(paramsOf({ multiline: true }))
    run.type('a')
    run.key('Enter')
    expect(run.effects).toEqual([{ id: 1, op: { set: 'a' }, type: 'change', value: 'value' }])
    expect(run.view().root.field?.kind).toBe('textarea')
  })

  test('a read-only or disabled field tells the app no edit', () => {
    for (const given of [{ readOnly: true }, { disabled: true }]) {
      const run = started(paramsOf({ ...given, value: 'Ada' }))
      run.type('Adax')
      expect(run.effects).toEqual([])
      expect(run.view().root.field?.value).toBe('Ada')
    }
  })

  test('new parameters make it read-only', () => {
    const run = started(paramsOf({ value: 'x' }))
    run.send({ params: paramsOf({ readOnly: true, value: 'x' }), type: 'params' })
    run.type('xy')
    expect(run.effects).toEqual([])
  })

  test('C2: step, view and reader are pure', () => {
    const params = paramsOf({})
    checkPure(
      textField,
      () => textField.init(params),
      (draw) => {
        const value = pick(draw, ['', 'a', 'ab', 'abc'])
        const inputs = /** @type {readonly TextFieldInput[]} */ ([
          { command: 'commit', item: null, now: 0, text: '', type: 'command' },
          {
            composing: false,
            inputType: 'insertText',
            part: FIELD,
            selection: caret(value.length),
            type: 'edited',
            value,
          },
          { part: FIELD, selection: caret(below(draw, 3)), type: 'textSelected' },
          { type: 'value', value },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'value',
          },
          { part: pick(draw, [null, FIELD]), type: 'focused' },
          { params: paramsOf({ readOnly: below(draw, 2) === 0 }), type: 'params' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({ value: textField.value(state), view: textField.view(state, params) }),
      { inputs: 60, runs: 20 },
    )
  })
})
