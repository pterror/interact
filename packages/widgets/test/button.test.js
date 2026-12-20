import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import {
  buttonBindings,
  buttonSyntax,
  checkboxBindings,
  switchBindings,
  toggleButtonBindings,
} from '../src/button-bindings.js'
import { button, checkbox, switchWidget, toggleButton } from '../src/button.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { View } from '@pterror/interact-behavior/view' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */
/** @import { Button, ButtonInput, ButtonParams, Checked } from '../src/button.js' */

/**
 * @param {Partial<ButtonParams>} given - What differs from an enabled control, off, with no label
 * @returns {ButtonParams} The parameters
 */
function paramsOf(given) {
  return { checked: false, disabled: false, label: null, triState: false, ...given }
}

/**
 * Runs a control with its bindings, as a renderer would: keys on it, and the pointer pressed on it and let go on a
 * part (or on none)
 * @param {Button} widget - The control
 * @param {typeof buttonBindings} table - Its bindings
 * @param {ButtonParams} params - Its parameters
 * @returns {Readonly<{
 *   key: (key: string, phase?: 'keyDown' | 'keyUp') => boolean,
 *   click: (upOn: string | null) => void,
 *   send: (input: ButtonInput) => void,
 *   effects: readonly unknown[],
 *   view: () => View,
 * }>} Driving it, what it made, and its view now
 */
function drive(widget, table, params) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...buttonSyntax, mac: false }, tables: [table] })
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
  const root = 'control'
  run.input({ part: { item: null, part: root }, type: 'focused' })
  /**
   * @param {'down' | 'up'} phase - What the pointer does
   * @param {string | null} on - The part it is on
   * @returns {void}
   */
  const pointer = (phase, on) => {
    /** @type {RendererInput} */
    const input = {
      alt: false,
      button: 0,
      ctrl: false,
      item: null,
      kind: 'mouse',
      meta: false,
      now: 0,
      part: on,
      phase,
      pointer: 1,
      shift: false,
      type: 'pointer',
      x: 0,
      y: 0,
    }
    run.input(input)
  }
  return {
    click: (upOn) => {
      pointer('down', root)
      pointer('up', upOn)
    },
    effects,
    key: (key, phase = 'keyDown') =>
      run.input({
        alt: false,
        code: key === ' ' ? 'Space' : key,
        ctrl: false,
        key,
        meta: false,
        now: 0,
        repeat: false,
        shift: false,
        type: phase,
      }),
    send: (input) => {
      run.send(input)
    },
    view: () => {
      const last = views.at(-1)
      if (last === undefined) {
        throw new Error('no view')
      }
      return last
    },
  }
}

/**
 * @param {readonly unknown[]} effects - What a control made
 * @returns {readonly unknown[]} The states its changes set, in order
 */
function setsOf(effects) {
  /** @type {unknown[]} */
  const sets = []
  for (const effect of effects) {
    if (
      typeof effect === 'object' &&
      effect !== null &&
      'op' in effect &&
      typeof effect.op === 'object' &&
      effect.op !== null
    ) {
      /** @type {unknown} */
      const set = Reflect.get(effect.op, 'set')
      sets.push(set)
    }
  }
  return sets
}

describe('the button', () => {
  test('is one button holding the app’s content, named by it unless `label` names it, described from outside', () => {
    const run = drive(button, buttonBindings, paramsOf({ label: 'Close' }))
    const { root } = run.view()
    expect(root.role).toBe('button')
    expect(root.name).toBe('button')
    expect(root.content).toEqual([{ slot: 'default' }])
    expect(root.aria).toEqual({
      checked: null,
      describedby: { outside: 'description' },
      disabled: false,
      label: 'Close',
      pressed: null,
    })
    expect(root.tabindex).toBeNull()
  })

  test('Enter presses as it goes down, Space as it comes up, each taken from the platform', () => {
    const run = drive(button, buttonBindings, paramsOf({}))
    expect(run.key('Enter')).toBe(true)
    expect(run.effects).toEqual([{ type: 'press' }])
    expect(run.key(' ')).toBe(true)
    expect(run.effects).toHaveLength(1)
    run.key(' ', 'keyUp')
    expect(run.effects).toEqual([{ type: 'press' }, { type: 'press' }])
  })

  test('the pointer presses as it comes up on the button, and not when let go elsewhere', () => {
    const run = drive(button, buttonBindings, paramsOf({}))
    run.click('control')
    expect(run.effects).toEqual([{ type: 'press' }])
    run.click(null)
    expect(run.effects).toHaveLength(1)
    run.key('Enter')
    expect(run.effects).toHaveLength(2)
  })

  test('a disabled button is pressed by nothing, and says so', () => {
    const run = drive(button, buttonBindings, paramsOf({ disabled: true }))
    run.key('Enter')
    run.click('control')
    expect(run.effects).toEqual([])
    expect(run.view().root.aria['disabled']).toBe(true)
    expect(run.view().root.states['disabled']).toBe(true)
  })
})

describe('the controls a press flips', () => {
  test('the toggle button flips `aria-pressed`, held until the app settles it', () => {
    const run = drive(toggleButton, toggleButtonBindings, paramsOf({}))
    run.key('Enter')
    expect(setsOf(run.effects)).toEqual([true])
    expect(run.view().root.aria['pressed']).toBe(true)
    run.send({ id: 1, type: 'rejected', value: 'pressed' })
    expect(run.view().root.aria['pressed']).toBe(false)
    run.click('control')
    run.send({ checked: true, type: 'value' })
    run.send({ id: 2, type: 'confirmed', value: 'pressed' })
    expect(run.view().root.aria['pressed']).toBe(true)
    expect(run.view().root.states['checked']).toBe(true)
  })

  test('the checkbox flips on Space alone, a mixed one becoming checked', () => {
    const run = drive(checkbox, checkboxBindings, paramsOf({ checked: 'mixed' }))
    const { root } = run.view()
    expect(root.role).toBe('checkbox')
    expect(root.tabindex).toBe(0)
    expect(root.aria['checked']).toBe('mixed')
    expect(run.key('Enter')).toBe(false)
    run.key(' ')
    run.key(' ', 'keyUp')
    run.click('control')
    expect(setsOf(run.effects)).toEqual([true, false])
    expect(run.view().root.aria['checked']).toBe(false)
  })

  test('a tri-state checkbox cycles mixed, checked, unchecked and mixed again, as the APG’s mixed checkbox', () => {
    const run = drive(checkbox, checkboxBindings, paramsOf({ checked: 'mixed', triState: true }))
    run.click('control')
    run.click('control')
    run.click('control')
    expect(setsOf(run.effects)).toEqual([true, false, 'mixed'])
    expect(run.view().root.aria['checked']).toBe('mixed')
  })

  test('the switch flips on Enter and Space', () => {
    const run = drive(switchWidget, switchBindings, paramsOf({ checked: true }))
    expect(run.view().root.role).toBe('switch')
    run.key('Enter')
    run.key(' ')
    run.key(' ', 'keyUp')
    expect(setsOf(run.effects)).toEqual([false, true])
  })

  test('the switch has two states: a mixed one shows off, and presses never go through mixed', () => {
    const run = drive(switchWidget, switchBindings, paramsOf({ checked: 'mixed', triState: true }))
    expect(run.view().root.aria['checked']).toBe(false)
    expect(run.view().root.states['checked']).toBe(false)
    run.click('control')
    run.click('control')
    run.click('control')
    expect(setsOf(run.effects)).toEqual([true, false, true])
  })

  test('new parameters disable a control', () => {
    const run = drive(switchWidget, switchBindings, paramsOf({}))
    run.send({ params: paramsOf({ disabled: true }), type: 'params' })
    run.key('Enter')
    expect(run.effects).toEqual([])
  })

  for (const [name, widget] of /** @type {const} */ ([
    ['button', button],
    ['toggleButton', toggleButton],
    ['checkbox', checkbox],
    ['switchWidget', switchWidget],
  ])) {
    test(`C2: ${name}'s step, view and reader are pure`, () => {
      const params = paramsOf({})
      checkPure(
        widget,
        () => widget.init(params),
        (draw) => {
          /** @type {readonly Checked[]} */
          const states = [true, false, 'mixed']
          const inputs = /** @type {readonly ButtonInput[]} */ ([
            {
              command: pick(draw, /** @type {const} */ (['press', 'pointerPress', 'arm'])),
              item: null,
              now: 0,
              text: '',
              type: 'command',
            },
            {
              button: 0,
              item: null,
              part: pick(draw, ['control', null]),
              phase: pick(draw, /** @type {const} */ (['down', 'up', 'cancel'])),
              pointer: 1,
              type: 'pointer',
            },
            { checked: pick(draw, states), type: 'value' },
            {
              id: 1 + below(draw, 4),
              type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
              value: 'checked',
            },
            { params: paramsOf({ disabled: below(draw, 4) === 0 }), type: 'params' },
          ])
          return pick(draw, inputs)
        },
        (state) => ({ checked: widget.checked(state), view: widget.view(state, params) }),
        { inputs: 60, runs: 20 },
      )
    })
  }
})
