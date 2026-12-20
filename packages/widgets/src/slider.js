/**
 * The slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider/), with one thumb or several (the
 * multi-thumb slider, https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/), composed by hand from behavior's
 * modules: steppedValues keeps the thumbs' numbers on the scale, none passing another, and an optimistic value holds
 * them with the changes the app hasn't settled. A command moves the thumb that has focus (the first, when none has).
 * A press on a thumb drags it; a press elsewhere on the slider moves the thumb nearest the point there, and drags it.
 *
 * The root part is the track: a point is read from where it is on the root's measured length, along the slider's
 * orientation (a vertical slider's least number at its bottom). Thumbs and the range between them are placed as
 * fractions of the root, so they show where they are before anything is measured. Commands are the slider's moves
 * (`SliderCommand`); which input makes which is the bindings' (slider-bindings.js), and nothing here names a key.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { steppedValues } from '@pterror/interact-behavior/stepped-values'
import { part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { Scale, SteppedInput, SteppedState } from '@pterror/interact-behavior/stepped-values' */
/** @import { ItemId, Outside, Part, Ref, Span, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a slider is wired with: the text a thumb's number is read as (its `aria-valuetext`, such as
 * "5 °C"), or `null`, which reads the number alone
 * @typedef {Readonly<{ valueText: ((value: number, thumb: i53) => string) | null }>} SliderImplementations
 */

/**
 * @typedef {'horizontal' | 'vertical'} Orientation
 */

/**
 * The writing direction: a horizontal slider's least number is at its inline start, the right in `rtl`
 * @typedef {'ltr' | 'rtl'} Direction
 */

/**
 * What a slider starts from: the app's numbers, one per thumb, in order; the scale (`page` is how many steps Page Up
 * and Page Down take); its orientation and writing direction; whether it is disabled; its accessible name, if it has no visible one (a
 * multi-thumb slider's names the group of thumbs); and each thumb's own name (`''`: none, and one thumb alone takes
 * `label`)
 * @typedef {Readonly<{
 *   values: readonly number[],
 *   min: number,
 *   max: number,
 *   step: number,
 *   page: i32,
 *   orientation: Orientation,
 *   direction: Direction,
 *   disabled: boolean,
 *   label: string | null,
 *   thumbLabels: readonly string[],
 * }>} SliderParams
 */

/**
 * The slider's moves, which bindings give it: `increase` and `decrease` go a step, `increasePage` and `decreasePage`
 * a page, `toMinimum` and `toMaximum` to the least and greatest the thumb can be
 * @typedef {'increase' | 'decrease' | 'increasePage' | 'decreasePage' | 'toMinimum' | 'toMaximum'} SliderCommand
 */

/**
 * Pointer input, as much of it as the slider reads
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: i32,
 *   button: number,
 *   x: number,
 *   y: number,
 *   part: string | null,
 *   item: ItemId | null,
 * }>} SliderPointer
 */

/**
 * The slider's input: a command; pointer input; focus moved by the platform; the root's measured size; the app's
 * numbers when they change; a change settled, by its id; new parameters; and the runner's other input, which the
 * slider takes no notice of
 * @typedef {CommandInput<SliderCommand>
 *   | SliderPointer
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'value', values: readonly number[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'value', id: i53 }>
 *   | Readonly<{ type: 'params', params: SliderParams }>
 *   | Readonly<{ type: 'time' | 'scrolled' | 'stop' | 'edited' | 'composing' | 'textSelected' }>} SliderInput
 */

/**
 * What leaves the slider: a change to its numbers, with its id; `valueCommit` once a person has done moving a thumb
 * (a command, or a drag let go), with the numbers then; the pointer captured for a drag; and the platform's default for
 * the press that starts a drag kept from it, which would move focus off the thumb the press gave it (a press on the
 * track is on no focusable element) and select text as the pointer moves
 * @typedef {Readonly<{ type: 'change', value: 'value', id: i53, op: Readonly<{ set: readonly number[] }> }>
 *   | Readonly<{ type: 'valueCommit', values: readonly number[] }>
 *   | Readonly<{ type: 'setPointerCapture', pointer: i32 }>
 *   | Readonly<{ type: 'preventDefault' }>} SliderEffect
 */

/**
 * steppedValues' state; the changes not yet settled; the app's numbers; focus; the root's measured size; the thumb
 * dragged (-1: none) and the pointer dragging it; the orientation, and whether the slider is disabled
 * @typedef {Readonly<{
 *   numbers: SteppedState,
 *   changes: OptimisticState<Readonly<{ set: readonly number[] }>>,
 *   app: readonly number[],
 *   focus: Ref | null,
 *   width: number,
 *   height: number,
 *   dragging: i32,
 *   pointer: i32,
 *   orientation: Orientation,
 *   direction: Direction,
 *   disabled: boolean,
 * }>} SliderState
 */

/** The id of the root part, which is the track */
const ROOT = 'slider'
/** The id of the thumbs, one drawn per number, its item the number's index */
const THUMB = 'thumb'
/** The id of the range between the least number shown (the minimum, with one thumb) and the greatest */
const RANGE = 'range'

/**
 * The slider's visible label outside it, by the name a host gives its id (APG: a visible label is referenced by
 * `aria-labelledby`): it names the thumb of a slider with one, and the group of a multi-thumb slider. Where the host
 * names none, `label` alone names it
 * @type {Outside}
 */
const VISIBLE_LABEL = { outside: 'label' }

/**
 * @param {SliderParams} params - The parameters
 * @returns {Scale} Their scale
 */
function scaleOf(params) {
  return { max: params.max, min: params.min, page: params.page, step: params.step }
}

/**
 * @param {SliderState} state - The state
 * @param {ItemId | null} item - A thumb's item
 * @returns {i32} Its thumb, or -1 for none
 */
function thumbOfItem(state, item) {
  return Math.min(
    state.numbers.values.findIndex((_, /** @type {i53} */ at) => at === item),
    2_147_483_647,
  )
}

/**
 * @param {SliderState} state - The state
 * @returns {i32} The thumb that has focus, or the first
 */
function focusedThumb(state) {
  const { focus } = state
  return focus === null || focus.part !== THUMB ? 0 : Math.max(0, thumbOfItem(state, focus.item))
}

/**
 * Hands steppedValues an input: the change it makes becomes optimistic, and goes to the app
 * @param {SliderState} state - The state
 * @param {SteppedInput} input - The input
 * @param {readonly SliderEffect[]} out - Effects so far
 * @returns {Result<SliderState, SliderEffect>} The state after
 */
function toNumbers(state, input, out) {
  const [numbers, effects] = steppedValues.step(state.numbers, input)
  const [effect] = effects
  if (effect === undefined) {
    return [{ ...state, numbers }, out]
  }
  const [changes, made] = optimistic.step(state.changes, { op: effect.op, type: 'change' })
  /** @type {readonly SliderEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'value' }))
  return [{ ...state, changes, numbers }, [...out, ...told]]
}

/**
 * What shows changed (the app's numbers, or a change settled): steppedValues is told it
 * @param {SliderState} state - The state
 * @returns {Result<SliderState, SliderEffect>} The state after
 */
function shown(state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  return toNumbers(state, { type: 'value', values: last === undefined ? state.app : last.op.set }, [])
}

/**
 * @param {SliderState} state - The state
 * @param {number} x - A point's distance from the root's left edge
 * @param {number} y - Its distance from the root's block start
 * @returns {number} The number at the point, on the scale
 */
function valueAt(state, x, y) {
  // A slider's scale is bounded: its parameters' minimum and maximum are numbers
  const min = state.numbers.scale.min ?? 0
  const max = state.numbers.scale.max ?? min
  const vertical = state.orientation === 'vertical'
  const length = vertical ? state.height : state.width
  const across = state.direction === 'rtl' ? 1 - x / length : x / length
  const along = length <= 0 ? 0 : vertical ? 1 - y / length : across
  const fraction = Math.min(1, Math.max(0, along))
  return min + fraction * (max - min)
}

/**
 * @param {SliderState} state - The state
 * @param {SliderCommand} command - A command
 * @returns {SteppedInput} The move it makes of the thumb that has focus
 */
function moveOf(state, command) {
  const at = focusedThumb(state)
  switch (command) {
    case 'increase':
    case 'decrease': {
      return { at, by: command === 'increase' ? 1 : -1, type: 'by' }
    }
    case 'increasePage':
    case 'decreasePage': {
      return { at, by: command === 'increasePage' ? 1 : -1, type: 'page' }
    }
    case 'toMinimum': {
      return { at, edge: 1, type: 'edge' }
    }
    case 'toMaximum': {
      return { at, edge: -1, type: 'edge' }
    }
    default: {
      return { at, edge: -1, type: 'edge' }
    }
  }
}

/**
 * @param {SliderState} state - The state
 * @returns {SliderEffect} The numbers a person has done moving
 */
function committed(state) {
  return { type: 'valueCommit', values: steppedValues.values(state.numbers) }
}

/**
 * @param {SliderState} state - The state
 * @param {CommandInput<SliderCommand>} input - A command
 * @returns {Result<SliderState, SliderEffect>} The state after
 */
function commanded(state, input) {
  if (state.disabled) {
    return [state, []]
  }
  const [next, out] = toNumbers(state, moveOf(state, input.command), [])
  return out.length === 0 ? [next, out] : [next, [...out, committed(next)]]
}

/**
 * @param {SliderState} state - The state
 * @param {SliderPointer} input - Pointer input
 * @returns {Result<SliderState, SliderEffect>} The state after
 */
function pointed(state, input) {
  if (input.phase === 'down') {
    if (state.disabled || input.button !== 0 || state.dragging >= 0 || input.part === null) {
      return [state, []]
    }
    const value = valueAt(state, input.x, input.y)
    const hit = input.part === THUMB ? thumbOfItem(state, input.item) : -1
    const thumb = hit >= 0 ? hit : Math.max(-1, Math.min(steppedValues.nearest(state.numbers, value), 2_147_483_647))
    if (thumb < 0) {
      return [state, []]
    }
    const { pointer } = input
    /** @type {SliderState} */
    const pressed = { ...state, dragging: thumb, focus: { item: thumb, part: THUMB }, pointer }
    /** @type {readonly SliderEffect[]} */
    const capture = [{ pointer, type: 'setPointerCapture' }, { type: 'preventDefault' }]
    return hit >= 0 ? [pressed, capture] : toNumbers(pressed, { at: thumb, type: 'toValue', value }, capture)
  }
  if (state.dragging < 0 || input.pointer !== state.pointer) {
    return [state, []]
  }
  if (input.phase === 'move') {
    return toNumbers(state, { at: state.dragging, type: 'toValue', value: valueAt(state, input.x, input.y) }, [])
  }
  const ended = { ...state, dragging: -1, pointer: 0 }
  return [ended, [committed(ended)]]
}

/**
 * @param {SliderState} state - The state
 * @param {SliderInput} input - An input
 * @returns {Result<SliderState, SliderEffect>} The state after, and what leaves the slider
 */
function step(state, input) {
  switch (input.type) {
    case 'command': {
      return commanded(state, input)
    }
    case 'pointer': {
      return pointed(state, input)
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'measured': {
      return input.part === ROOT && input.item === null
        ? [{ ...state, height: input.height, width: input.width }, []]
        : [state, []]
    }
    case 'value': {
      return shown({ ...state, app: input.values })
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return shown({ ...state, changes })
    }
    case 'params': {
      const { params } = input
      const moved = {
        ...state,
        direction: params.direction,
        disabled: params.disabled,
        orientation: params.orientation,
      }
      const [numbers] = steppedValues.step(moved.numbers, { scale: scaleOf(params), type: 'scale' })
      return [{ ...moved, numbers }, []]
    }
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'time':
    case 'scrolled':
    case 'stop': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SliderParams} params - What it starts from
 * @returns {Result<SliderState, SliderEffect>} The first state
 */
function init(params) {
  return [
    {
      app: params.values,
      changes: optimistic.init({ last: 0 })[0],
      direction: params.direction,
      disabled: params.disabled,
      dragging: -1,
      focus: null,
      height: 0,
      numbers: steppedValues.init({ scale: scaleOf(params), values: params.values })[0],
      orientation: params.orientation,
      pointer: 0,
      width: 0,
    },
    [],
  ]
}

/**
 * @param {SliderState} state - The state
 * @returns {readonly number[]} The numbers as they show, one per thumb
 */
function valuesOf(state) {
  return steppedValues.values(state.numbers)
}

/**
 * @param {SliderState} state - The state
 * @returns {i53} The thumb dragged; -1 for none
 */
function draggedThumb(state) {
  return state.dragging
}

/**
 * @param {SliderState} state - The state
 * @param {number} start - Where a part starts, as a fraction of the scale
 * @param {number | null} end - Where it ends, or `null` for a part of its own length
 * @returns {Span} Its span along the root, from the start edge: a vertical slider's scale runs from its bottom
 */
function spanOf(state, start, end) {
  if (state.orientation === 'vertical') {
    return end === null
      ? { axis: 'block', end: null, start: 1 - start }
      : { axis: 'block', end: 1 - start, start: 1 - end }
  }
  return { axis: 'inline', end, start }
}

/**
 * @param {SliderImplementations} impl - The implementations
 * @param {SliderState} state - The state
 * @param {SliderParams} params - What it started from: the names
 * @param {number} value - A thumb's number
 * @param {i53} at - Its index
 * @returns {Part} Its part
 */
function thumbOf(impl, state, params, value, at) {
  const own = params.thumbLabels[at] ?? ''
  const single = state.numbers.values.length === 1
  return {
    ...part(THUMB, 'thumb', at),
    aria: {
      disabled: state.disabled,
      label: own !== '' ? own : single ? params.label : null,
      labelledby: own === '' && single ? VISIBLE_LABEL : null,
      orientation: state.orientation,
      valuemax: steppedValues.greatest(state.numbers, at),
      valuemin: steppedValues.least(state.numbers, at),
      valuenow: value,
      valuetext: impl.valueText === null ? null : impl.valueText(value, at),
    },
    geometry: { rect: null, span: spanOf(state, steppedValues.fraction(state.numbers, value), null), translate: null },
    role: 'slider',
    states: { disabled: state.disabled, dragging: state.dragging === at },
    tabindex: state.disabled ? null : 0,
  }
}

/**
 * The view: the track, holding the range and a thumb per number. The thumb pressed has focus
 * @param {SliderImplementations} impl - The implementations
 * @param {SliderState} state - The state
 * @param {SliderParams} params - What it started from: the names
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const numbers = steppedValues.values(state.numbers)
  const single = numbers.length === 1
  const first = single ? 0 : steppedValues.fraction(state.numbers, numbers[0] ?? 0)
  const last = steppedValues.fraction(state.numbers, numbers.at(-1) ?? 0)
  /** @type {Part} */
  const range = {
    ...part(RANGE, 'range', null),
    geometry: { rect: null, span: spanOf(state, first, last), translate: null },
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'slider', null),
    aria: { label: single ? null : params.label, labelledby: single ? null : VISIBLE_LABEL },
    content: [
      { part: range },
      ...numbers.map((value, /** @type {i53} */ at) => ({ part: thumbOf(impl, state, params, value, at) })),
    ],
    role: single ? null : 'group',
    states: {
      disabled: state.disabled,
      dragging: state.dragging >= 0,
      orientation: state.orientation,
      rtl: state.direction === 'rtl' && state.orientation === 'horizontal',
    },
  }
  return { focus: state.focus, reveal: null, root }
}

/**
 * A slider wired with implementations
 * @typedef {Readonly<{
 *   init: (params: SliderParams) => Result<SliderState, SliderEffect>,
 *   step: (state: SliderState, input: SliderInput) => Result<SliderState, SliderEffect>,
 *   view: (state: SliderState, params: SliderParams) => View,
 *   values: (state: SliderState) => readonly number[],
 *   dragging: (state: SliderState) => i53,
 * }>} Slider
 */

/**
 * The slider, wired with its implementations
 * @param {SliderImplementations} implementations - How a thumb's number is read
 * @returns {Slider} The widget
 */
function slider(implementations) {
  return {
    dragging: draggedThumb,
    init: (params) => init(params),
    step: (state, input) => step(state, input),
    values: valuesOf,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

/** The slider wired with its default implementations: each thumb read as its number */
const defaultSlider = slider({ valueText: null })

export { defaultSlider, slider }
