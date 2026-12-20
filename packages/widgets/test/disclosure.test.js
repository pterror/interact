import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { disclosureBindings, disclosureSyntax } from '../src/disclosure-bindings.js'
import { disclosure } from '../src/disclosure.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { Part, View } from '@pterror/interact-behavior/view' */
/** @import { ButtonInput, ButtonParams } from '../src/button.js' */

/**
 * @param {Partial<ButtonParams>} given - What differs from an enabled disclosure, closed
 * @returns {ButtonParams} The parameters
 */
function paramsOf(given) {
  return { checked: false, disabled: false, label: null, triState: false, ...given }
}

/**
 * @param {View} view - The disclosure's view
 * @returns {readonly Part[]} Its button and its panel
 */
function partsOf(view) {
  return view.root.content.flatMap((content) => ('part' in content ? [content.part] : []))
}

describe('the disclosure', () => {
  test('is a button holding the `summary` slot that controls a panel holding the default slot, hidden while closed', () => {
    const [state] = disclosure.init(paramsOf({}))
    const [trigger, panel] = partsOf(disclosure.view(state, paramsOf({})))
    expect(trigger?.role).toBe('button')
    expect(trigger?.content).toEqual([{ slot: 'summary' }])
    expect(trigger?.aria['expanded']).toBe(false)
    expect(trigger?.aria['controls']).toEqual({ item: null, part: 'panel' })
    expect(trigger?.aria['describedby']).toEqual({ outside: 'description' })
    expect(panel?.content).toEqual([{ slot: 'default' }])
    expect(panel?.hidden).toBe(true)
  })

  test('its button’s keys open and close it, each a change to `open`', () => {
    /** @type {View[]} */
    const views = []
    /** @type {unknown[]} */
    const effects = []
    const [bound] = bindings.init({
      ...defaultTiming,
      syntax: { ...disclosureSyntax, mac: false },
      tables: [disclosureBindings],
    })
    const run = runWithBindings({
      bindings,
      bound,
      effect: (effect) => {
        effects.push(effect)
      },
      implementations: {},
      now: () => 0,
      params: paramsOf({}),
      schedule: () => () => {},
      view: (view) => {
        views.push(view)
      },
      widget: disclosure,
    })
    run.input({ part: { item: null, part: 'control' }, type: 'focused' })
    /**
     * @param {string} pressed - A key
     * @param {'keyDown' | 'keyUp'} type - Its phase
     * @returns {void}
     */
    const key = (pressed, type) => {
      run.input({
        alt: false,
        code: pressed,
        ctrl: false,
        key: pressed,
        meta: false,
        now: 0,
        repeat: false,
        shift: false,
        type,
      })
    }
    key('Enter', 'keyDown')
    const last = views.at(-1)
    expect(last === undefined ? null : partsOf(last)[1]?.hidden).toBe(false)
    expect(effects).toEqual([{ id: 1, op: { set: true }, type: 'change', value: 'open' }])
  })

  test('C2: step, view and reader are pure', () => {
    const params = paramsOf({})
    checkPure(
      disclosure,
      () => disclosure.init(params),
      (draw) => {
        const inputs = /** @type {readonly ButtonInput[]} */ ([
          {
            command: pick(draw, /** @type {const} */ (['press', 'pointerPress', 'arm'])),
            item: null,
            now: 0,
            text: '',
            type: 'command',
          },
          { button: 0, item: null, part: pick(draw, ['control', null]), phase: 'up', pointer: 1, type: 'pointer' },
          { checked: below(draw, 2) === 0, type: 'value' },
          { id: 1 + below(draw, 4), type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])), value: 'open' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({ checked: disclosure.checked(state), view: disclosure.view(state, params) }),
      { inputs: 60, runs: 20 },
    )
  })
})
