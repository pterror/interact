/**
 * The spinbutton of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/spinbutton/): a field the platform
 * edits, holding a number on a scale (steppedValues), with an increase and a decrease button beside it where the app
 * wants them. A step, a page and the minimum or maximum move the number; the number's text can be typed, and what is
 * typed becomes the number (on the scale's nearest step, held to its bounds) when it is committed: Enter, focus leaving
 * the spinbutton, or a move, which moves on from the typed number. Typed text that reads as no number goes back to the
 * number's own text when committed; empty text commits no number, which the pattern allows. The scale may have no
 * minimum or no maximum (Home and End then do nothing). With no number, a step or page goes to the step nearest 0.
 *
 * The number is a bound value, held with the changes the app hasn't settled (an optimistic value). While text is
 * typed, `aria-valuenow` is the number it reads as, or none, and the spinbutton is invalid where it reads as no number
 * or as one off the scale. The buttons aren't in the Tab sequence: focus stays on the field, as the pattern says, and a
 * press acts as it goes down, as a native spinbutton's does. How text reads as a number and a number is written as text
 * (both depend on a locale), and the text read for a number, are the implementations'. Which key makes which command is
 * the bindings' (spinbutton-bindings.js).
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { steppedValues } from '@pterror/interact-behavior/stepped-values'
import { field, part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { Scale, SteppedInput, SteppedState } from '@pterror/interact-behavior/stepped-values' */
/** @import { Content, Outside, Part, Ref, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * How a spinbutton reads text as a number (`null`: it reads as none) and writes a number as text, and the text read
 * for a number where its digits alone don't say it (`null`: the digits)
 * @typedef {Readonly<{
 *   parse: (text: string) => number | null,
 *   format: (value: number) => string,
 *   valueText: ((value: number) => string) | null,
 * }>} SpinbuttonImplementations
 */

/**
 * What a spinbutton starts from: its number (the app's; `null`: none); the scale (`null` bounds: none; `page` is how
 * many steps Page Up and Page Down take); whether it is disabled, read-only, required or invalid; whether it shows its
 * buttons, and their accessible names; its own accessible name, where no visible label names it (as text-field.js
 * has it, the elements outside that label and describe it are the host's `label` and `description`); and its
 * placeholder
 * @typedef {Readonly<{
 *   value: number | null,
 *   min: number | null,
 *   max: number | null,
 *   step: number,
 *   page: i32,
 *   disabled: boolean,
 *   readOnly: boolean,
 *   required: boolean,
 *   invalid: boolean,
 *   buttons: boolean,
 *   increaseLabel: string,
 *   decreaseLabel: string,
 *   label: string | null,
 *   placeholder: string | null,
 * }>} SpinbuttonParams
 */

/**
 * A spinbutton's command: a step up or down, a page up or down, the minimum or the maximum, or committing typed text
 * @typedef {'increase' | 'decrease' | 'increasePage' | 'decreasePage' | 'toMinimum' | 'toMaximum' | 'commit'} SpinbuttonCommand
 */

/**
 * A spinbutton's input: a command; the field edited, a composition, and the field's selection moved, as the platform
 * reports them; the app's number when it changes; a change settled, by its id; a pointer on a button; focus moved by
 * the platform; new parameters; and the runner's other input, which it takes no notice of
 * @typedef {CommandInput<SpinbuttonCommand>
 *   | Readonly<{
 *       type: 'edited',
 *       part: Ref,
 *       value: string,
 *       selection: TextSelection,
 *       inputType: string,
 *       composing: boolean,
 *     }>
 *   | Readonly<{ type: 'composing', part: Ref, composing: boolean }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>
 *   | Readonly<{ type: 'value', value: number | null }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{
 *       type: 'pointer',
 *       phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *       button: i32,
 *       part: string | null,
 *     }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'params', params: SpinbuttonParams }>
 *   | Readonly<{ type: 'measured' | 'time' | 'scrolled' | 'stop' }>} SpinbuttonInput
 */

/**
 * What leaves a spinbutton: a change to its number, with its id
 * @typedef {Readonly<{ type: 'change', value: 'value', id: i53, op: Readonly<{ set: number | null }> }>} SpinbuttonEffect
 */

/**
 * A spinbutton's state: steppedValues' state, holding the number shown (none, when there is no number); the changes
 * not yet settled; the app's number; the field's text, and whether it was typed since it last showed the number; the
 * field's selection as the platform last reported it; whether focus is in the spinbutton; and its parameters
 * @typedef {Readonly<{
 *   numbers: SteppedState,
 *   changes: OptimisticState<Readonly<{ set: number | null }>>,
 *   app: number | null,
 *   text: string,
 *   typed: boolean,
 *   selection: TextSelection | null,
 *   focused: boolean,
 *   params: SpinbuttonParams,
 * }>} SpinbuttonState
 */

/** The id of the root part, which holds the field and the buttons */
const ROOT = 'spinbutton'
/** The id of the field */
const FIELD = 'field'
/** The id of the increase button */
const INCREASE = 'increase'
/** The id of the decrease button */
const DECREASE = 'decrease'

/**
 * The elements outside a field that name and describe it, by the names a host gives their ids: its visible label and
 * its description (a hint, an error). Where the host names neither, the field has its `label` alone
 * @type {Readonly<{ labelledby: Outside, describedby: Outside }>}
 */
const OUTSIDE = { describedby: { outside: 'description' }, labelledby: { outside: 'label' } }

/**
 * @param {SpinbuttonParams} params - The parameters
 * @returns {Scale} Their scale
 */
function scaleOf(params) {
  return { max: params.max, min: params.min, page: params.page, step: params.step }
}

/**
 * @param {number | null} value - A number, or none
 * @returns {readonly number[]} It as steppedValues holds it
 */
function listOf(value) {
  return value === null ? [] : [value]
}

/**
 * @param {SpinbuttonState} state - The state
 * @returns {number | null} The number shown
 */
function valueOf(state) {
  const [value = null] = steppedValues.values(state.numbers)
  return value
}

/**
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {number | null} value - A number, or none
 * @returns {string} Its text
 */
function textOf(impl, value) {
  return value === null ? '' : impl.format(value)
}

/**
 * The number shown brought into line with the app's and the changes not settled; the text with it, unless typed
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @returns {SpinbuttonState} The state after
 */
function shown(impl, state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  const value = last === undefined ? state.app : last.op.set
  const [numbers] = steppedValues.step(state.numbers, { type: 'value', values: listOf(value) })
  const after = { ...state, numbers }
  return state.typed ? after : { ...after, text: textOf(impl, valueOf(after)) }
}

/**
 * A new number: a change for the app, where it differs from the one shown
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state, its text no longer typed
 * @param {number | null} value - The number
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The state after
 */
function changed(impl, state, value) {
  if (value === valueOf(state)) {
    return [{ ...state, text: textOf(impl, value) }, []]
  }
  const [changes, made] = optimistic.step(state.changes, { op: { set: value }, type: 'change' })
  /** @type {readonly SpinbuttonEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'value' }))
  return [shown(impl, { ...state, changes }), told]
}

/**
 * What typed text reads as: no number for empty text, the step nearest the number it reads as, or the number shown
 * where it reads as none
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @returns {number | null} The number
 */
function typedValue(impl, state) {
  if (state.text.trim() === '') {
    return null
  }
  const read = impl.parse(state.text)
  return read === null ? valueOf(state) : steppedValues.onScale(state.numbers, 0, read)
}

/**
 * Commits typed text: its number becomes the spinbutton's, and the text that number's
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The state after
 */
function committed(impl, state) {
  if (!state.typed) {
    return [state, []]
  }
  return changed(impl, { ...state, typed: false }, typedValue(impl, state))
}

/**
 * @param {SpinbuttonCommand} command - A move
 * @returns {SteppedInput} It, for steppedValues
 */
function moveOf(command) {
  switch (command) {
    case 'increase': {
      return { at: 0, by: 1, type: 'by' }
    }
    case 'decrease': {
      return { at: 0, by: -1, type: 'by' }
    }
    case 'increasePage': {
      return { at: 0, by: 1, type: 'page' }
    }
    case 'decreasePage': {
      return { at: 0, by: -1, type: 'page' }
    }
    case 'toMinimum': {
      return { at: 0, edge: 1, type: 'edge' }
    }
    case 'toMaximum': {
      return { at: 0, edge: -1, type: 'edge' }
    }
    case 'commit': {
      return { at: 0, by: 0, type: 'by' }
    }
    default: {
      return { at: 0, by: 0, type: 'by' }
    }
  }
}

/**
 * A move, from the typed number where text was typed; with no number, a step or page goes to the step nearest 0
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @param {SpinbuttonCommand} command - The move
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The state after
 */
function moved(impl, state, command) {
  if (state.params.disabled || state.params.readOnly) {
    return [state, []]
  }
  const [after, told] = committed(impl, state)
  const from = valueOf(after)
  const edge = command === 'toMinimum' || command === 'toMaximum'
  const start = from === null ? (edge ? [after.params.min ?? 0] : [0]) : [from]
  const [held] = steppedValues.step(after.numbers, { type: 'value', values: start })
  const [numbers] = from === null && !edge ? [held] : steppedValues.step(held, moveOf(command))
  const [last, more] = changed(impl, after, valueOf({ ...after, numbers }))
  return [last, [...told, ...more]]
}

/**
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @param {SpinbuttonCommand} command - A command
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The state after
 */
function commanded(impl, state, command) {
  if (command === 'commit') {
    return committed(impl, state)
  }
  if (
    (command === 'toMinimum' && state.params.min === null) ||
    (command === 'toMaximum' && state.params.max === null)
  ) {
    return [state, []]
  }
  return moved(impl, state, command)
}

/**
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @param {SpinbuttonInput} input - An input
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The state after
 */
function step(impl, state, input) {
  switch (input.type) {
    case 'command': {
      return commanded(impl, state, input.command)
    }
    case 'edited': {
      if (state.params.disabled || state.params.readOnly) {
        return [{ ...state, selection: input.selection }, []]
      }
      return [{ ...state, selection: input.selection, text: input.value, typed: true }, []]
    }
    case 'textSelected': {
      return [{ ...state, selection: input.selection }, []]
    }
    case 'value': {
      return [shown(impl, { ...state, app: input.value }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return [shown(impl, { ...state, changes }), []]
    }
    case 'pointer': {
      const pressed = input.phase === 'down' && input.button === 0
      if (pressed && (input.part ?? '') === INCREASE) {
        return moved(impl, state, 'increase')
      }
      if (pressed && (input.part ?? '') === DECREASE) {
        return moved(impl, state, 'decrease')
      }
      return [state, []]
    }
    case 'focused': {
      const at = input.part?.part ?? ''
      const focused = at === FIELD || at === INCREASE || at === DECREASE
      return state.focused && !focused ? committed(impl, { ...state, focused }) : [{ ...state, focused }, []]
    }
    case 'params': {
      const [numbers] = steppedValues.step(state.numbers, { scale: scaleOf(input.params), type: 'scale' })
      return [shown(impl, { ...state, numbers, params: input.params }), []]
    }
    case 'composing':
    case 'measured':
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
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonParams} params - What it starts from
 * @returns {Result<SpinbuttonState, SpinbuttonEffect>} The first state
 */
function init(impl, params) {
  const [numbers] = steppedValues.init({ scale: scaleOf(params), values: listOf(params.value) })
  const [value = null] = steppedValues.values(numbers)
  return [
    {
      app: params.value,
      changes: optimistic.init({ last: 0 })[0],
      focused: false,
      numbers,
      params,
      selection: null,
      text: textOf(impl, value),
      typed: false,
    },
    [],
  ]
}

/**
 * The number typed text reads as, unheld (`null`: empty text, or none)
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @returns {number | null} The number
 */
function readOf(impl, state) {
  return state.text.trim() === '' ? null : impl.parse(state.text)
}

/**
 * Whether typed text reads as no number, or as one off the scale's bounds or steps
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @returns {boolean} Whether it is invalid
 */
function typedInvalid(impl, state) {
  if (!state.typed || state.text.trim() === '') {
    return false
  }
  const read = impl.parse(state.text)
  return read === null || typedValue(impl, state) !== read
}

/**
 * A button: out of the Tab sequence, named, holding the app's content for its slot, disabled at the end it moves to
 * @param {string} id - Its id
 * @param {string} label - Its accessible name
 * @param {boolean} disabled - Whether it does nothing
 * @returns {Part} The button
 */
function buttonOf(id, label, disabled) {
  return {
    ...part(id, id, null),
    aria: { disabled, label },
    content: [{ slot: id }],
    role: 'button',
    states: { disabled },
    tabindex: -1,
  }
}

/**
 * The view: a root holding the field, whose role is spinbutton, and the buttons where the app wants them
 * @param {SpinbuttonImplementations} impl - The implementations
 * @param {SpinbuttonState} state - The state
 * @param {SpinbuttonParams} params - Its parameters
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const value = state.typed ? readOf(impl, state) : valueOf(state)
  const invalid = params.invalid || typedInvalid(impl, state)
  const fixed = params.disabled || params.readOnly
  const typedText = state.typed && value === null && state.text.trim() !== '' ? state.text : null
  /** @type {Part} */
  const spin = {
    ...part(FIELD, 'field', null),
    aria: {
      ...OUTSIDE,
      invalid,
      label: params.label,
      required: params.required,
      valuemax: params.max,
      valuemin: params.min,
      valuenow: value,
      valuetext: value !== null && impl.valueText !== null ? impl.valueText(value) : typedText,
    },
    field: {
      ...field(state.text, state.selection),
      disabled: params.disabled,
      placeholder: params.placeholder,
      readOnly: params.readOnly,
      spellcheck: false,
    },
    role: 'spinbutton',
    states: { disabled: params.disabled, invalid, maximum: params.max !== null, minimum: params.min !== null },
  }
  const shownValue = valueOf(state)
  const atMax = shownValue !== null && params.max !== null && shownValue >= params.max
  const atMin = shownValue !== null && params.min !== null && shownValue <= params.min
  /** @type {readonly Content[]} */
  const buttons = params.buttons
    ? [
        { part: buttonOf(INCREASE, params.increaseLabel, fixed || atMax) },
        { part: buttonOf(DECREASE, params.decreaseLabel, fixed || atMin) },
      ]
    : []
  return {
    focus: state.focused ? { item: null, part: FIELD } : null,
    reveal: null,
    root: {
      ...part(ROOT, 'spinbutton', null),
      content: [{ part: spin }, ...buttons],
      states: { disabled: params.disabled, invalid },
    },
  }
}

/**
 * A spinbutton wired with implementations
 * @typedef {Readonly<{
 *   init: (params: SpinbuttonParams) => Result<SpinbuttonState, SpinbuttonEffect>,
 *   step: (state: SpinbuttonState, input: SpinbuttonInput) => Result<SpinbuttonState, SpinbuttonEffect>,
 *   view: (state: SpinbuttonState, params: SpinbuttonParams) => View,
 *   value: (state: SpinbuttonState) => number | null,
 *   text: (state: SpinbuttonState) => string,
 * }>} Spinbutton
 */

/**
 * @param {SpinbuttonState} state - The state
 * @returns {string} The field's text
 */
function textIn(state) {
  return state.text
}

/**
 * The spinbutton, wired with its implementations
 * @param {SpinbuttonImplementations} implementations - How text and numbers are read and written
 * @returns {Spinbutton} The widget
 */
function spinbutton(implementations) {
  return {
    init: (params) => init(implementations, params),
    step: (state, input) => step(implementations, state, input),
    text: textIn,
    value: valueOf,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

/**
 * Plain decimal text as a number, as JavaScript's `Number` reads it: `null` where it reads as none or as no finite
 * number
 * @param {string} text - The text
 * @returns {number | null} The number
 */
function plainParse(text) {
  const read = Number(text)
  // NaN and the infinities alone have no difference from themselves of 0
  return read - read === 0 ? read : null
}

/**
 * @param {number} value - A number
 * @returns {string} It as JavaScript writes it
 */
// oxlint-disable-next-line unicorn/prefer-native-coercion-functions -- the generator takes implementations as the module's own named functions
function plainFormat(value) {
  return String(value)
}

/**
 * Text read and written as plain decimal numbers, each number read as its digits
 * @type {SpinbuttonImplementations}
 */
const PLAIN_SPINBUTTON = { format: plainFormat, parse: plainParse, valueText: null }

/** The spinbutton wired with plain decimal numbers */
const defaultSpinbutton = spinbutton(PLAIN_SPINBUTTON)

export { PLAIN_SPINBUTTON, defaultSpinbutton, spinbutton }
