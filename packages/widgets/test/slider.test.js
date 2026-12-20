import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { sliderBindings, sliderSyntax } from '../src/slider-bindings.js'
import { defaultSlider, slider } from '../src/slider.js'

/** @import { Part, View } from '@pterror/interact-behavior/view' */
/** @import { RendererInput } from '../src/run-with-bindings.js' */
/** @import { Slider, SliderCommand, SliderEffect, SliderInput, SliderParams, SliderState } from '../src/slider.js' */

/**
 * @param {Partial<SliderParams>} given - What differs from a horizontal slider from 0 to 10 in steps of 1
 * @returns {SliderParams} The parameters
 */
function paramsOf(given) {
  return {
    direction: 'ltr',
    disabled: false,
    label: 'Volume',
    max: 10,
    min: 0,
    orientation: 'horizontal',
    page: 3,
    step: 1,
    thumbLabels: [],
    values: [2],
    ...given,
  }
}

/**
 * Runs a slider in a test, its root measured 100 by 20
 * @param {Slider} widget - The slider
 * @param {SliderParams} params - Its parameters
 * @returns {Readonly<{
 *   send: (input: SliderInput) => readonly SliderEffect[],
 *   command: (command: SliderCommand) => readonly SliderEffect[],
 *   state: () => SliderState,
 *   view: () => View,
 * }>} The run
 */
function drive(widget, params) {
  let [state] = widget.init(params)
  /**
   * @param {SliderInput} input - An input
   * @returns {readonly SliderEffect[]} What it made
   */
  const send = (input) => {
    const [next, effects] = widget.step(state, input)
    state = next
    return effects
  }
  send({ height: 20, item: null, part: 'slider', type: 'measured', width: 100 })
  return {
    command: (command) => send({ command, item: null, now: 0, text: '', type: 'command' }),
    send,
    state: () => state,
    view: () => widget.view(state, params),
  }
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The thumbs drawn
 */
function thumbs(view) {
  return view.root.content.flatMap((one) => ('part' in one && one.part.name === 'thumb' ? [one.part] : []))
}

/**
 * @param {'down' | 'move' | 'up'} phase - The phase
 * @param {number} x - Where, from the root's start
 * @param {string} at - The part hit
 * @param {number | null} item - Its item
 * @returns {SliderInput} The pointer input
 */
function pointer(phase, x, at, item) {
  return { button: 0, item, part: at, phase, pointer: 7, type: 'pointer', x, y: 10 }
}

/**
 * The default slider run with its bindings, its first thumb focused
 * @param {SliderParams} params - Its parameters
 * @returns {Readonly<{ press: (key: string) => void, shown: () => unknown, disable: () => void }>} Pressing a key, the
 *   number the thumb shows, and disabling it
 */
function keyed(params) {
  /** @type {View[]} */
  const views = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...sliderSyntax, mac: false }, tables: [sliderBindings] })
  const run = runWithBindings({
    bindings,
    bound,
    effect: () => {},
    implementations: {},
    now: () => 0,
    params,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: defaultSlider,
  })
  run.input({ part: { item: 0, part: 'thumb' }, type: 'focused' })
  return {
    disable: () => {
      run.params({ ...params, disabled: true })
      run.send({ params: { ...params, disabled: true }, type: 'params' })
    },
    press: (key) => {
      /** @type {RendererInput} */
      const input = {
        alt: false,
        code: key,
        ctrl: false,
        key,
        meta: false,
        now: 0,
        repeat: false,
        shift: false,
        type: 'keyDown',
      }
      run.input(input)
    },
    shown: () => {
      const last = views.at(-1)
      return last === undefined ? null : thumbs(last)[0]?.aria['valuenow']
    },
  }
}

describe('slider', () => {
  test('a thumb is a slider with its number, its bounds and its place along the track', () => {
    const run = drive(defaultSlider, paramsOf({}))
    const [thumb] = thumbs(run.view())
    expect(thumb?.role).toBe('slider')
    expect(thumb?.aria).toMatchObject({
      label: 'Volume',
      labelledby: { outside: 'label' },
      valuemax: 10,
      valuemin: 0,
      valuenow: 2,
      valuetext: null,
    })
    expect(thumb?.geometry?.span).toEqual({ axis: 'inline', end: null, start: 0.2 })
    expect(thumb?.tabindex).toBe(0)
    const range = run.view().root.content[0]
    expect(range !== undefined && 'part' in range ? range.part.geometry?.span : null).toEqual({
      axis: 'inline',
      end: 0.2,
      start: 0,
    })
  })

  test('commands move the thumb, each a change for the app and a commit', () => {
    const run = drive(defaultSlider, paramsOf({}))
    expect(run.command('increase')).toEqual([
      { id: 1, op: { set: [3] }, type: 'change', value: 'value' },
      { type: 'valueCommit', values: [3] },
    ])
    run.command('increasePage')
    expect(defaultSlider.values(run.state())).toEqual([6])
    run.command('toMaximum')
    expect(run.command('increase')).toEqual([])
    run.command('toMinimum')
    expect(defaultSlider.values(run.state())).toEqual([0])
  })

  test('what shows is the app number with the changes not yet settled', () => {
    const run = drive(defaultSlider, paramsOf({}))
    run.command('increase')
    run.command('increase')
    run.send({ type: 'value', values: [3] })
    expect(defaultSlider.values(run.state())).toEqual([4])
    run.send({ id: 2, type: 'rejected', value: 'value' })
    run.send({ id: 1, type: 'confirmed', value: 'value' })
    expect(defaultSlider.values(run.state())).toEqual([3])
  })

  test('a press on the track moves the nearest thumb there and drags it', () => {
    const run = drive(defaultSlider, paramsOf({ values: [2, 8] }))
    expect(run.send(pointer('down', 71, 'slider', null))).toEqual([
      { pointer: 7, type: 'setPointerCapture' },
      { type: 'preventDefault' },
      { id: 1, op: { set: [2, 7] }, type: 'change', value: 'value' },
    ])
    expect(run.view().focus).toEqual({ item: 1, part: 'thumb' })
    expect(defaultSlider.dragging(run.state())).toBe(1)
    run.send(pointer('move', 10, 'slider', null))
    expect(defaultSlider.values(run.state())).toEqual([2, 2])
    expect(run.send(pointer('up', 10, 'slider', null))).toEqual([{ type: 'valueCommit', values: [2, 2] }])
    expect(defaultSlider.dragging(run.state())).toBe(-1)
  })

  test('a press on a thumb drags that thumb, from where it is', () => {
    const run = drive(defaultSlider, paramsOf({ values: [5, 5] }))
    expect(run.send(pointer('down', 50, 'thumb', 0))).toEqual([
      { pointer: 7, type: 'setPointerCapture' },
      { type: 'preventDefault' },
    ])
    run.send(pointer('move', 0, 'slider', null))
    expect(defaultSlider.values(run.state())).toEqual([0, 5])
  })

  test('a vertical slider reads a point from its bottom', () => {
    const run = drive(defaultSlider, paramsOf({ orientation: 'vertical' }))
    run.send({ button: 0, item: null, part: 'slider', phase: 'down', pointer: 1, type: 'pointer', x: 0, y: 5 })
    expect(defaultSlider.values(run.state())).toEqual([8])
    const span = thumbs(run.view())[0]?.geometry?.span
    expect(span?.axis).toBe('block')
    expect(span?.start).toBeCloseTo(0.2)
  })

  test('a multi-thumb slider is a group, each thumb named and bounded by its neighbors', () => {
    const run = drive(defaultSlider, paramsOf({ thumbLabels: ['Least', 'Most'], values: [3, 6] }))
    expect(run.view().root).toMatchObject({
      aria: { label: 'Volume', labelledby: { outside: 'label' } },
      role: 'group',
    })
    expect(thumbs(run.view()).map((one) => one.aria)).toMatchObject([
      { label: 'Least', labelledby: null, valuemax: 6, valuemin: 0 },
      { label: 'Most', labelledby: null, valuemax: 10, valuemin: 3 },
    ])
    run.send({ part: { item: 1, part: 'thumb' }, type: 'focused' })
    run.command('toMinimum')
    expect(defaultSlider.values(run.state())).toEqual([3, 3])
  })

  test('a disabled slider takes no command and no press', () => {
    const run = drive(defaultSlider, paramsOf({ disabled: true }))
    expect(run.command('increase')).toEqual([])
    expect(run.send(pointer('down', 90, 'slider', null))).toEqual([])
    expect(run.view().root.states).toMatchObject({ disabled: true })
  })

  test('new parameters change the scale, holding the numbers to it', () => {
    const run = drive(defaultSlider, paramsOf({ values: [8] }))
    run.send({ params: paramsOf({ max: 5 }), type: 'params' })
    expect(defaultSlider.values(run.state())).toEqual([5])
    expect(thumbs(run.view())[0]?.aria['valuemax']).toBe(5)
  })

  test('the value text comes from the implementation', () => {
    const run = drive(slider({ valueText: (value) => `${String(value)} dB` }), paramsOf({}))
    expect(thumbs(run.view())[0]?.aria['valuetext']).toBe('2 dB')
  })

  test('the default bindings give the APG keys, and none while disabled', () => {
    const run = keyed(paramsOf({}))
    run.press('ArrowRight')
    run.press('ArrowUp')
    run.press('PageUp')
    run.press('ArrowDown')
    expect(run.shown()).toBe(6)
    run.press('ArrowLeft')
    expect(run.shown()).toBe(5)
    run.press('PageDown')
    expect(run.shown()).toBe(2)
    run.press('End')
    expect(run.shown()).toBe(10)
    run.press('Home')
    expect(run.shown()).toBe(0)
    run.disable()
    run.press('End')
    expect(run.shown()).toBe(0)
  })

  test('written right to left, a horizontal slider’s Left increases and Right decreases; Up and Down stay', () => {
    const run = keyed(paramsOf({ direction: 'rtl' }))
    run.press('ArrowLeft')
    expect(run.shown()).toBe(3)
    run.press('ArrowRight')
    run.press('ArrowRight')
    expect(run.shown()).toBe(1)
    run.press('ArrowUp')
    expect(run.shown()).toBe(2)
    const vertical = keyed(paramsOf({ direction: 'rtl', orientation: 'vertical' }))
    vertical.press('ArrowRight')
    expect(vertical.shown()).toBe(3)
  })

  test('written right to left, a horizontal slider reads a point from its right edge', () => {
    const run = drive(defaultSlider, paramsOf({ direction: 'rtl' }))
    run.send(pointer('down', 70, 'slider', null))
    expect(defaultSlider.values(run.state())).toEqual([3])
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf({ values: [2, 8] })
    checkPure(
      defaultSlider,
      () => defaultSlider.init(params),
      (draw) => {
        const commands = /** @type {const} */ ([
          'increase',
          'decrease',
          'increasePage',
          'decreasePage',
          'toMinimum',
          'toMaximum',
        ])
        const inputs = /** @type {readonly SliderInput[]} */ ([
          { command: pick(draw, commands), item: null, now: 0, text: '', type: 'command' },
          {
            button: 0,
            item: below(draw, 3),
            part: pick(draw, ['thumb', 'slider', 'range']),
            phase: pick(draw, /** @type {const} */ (['down', 'move', 'up', 'cancel'])),
            pointer: 1,
            type: 'pointer',
            x: below(draw, 120),
            y: 3,
          },
          { part: { item: below(draw, 2), part: 'thumb' }, type: 'focused' },
          { type: 'value', values: [below(draw, 10), below(draw, 10)] },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'value',
          },
          { params: paramsOf({ max: 5 + below(draw, 10), values: [2, 8] }), type: 'params' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        dragging: defaultSlider.dragging(state),
        values: defaultSlider.values(state),
        view: defaultSlider.view(state, params),
      }),
      { inputs: 80, runs: 20 },
    )
  })
})
