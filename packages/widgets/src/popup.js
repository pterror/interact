/**
 * A non-modal popup: a button (the WAI-ARIA APG's disclosure button, https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/,
 * with `aria-haspopup="dialog"`) that shows and hides a non-modal dialog placed against it, over the page (the
 * renderer's top layer) and nothing else inert. The app fills the button (the `trigger` slot) and the dialog (the
 * default slot); where the app gives one, a title part (the `title` slot) names the dialog, otherwise `label` does.
 *
 * Opening it gives the dialog focus, which the renderer gives on to the first element in it, as a modal dialog's is.
 * It closes on a press of its button, on `close` (Escape) with focus anywhere in it, which gives focus back to the
 * button, and by light dismiss: a press outside it, or focus leaving it (Tab past its end), either of which leaves
 * focus where the person put it. Each is a change to the bound value `open`, held optimistically until the app settles
 * it. Disabled, its button is out of the tab sequence and nothing opens it. Which input makes which command is the
 * bindings' (popup-bindings.js); nothing here names a key.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { part } from '@pterror/interact-behavior/view'

/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Result } from './routes.js' */

/** @typedef {number} i53 */

/**
 * What a popup starts from: whether it is open (the app's); whether the app gives the dialog a title; the dialog's
 * accessible name, where it has no title; and whether the popup is disabled
 * @typedef {Readonly<{ open: boolean, titled: boolean, label: string | null, disabled: boolean }>} PopupParams
 */

/**
 * A popup's commands: `press` (from the keyboard) and `pointerPress` (the pointer's release, which counts only when it
 * came up on the button) open it or close it; `arm` is a key going down that a press completes as it comes up, and
 * does nothing; `close` closes it
 * @typedef {'press' | 'pointerPress' | 'arm' | 'close'} PopupCommand
 */

/**
 * A popup's input: a command; a raw pointer press (one outside closes it); the app's state when it changes; a change
 * settled, by its id; its parameters when they change; focus moved by the platform; and the runner's other input,
 * which a popup takes no notice of
 * @typedef {CommandInput<PopupCommand>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null }>
 *   | Readonly<{ type: 'value', open: boolean }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{ type: 'params', params: PopupParams }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'measured' | 'time' | 'scrolled' | 'stop' | 'edited' | 'composing' | 'textSelected' }>}
 *   PopupInput
 */

/**
 * What leaves a popup: a change to `open`, with its id
 * @typedef {Readonly<{ type: 'change', value: 'open', id: i53, op: Readonly<{ set: boolean }> }>} PopupEffect
 */

/**
 * A popup's state: the app's state, the changes it hasn't settled, the state shown, where focus is (or is to go),
 * whether the pointer last came up on the button, and whether it is disabled
 * @typedef {Readonly<{
 *   app: boolean,
 *   changes: OptimisticState<Readonly<{ set: boolean }>>,
 *   open: boolean,
 *   focus: Ref | null,
 *   upOn: boolean,
 *   disabled: boolean,
 * }>} PopupState
 */

/** The id of the root part, which holds the button and the dialog */
const ROOT = 'popup'
/** The id of the button */
const TRIGGER = 'trigger'
/** The id of the dialog shown against it */
const CONTENT = 'content'
/** The id of the part holding the dialog's title */
const TITLE = 'title'

/** @type {Ref} */
const TRIGGER_REF = { item: null, part: 'trigger' }
/** @type {Ref} */
const CONTENT_REF = { item: null, part: 'content' }

/**
 * What shows: the last change the app hasn't settled, else the app's state
 * @param {PopupState} state - The state
 * @returns {PopupState} It, showing that
 */
function shown(state) {
  const last = optimistic.unsettled(state.changes).at(-1)
  return { ...state, open: last === undefined ? state.app : last.op.set }
}

/**
 * Opens or closes it, focus going where `focus` says
 * @param {PopupState} state - The state
 * @param {boolean} open - Whether it is to be open
 * @param {Ref | null} focus - Where focus is to go
 * @returns {Result<PopupState, PopupEffect>} The state after, and the change for the app
 */
function setOpen(state, open, focus) {
  if (state.open === open) {
    return [state, []]
  }
  const [changes, made] = optimistic.step(state.changes, { op: { set: open }, type: 'change' })
  /** @type {readonly PopupEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'open' }))
  return [shown({ ...state, changes, focus }), told]
}

/**
 * A command
 * @param {PopupState} state - The state
 * @param {PopupCommand} command - The command
 * @returns {Result<PopupState, PopupEffect>} The state after
 */
function commanded(state, command) {
  if (state.disabled || command === 'arm' || (command === 'pointerPress' && !state.upOn)) {
    return [state, []]
  }
  const ready = { ...state, upOn: false }
  if (command === 'close') {
    return setOpen(ready, false, state.focus === null ? null : TRIGGER_REF)
  }
  return state.open ? setOpen(ready, false, TRIGGER_REF) : setOpen(ready, true, CONTENT_REF)
}

/**
 * @param {PopupState} state - The state
 * @param {PopupInput} input - An input
 * @returns {Result<PopupState, PopupEffect>} The state after, and what leaves the popup
 */
function step(state, input) {
  switch (input.type) {
    case 'command': {
      return commanded(state, input.command)
    }
    case 'pointer': {
      if (input.phase === 'up') {
        return [{ ...state, upOn: input.part === TRIGGER }, []]
      }
      return input.phase === 'down' && input.part === null && state.open ? setOpen(state, false, null) : [state, []]
    }
    case 'value': {
      return [shown({ ...state, app: input.open }), []]
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return [shown({ ...state, changes }), []]
    }
    case 'params': {
      const { disabled } = input.params
      return disabled && state.open ? setOpen({ ...state, disabled }, false, null) : [{ ...state, disabled }, []]
    }
    case 'focused': {
      const moved = { ...state, focus: input.part }
      return input.part === null && state.open ? setOpen(moved, false, null) : [moved, []]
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
 * @param {PopupParams} params - What it starts from
 * @returns {Result<PopupState, PopupEffect>} The first state
 */
function init(params) {
  return [
    {
      app: params.open,
      changes: optimistic.init({ last: 0 })[0],
      disabled: params.disabled,
      focus: null,
      open: params.open,
      upOn: false,
    },
    [],
  ]
}

/**
 * The view: the button, controlling the dialog and saying whether it is shown, and the dialog, a non-modal popup
 * against the button (below it, or above where it doesn't fit) holding the app's title and content, hidden while closed
 * @param {PopupState} state - The state
 * @param {PopupParams} params - What it started from: the name, and whether there is a title
 * @returns {View} The view
 */
function viewOf(state, params) {
  /** @type {Part} */
  const trigger = {
    ...part(TRIGGER, 'trigger', null),
    aria: {
      controls: CONTENT_REF,
      disabled: state.disabled ? true : null,
      expanded: state.open,
      haspopup: 'dialog',
    },
    content: [{ slot: 'trigger' }],
    role: 'button',
    states: { disabled: state.disabled, open: state.open },
    // Disabled, out of the tab sequence (APG's focusability of disabled controls)
    tabindex: state.disabled ? -1 : null,
  }
  /** @type {Part} */
  const title = { ...part(TITLE, 'title', null), content: [{ slot: 'title' }] }
  /** @type {Part} */
  const content = {
    ...part(CONTENT, 'content', null),
    aria: {
      label: params.titled ? null : params.label,
      labelledby: params.titled ? { item: null, part: TITLE } : null,
    },
    content: [...(params.titled ? [{ part: title }] : []), { slot: 'default' }],
    hidden: !state.open,
    popup: { anchor: TRIGGER_REF, fallbacks: ['block-start'], modal: false, side: 'block-end' },
    role: 'dialog',
    states: { open: state.open },
    tabindex: -1,
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'popup', null),
    content: [{ part: trigger }, { part: content }],
    states: { disabled: state.disabled, open: state.open },
  }
  const at = state.focus?.part ?? ''
  const inContent = at === CONTENT || at === TITLE
  return { focus: inContent && !state.open ? TRIGGER_REF : state.focus, reveal: null, root }
}

/**
 * @param {PopupState} state - The state
 * @returns {boolean} Whether it is open, as it shows
 */
function isOpen(state) {
  return state.open
}

/**
 * The non-modal popup
 * @type {Readonly<{
 *   init: (params: PopupParams) => Result<PopupState, PopupEffect>,
 *   step: (state: PopupState, input: PopupInput) => Result<PopupState, PopupEffect>,
 *   view: (state: PopupState, params: PopupParams) => View,
 *   isOpen: (state: PopupState) => boolean,
 * }>}
 */
const popup = { init, isOpen, step, view: viewOf }

export { popup }
