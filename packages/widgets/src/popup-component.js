/**
 * A non-modal popup: a button holding the app's `trigger` slot that shows and hides a non-modal dialog against it,
 * over the page, holding the app's children. `open` is its state: the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultOpen` (closed when neither is given). A press on the button opens it
 * and gives the dialog focus; a press on it again, Escape (giving focus back to the button), a press outside it and
 * focus leaving it close it, each a change told to the app, which settles it. With `titled`, the app's `title` slot
 * names the dialog; `label` is its accessible name where it has no title. `disabled` takes the button out of the tab
 * sequence, and nothing opens it.
 */

import { READY_IMPLEMENTATIONS, isChangeTo } from './button-parts.js'
import { popupMessages } from './popup-messages.js'
import { popup } from './popup.js'

/** @import { ButtonImplementations } from './button-parts.js' */
/** @import { PopupInput, PopupParams } from './popup.js' */

/** @typedef {number} i53 */

/**
 * The popup's props as a component: its state (`defaultOpen` where the component keeps it), whether the dialog has a
 * title, its accessible name, whether the popup is disabled, and the implementations to swap for the ready ones (it
 * has none)
 * @typedef {Readonly<{
 *   open?: boolean | undefined,
 *   defaultOpen?: boolean | undefined,
 *   titled?: boolean | undefined,
 *   label?: string | null | undefined,
 *   disabled?: boolean | undefined,
 *   implementations?: Partial<ButtonImplementations> | undefined,
 * }>} PopupProps
 */

/**
 * @param {PopupProps} props - The props
 * @returns {boolean} The state as the component starts with it
 */
function openOf(props) {
  return props.open ?? props.defaultOpen ?? false
}

/**
 * @param {PopupProps} props - The props
 * @returns {PopupParams} The popup's parameters
 */
function paramsOf(props) {
  return {
    disabled: props.disabled ?? false,
    label: props.label ?? null,
    open: openOf(props),
    titled: props.titled ?? false,
  }
}

/**
 * @param {PopupParams} params - New parameters
 * @returns {PopupInput} The popup told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {PopupProps} props - The props
 * @returns {boolean | undefined} The state as the app gives it, if it does
 */
function openRead(props) {
  return props.open
}

/**
 * @param {unknown} effect - An effect the popup made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: boolean }> }>} Whether it is a change to `open`
 */
function isOpenChange(effect) {
  return isChangeTo('open', effect)
}

/**
 * @param {boolean} open - The state, as the app has it
 * @returns {PopupInput} The popup told it
 */
function openInput(open) {
  return { open, type: 'value' }
}

/**
 * @param {i53} id - A change to `open`
 * @param {boolean} confirmed - Whether the app took it
 * @returns {PopupInput} The popup told it was confirmed or refused
 */
function openSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'open' }
}

/**
 * @param {unknown} _implementations - The implementations the popup is wired with: none
 * @param {boolean} _open - The state before
 * @param {Readonly<{ set: boolean }>} op - A change
 * @returns {boolean} The state after it
 */
function applyOpen(_implementations, _open, op) {
  return op.set
}

/**
 * @returns {typeof popup} The popup
 */
function wired() {
  return popup
}

/** The popup as a ready component */
const popupComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: popupMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default', 'trigger', 'title'],
  values: {
    open: {
      apply: applyOpen,
      change: 'open',
      initial: openOf,
      input: openInput,
      isChange: isOpenChange,
      read: openRead,
      settled: openSettled,
    },
  },
  widget: wired,
}

export { popupComponent }
