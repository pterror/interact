/**
 * A text field: WAI-ARIA's `textbox` (https://www.w3.org/TR/wai-aria-1.2/#textbox), as a field the platform edits
 * (behavior's view.js, `Field`). Its text is a bound value: each edit the platform reports is a change to it, held
 * optimistically until the app settles it, so the field shows the app's text with the edits not yet settled over it,
 * and the platform's selection is kept while the app's text comes back. As HTML's `change` does, it commits its text
 * (`commit`, an effect for the app) when focus leaves it after an edit, and on `commit`, which a single-line field's
 * bindings give Enter. Its name, description, and whether it is required or invalid are ARIA's; whether it is
 * multiline, read-only, disabled, and its placeholder, the field's own (a `textarea` is multiline to ARIA, and a
 * native placeholder and `readonly` are what ARIA's attributes would say). Which key commits is the bindings'
 * (text-field-bindings.js).
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { field, part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { Outside, Ref, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * What a text field starts from: its text (the app's); whether it takes several lines; HTML's kind of text (which
 * also picks a touch keyboard), placeholder and `autocomplete` (`null`: the platform's); whether it is read-only, disabled, required,
 * and invalid; and its accessible name, where no visible label names it
 * @typedef {Readonly<{
 *   value: string,
 *   multiline: boolean,
 *   type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel',
 *   placeholder: string | null,
 *   autocomplete: string | null,
 *   readOnly: boolean,
 *   disabled: boolean,
 *   required: boolean,
 *   invalid: boolean,
 *   label: string | null,
 * }>} TextFieldParams
 */

/**
 * A text field's command: committing its text
 * @typedef {'commit'} TextFieldCommand
 */

/**
 * A text field's input: a command; its text edited, a composition starting or ending, and its selection moved, as
 * the platform reports them; the app's text when it changes; a change settled, by its id; focus moved by the
 * platform; new parameters; and the runner's other input, which it takes no notice of
 * @typedef {CommandInput<TextFieldCommand>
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
 *   | Readonly<{ type: 'value', value: string }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'params', params: TextFieldParams }>
 *   | Readonly<{ type: 'pointer' | 'measured' | 'time' | 'scrolled' | 'stop' }>} TextFieldInput
 */

/**
 * What leaves a text field: a change to its text, with its id; and its text committed, for the app
 * @typedef {Readonly<{ type: 'change', value: 'value', id: i53, op: Readonly<{ set: string }> }>
 *   | Readonly<{ type: 'commit', value: string }>} TextFieldEffect
 */

/**
 * A text field's state: the app's text, the changes it hasn't settled, the text shown, its selection as the platform
 * last reported it (`null`: none yet), whether it has focus, whether it changed since it last committed, and its
 * parameters
 * @typedef {Readonly<{
 *   app: string,
 *   changes: OptimisticState<Readonly<{ set: string }>>,
 *   value: string,
 *   selection: TextSelection | null,
 *   focused: boolean,
 *   dirty: boolean,
 *   params: TextFieldParams,
 * }>} TextFieldState
 */

/** The id of the field's part */
const FIELD = 'field'

/**
 * The elements outside a field that name and describe it, by the names a host gives their ids: its visible label and
 * its description (a hint, an error). Where the host names neither, the field has its `label` alone
 * @type {Readonly<{ labelledby: Outside, describedby: Outside }>}
 */
const OUTSIDE = { describedby: { outside: 'description' }, labelledby: { outside: 'label' } }

/**
 * What shows: the last change the app hasn't settled, else the app's text
 * @param {TextFieldState} state - The state
 * @returns {TextFieldState} The state, its text shown brought into line
 */
function shown(state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  return { ...state, value: last === undefined ? state.app : last.op.set }
}

/**
 * Commits the text, where it changed since it last did
 * @param {TextFieldState} state - The state
 * @returns {Result<TextFieldState, TextFieldEffect>} The state after
 */
function committed(state) {
  return state.dirty ? [{ ...state, dirty: false }, [{ type: 'commit', value: state.value }]] : [state, []]
}

/**
 * The text edited: a change for the app, unless the field takes no edits
 * @param {TextFieldState} state - The state
 * @param {string} value - The text after the edit
 * @param {TextSelection} selection - The selection after it
 * @returns {Result<TextFieldState, TextFieldEffect>} The state after
 */
function edited(state, value, selection) {
  if (state.params.readOnly || state.params.disabled || value === state.value) {
    return [{ ...state, selection }, []]
  }
  const [changes, made] = optimistic.step(state.changes, { op: { set: value }, type: 'change' })
  /** @type {readonly TextFieldEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'value' }))
  return [shown({ ...state, changes, dirty: true, selection }), told]
}

/**
 * @param {TextFieldState} state - The state
 * @param {TextFieldInput} input - An input
 * @returns {Result<TextFieldState, TextFieldEffect>} The state after
 */
function step(state, input) {
  switch (input.type) {
    case 'command': {
      return committed(state)
    }
    case 'edited': {
      return edited(state, input.value, input.selection)
    }
    case 'textSelected': {
      return [{ ...state, selection: input.selection }, []]
    }
    case 'value': {
      return [shown({ ...state, app: input.value }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return [shown({ ...state, changes }), []]
    }
    case 'focused': {
      const focused = (input.part?.part ?? '') === FIELD
      return state.focused && !focused ? committed({ ...state, focused }) : [{ ...state, focused }, []]
    }
    case 'params': {
      return [{ ...state, params: input.params }, []]
    }
    case 'composing':
    case 'pointer':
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
 * @param {TextFieldParams} params - What it starts from
 * @returns {Result<TextFieldState, TextFieldEffect>} The first state
 */
function init(params) {
  return [
    {
      app: params.value,
      changes: optimistic.init({ last: 0 })[0],
      dirty: false,
      focused: false,
      params,
      selection: null,
      value: params.value,
    },
    [],
  ]
}

/**
 * The view: one field, its text the one shown and its selection the platform's, named and described by the elements
 * outside that do it, and by `label`
 * @param {TextFieldState} state - The state
 * @param {TextFieldParams} params - Its parameters
 * @returns {View} The view
 */
function viewOf(state, params) {
  return {
    focus: state.focused ? { item: null, part: FIELD } : null,
    reveal: null,
    root: {
      ...part(FIELD, 'field', null),
      aria: { ...OUTSIDE, invalid: params.invalid, label: params.label, required: params.required },
      field: {
        ...field(state.value, state.selection),
        autocomplete: params.autocomplete,
        disabled: params.disabled,
        kind: params.multiline ? 'textarea' : 'input',
        placeholder: params.placeholder,
        readOnly: params.readOnly,
        type: params.type,
      },
      states: { disabled: params.disabled, invalid: params.invalid, multiline: params.multiline },
    },
  }
}

/**
 * @param {TextFieldState} state - The state
 * @returns {string} The text it shows
 */
function valueOf(state) {
  return state.value
}

/**
 * The text field
 * @type {Readonly<{
 *   init: (params: TextFieldParams) => Result<TextFieldState, TextFieldEffect>,
 *   step: (state: TextFieldState, input: TextFieldInput) => Result<TextFieldState, TextFieldEffect>,
 *   view: (state: TextFieldState, params: TextFieldParams) => View,
 *   value: (state: TextFieldState) => string,
 * }>}
 */
const textField = { init, step, value: valueOf, view: viewOf }

export { textField }
