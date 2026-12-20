/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), or its alert
 * dialog (https://www.w3.org/WAI/ARIA/apg/patterns/alertdialog/): one part holding the app's content (the default
 * slot), shown over the page while it is open, everything else inert, and Tab going round the elements in it (the
 * renderer's). Where the app gives them, a title part (the `title` slot) names it and a description part (the
 * `description` slot) describes it; otherwise `label` names it. Opening it gives it focus, which the renderer gives
 * on to the first element in it (as HTML's dialog does), unless focus is in it already, and closing it gives focus
 * back to where it was before (the renderer's). It closes on `close` and on a press outside it, each a change to the
 * bound value `open`, held optimistically until the app settles it. Which input makes which command is the
 * bindings' (dialog-bindings.js); nothing here names a key.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * What a dialog starts from: whether it is open (the app's); whether it is an alert dialog, which asks the person to
 * respond to its message; whether the app gives it a title and a description; and its accessible name, where it has
 * no title
 * @typedef {Readonly<{ open: boolean, alert: boolean, titled: boolean, described: boolean, label: string | null }>}
 *   DialogParams
 */

/**
 * A dialog's command: closing it
 * @typedef {'close'} DialogCommand
 */

/**
 * A dialog's input: a command; a raw pointer press (one outside closes it); the app's state when it changes; a
 * change settled, by its id; focus moved by the platform; and the runner's other input, which a dialog takes no
 * notice of
 * @typedef {CommandInput<DialogCommand>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null }>
 *   | Readonly<{ type: 'value', open: boolean }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'measured' | 'time' | 'scrolled' | 'stop' | 'edited' | 'composing' | 'textSelected' }>}
 *   DialogInput
 */

/**
 * What leaves a dialog: a change to `open`, with its id
 * @typedef {Readonly<{ type: 'change', value: 'open', id: i53, op: Readonly<{ set: boolean }> }>} DialogEffect
 */

/**
 * A dialog's state: the app's state, the changes it hasn't settled, the state shown, and where focus is
 * @typedef {Readonly<{
 *   app: boolean,
 *   changes: OptimisticState<Readonly<{ set: boolean }>>,
 *   open: boolean,
 *   focus: Ref | null,
 * }>} DialogState
 */

/** The id of the dialog's part */
const DIALOG = 'dialog'
/** The id of the part holding its title */
const TITLE = 'title'
/** The id of the part holding its description */
const DESCRIPTION = 'description'

/**
 * What shows: the last change the app hasn't settled, else the app's state
 * @param {DialogState} state - The state
 * @returns {DialogState} It, showing that
 */
function shown(state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  return { ...state, open: last === undefined ? state.app : last.op.set }
}

/**
 * @param {DialogState} state - The state
 * @returns {Result<DialogState, DialogEffect>} The state after closing, and the change for the app
 */
function closed(state) {
  if (!state.open) {
    return [state, []]
  }
  const [changes, made] = optimistic.step(state.changes, { op: { set: false }, type: 'change' })
  /** @type {readonly DialogEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'open' }))
  return [shown({ ...state, changes }), told]
}

/**
 * @param {DialogState} state - The state
 * @param {DialogInput} input - An input
 * @returns {Result<DialogState, DialogEffect>} The state after, and what leaves the dialog
 */
function step(state, input) {
  switch (input.type) {
    case 'command': {
      return closed(state)
    }
    case 'pointer': {
      return input.phase === 'down' && input.part === null ? closed(state) : [state, []]
    }
    case 'value': {
      return [shown({ ...state, app: input.open }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return [shown({ ...state, changes }), []]
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'measured':
    case 'time':
    case 'scrolled':
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'stop': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {DialogParams} params - What it starts from
 * @returns {Result<DialogState, DialogEffect>} The first state
 */
function init(params) {
  return [{ app: params.open, changes: optimistic.init({ last: 0 })[0], focus: null, open: params.open }, []]
}

/**
 * The view: the dialog, a modal popup in the middle of the view holding the app's title, description and content,
 * named by its title (else by `label`) and described by its description, focus in it while open
 * @param {DialogState} state - The state
 * @param {DialogParams} params - What it started from: the name
 * @returns {View} The view
 */
function viewOf(state, params) {
  /** @type {Ref} */
  const self = { item: null, part: DIALOG }
  /** @type {Part} */
  const title = { ...part(TITLE, 'title', null), content: [{ slot: 'title' }] }
  /** @type {Part} */
  const description = { ...part(DESCRIPTION, 'description', null), content: [{ slot: 'description' }] }
  /** @type {Ref | null} */
  const labelledby = params.titled ? { item: null, part: TITLE } : null
  /** @type {Ref | null} */
  const describedby = params.described ? { item: null, part: DESCRIPTION } : null
  /** @type {Part} */
  const root = {
    ...part(DIALOG, 'dialog', null),
    aria: { describedby, label: params.titled ? null : params.label, labelledby, modal: true },
    content: [
      ...(params.titled ? [{ part: title }] : []),
      ...(params.described ? [{ part: description }] : []),
      { slot: 'default' },
    ],
    hidden: !state.open,
    popup: { anchor: null, fallbacks: [], modal: true, side: 'block-end' },
    role: params.alert ? 'alertdialog' : 'dialog',
    states: { alert: params.alert, open: state.open },
    tabindex: -1,
  }
  const within = state.focus?.part ?? ''
  const inside = within === DIALOG || within === TITLE || within === DESCRIPTION
  /** @type {Ref | null} */
  let focus = null
  if (state.open) {
    focus = inside ? state.focus : self
  }
  return { focus, reveal: null, root }
}

/**
 * @param {DialogState} state - The state
 * @returns {boolean} Whether it is open, as it shows
 */
function isOpen(state) {
  return state.open
}

/**
 * The modal dialog
 * @type {Readonly<{
 *   init: (params: DialogParams) => Result<DialogState, DialogEffect>,
 *   step: (state: DialogState, input: DialogInput) => Result<DialogState, DialogEffect>,
 *   view: (state: DialogState, params: DialogParams) => View,
 *   isOpen: (state: DialogState) => boolean,
 * }>}
 */
const dialog = { init, isOpen, step, view: viewOf }

export { dialog }
