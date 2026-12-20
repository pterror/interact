/**
 * The button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/) and the controls a press flips:
 * the toggle button (a button with `aria-pressed`), the checkbox (https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/,
 * two states or three, `mixed` the third) and the switch (https://www.w3.org/WAI/ARIA/apg/patterns/switch/). Each is
 * one part holding the app's content (its default slot), which names it unless `label` does. A switch has two states
 * alone (WAI-ARIA 1.2 `switch`: `mixed` is not supported and reads as `false`), so a mixed one shows off and its
 * presses never go through `mixed`.
 *
 * `press` is a press from the keyboard, and `pointerPress` the pointer's release: the latter counts only when the
 * pointer came up on the control, as the platform's activation does (one pressed there and let go elsewhere does
 * nothing). `arm` is a key going down that a press as it comes up completes: it does nothing, and binding it keeps
 * the key from the platform (Space would scroll the page). A button tells the app `press`; the others flip their bound
 * value, held optimistically until the app settles the change. Which input makes which command is the bindings' (button-bindings.js); nothing here names a key.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { ItemId, Outside, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * A control's state: on or off, or (a checkbox's third) mixed
 * @typedef {boolean | 'mixed'} Checked
 */

/**
 * What a control starts from: its state (the app's; a button has none, and takes `false`), whether it is disabled,
 * its accessible name when its content doesn't give it one, and, for a checkbox, whether a press cycles through
 * `mixed` too (the APG's mixed checkbox: mixed, checked, unchecked, mixed again)
 * @typedef {Readonly<{ checked: Checked, disabled: boolean, label: string | null, triState: boolean }>} ButtonParams
 */

/**
 * A control's commands: a press from the keyboard, the pointer's release, and a key going down that a press completes
 * @typedef {'press' | 'pointerPress' | 'arm'} ButtonCommand
 */

/**
 * Pointer input, as much of it as a control reads
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: i32,
 *   button: number,
 *   part: string | null,
 *   item: ItemId | null,
 * }>} ButtonPointer
 */

/**
 * A control's input: a command; pointer input; the app's state when it changes; a change settled, by its id; new
 * parameters; and the runner's other input, which a control takes no notice of
 * @typedef {CommandInput<ButtonCommand>
 *   | ButtonPointer
 *   | Readonly<{ type: 'value', checked: Checked }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{ type: 'params', params: ButtonParams }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'measured' | 'time' | 'scrolled' | 'stop' | 'edited' | 'composing' | 'textSelected' }>}
 *   ButtonInput
 */

/**
 * What leaves a control: a button's press, or a change to a control's state (named by `value`, the bound value it is),
 * with its id
 * @typedef {Readonly<{ type: 'press' }>
 *   | Readonly<{ type: 'change', value: string, id: i53, op: Readonly<{ set: Checked }> }>} ButtonEffect
 */

/**
 * A control's state: the app's state, the changes it hasn't settled, the state shown, whether it is disabled, whether
 * a press cycles through `mixed`, whether it has focus, and whether the pointer last came up on it
 * @typedef {Readonly<{
 *   app: Checked,
 *   changes: OptimisticState<Readonly<{ set: Checked }>>,
 *   checked: Checked,
 *   disabled: boolean,
 *   triState: boolean,
 *   focused: boolean,
 *   upOn: boolean,
 * }>} ButtonState
 */

/**
 * What makes a control the kind it is: its role, the part's name, the ARIA state its state is (`null` for a button,
 * which has none), and the bound value a change is to
 * @typedef {Readonly<{
 *   role: 'button' | 'checkbox' | 'switch',
 *   name: string,
 *   aria: 'pressed' | 'checked' | 'expanded' | null,
 *   value: string,
 * }>} ButtonKind
 */

/**
 * A control
 * @typedef {Readonly<{
 *   init: (params: ButtonParams) => Result<ButtonState, ButtonEffect>,
 *   step: (state: ButtonState, input: ButtonInput) => Result<ButtonState, ButtonEffect>,
 *   view: (state: ButtonState, params: ButtonParams) => View,
 *   checked: (state: ButtonState) => Checked,
 * }>} Button
 */

/** The id of the part a press is on */
const CONTROL = 'control'

/**
 * A control's description outside it (what it does), by the name a host gives its id: the APG's `aria-describedby`
 * for each of these patterns
 * @type {Outside}
 */
const DESCRIPTION = { outside: 'description' }

/**
 * @param {Checked} checked - A state
 * @param {boolean} triState - Whether the cycle goes through `mixed`
 * @returns {Checked} The state a press flips it to: mixed goes on, on goes off, and off goes mixed in a cycle
 *   through it, else on
 */
function flipped(checked, triState) {
  if (checked === false) {
    return triState ? 'mixed' : true
  }
  return checked === 'mixed'
}

/**
 * What shows: the last change the app hasn't settled, else the app's state
 * @param {ButtonState} state - The state
 * @returns {ButtonState} It, showing that
 */
function shown(state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  return { ...state, checked: last === undefined ? state.app : last.op.set }
}

/**
 * A press: a button tells the app, the others flip
 * @param {ButtonKind} kind - The kind
 * @param {ButtonState} state - The state
 * @returns {Result<ButtonState, ButtonEffect>} The state after, and what leaves the control
 */
function pressed(kind, state) {
  if (state.disabled) {
    return [state, []]
  }
  if (kind.aria === null) {
    return [state, [{ type: 'press' }]]
  }
  const [changes, made] = optimistic.step(state.changes, {
    op: { set: flipped(state.checked, state.triState && kind.role !== 'switch') },
    type: 'change',
  })
  /** @type {readonly ButtonEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: kind.value }))
  return [shown({ ...state, changes }), told]
}

/**
 * @param {ButtonKind} kind - The kind
 * @param {ButtonState} state - The state
 * @param {ButtonInput} input - An input
 * @returns {Result<ButtonState, ButtonEffect>} The state after, and what leaves the control
 */
function step(kind, state, input) {
  switch (input.type) {
    case 'command': {
      if (input.command === 'arm' || (input.command === 'pointerPress' && !state.upOn)) {
        return [state, []]
      }
      return pressed(kind, { ...state, upOn: false })
    }
    case 'pointer': {
      return input.phase === 'up' ? [{ ...state, upOn: input.part === CONTROL }, []] : [state, []]
    }
    case 'value': {
      return [shown({ ...state, app: input.checked }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return [shown({ ...state, changes }), []]
    }
    case 'params': {
      return [{ ...state, disabled: input.params.disabled, triState: input.params.triState }, []]
    }
    case 'focused': {
      return [{ ...state, focused: (input.part?.part ?? '') === CONTROL }, []]
    }
    case 'measured':
    case 'time':
    case 'scrolled':
    case 'stop': {
      return [state, []]
    }
    case 'edited':
    case 'composing':
    case 'textSelected': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {ButtonParams} params - What it starts from
 * @returns {Result<ButtonState, ButtonEffect>} The first state
 */
function init(params) {
  return [
    {
      app: params.checked,
      changes: optimistic.init({ last: 0 })[0],
      checked: params.checked,
      disabled: params.disabled,
      focused: false,
      triState: params.triState,
      upOn: false,
    },
    [],
  ]
}

/**
 * The view: the control, holding the app's content
 * @param {ButtonKind} kind - The kind
 * @param {ButtonState} state - The state
 * @param {ButtonParams} params - What it started from: the name
 * @returns {View} The view
 */
function viewOf(kind, state, params) {
  const on = kind.aria === null ? null : kind.role === 'switch' ? state.checked === true : state.checked
  /** @type {Part} */
  const root = {
    ...part(CONTROL, kind.name, null),
    aria: {
      checked: kind.aria === 'checked' ? on : null,
      describedby: DESCRIPTION,
      disabled: state.disabled,
      label: params.label,
      pressed: kind.aria === 'pressed' ? on : null,
    },
    content: [{ slot: 'default' }],
    role: kind.role,
    states: { checked: on, disabled: state.disabled },
    // Disabled, out of the tab sequence (APG's focusability of disabled controls): a `button` element by -1, any other
    // by having no tabindex
    tabindex: kind.role === 'button' ? (state.disabled ? -1 : null) : state.disabled ? null : 0,
  }
  return { focus: state.focused ? { item: null, part: CONTROL } : null, reveal: null, root }
}

/**
 * @param {ButtonState} state - The state
 * @returns {Checked} The state shown
 */
function checkedOf(state) {
  return state.checked
}

/** @type {ButtonKind} */
const BUTTON = { aria: null, name: 'button', role: 'button', value: '' }

/** @type {ButtonKind} */
const TOGGLE_BUTTON = { aria: 'pressed', name: 'button', role: 'button', value: 'pressed' }

/** @type {ButtonKind} */
const CHECKBOX = { aria: 'checked', name: 'checkbox', role: 'checkbox', value: 'checked' }

/** @type {ButtonKind} */
const SWITCH = { aria: 'checked', name: 'switch', role: 'switch', value: 'checked' }

/**
 * The button: a press is told to the app
 * @type {Button}
 */
const button = {
  checked: checkedOf,
  init: (params) => init(params),
  step: (state, input) => step(BUTTON, state, input),
  view: (state, params) => viewOf(BUTTON, state, params),
}

/**
 * The toggle button: a press flips `pressed`
 * @type {Button}
 */
const toggleButton = {
  checked: checkedOf,
  init: (params) => init(params),
  step: (state, input) => step(TOGGLE_BUTTON, state, input),
  view: (state, params) => viewOf(TOGGLE_BUTTON, state, params),
}

/**
 * The checkbox: a press flips `checked`, a mixed one going on
 * @type {Button}
 */
const checkbox = {
  checked: checkedOf,
  init: (params) => init(params),
  step: (state, input) => step(CHECKBOX, state, input),
  view: (state, params) => viewOf(CHECKBOX, state, params),
}

/**
 * The switch: a press flips `checked`
 * @type {Button}
 */
const switchWidget = {
  checked: checkedOf,
  init: (params) => init(params),
  step: (state, input) => step(SWITCH, state, input),
  view: (state, params) => viewOf(SWITCH, state, params),
}

export { DESCRIPTION, CONTROL, button, checkbox, init as controlInit, step as controlStep, switchWidget, toggleButton }
