/**
 * The modal dialog of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), holding the app's
 * children over the page while it is open, everything else inert. `open` is its state: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultOpen` (closed when neither is given). The app opens
 * it; Escape and a press outside close it, a change told to the app, which settles it. With `titled`, the app's
 * `title` slot names it, and with `described` its `description` slot describes it; `label` is its accessible name
 * where it has no title. `alert` makes it an alert dialog (role `alertdialog`), whose description is its message.
 */

import { READY_IMPLEMENTATIONS, isChangeTo } from './button-parts.js'
import { dialogMessages } from './dialog-messages.js'
import { dialog } from './dialog.js'

/** @import { ButtonImplementations } from './button-parts.js' */
/** @import { DialogInput, DialogParams } from './dialog.js' */

/** @typedef {number} i53 */

/**
 * The dialog's props as a component: its state (`defaultOpen` where the component keeps it), its accessible name, and
 * the implementations to swap for the ready ones (it has none)
 * @typedef {Readonly<{
 *   open?: boolean | undefined,
 *   defaultOpen?: boolean | undefined,
 *   alert?: boolean | undefined,
 *   titled?: boolean | undefined,
 *   described?: boolean | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<ButtonImplementations> | undefined,
 * }>} DialogProps
 */

/**
 * @param {DialogProps} props - The props
 * @returns {boolean} The state as the component starts with it
 */
function openOf(props) {
  return props.open ?? props.defaultOpen ?? false
}

/**
 * @param {DialogProps} props - The props
 * @returns {DialogParams} The dialog's parameters
 */
function paramsOf(props) {
  return {
    alert: props.alert ?? false,
    described: props.described ?? false,
    label: props.label ?? null,
    open: openOf(props),
    titled: props.titled ?? false,
  }
}

/**
 * @param {DialogProps} props - The props
 * @returns {boolean | undefined} The state as the app gives it, if it does
 */
function openRead(props) {
  return props.open
}

/**
 * @param {unknown} effect - An effect the dialog made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: boolean }> }>} Whether it is a change to `open`
 */
function isOpenChange(effect) {
  return isChangeTo('open', effect)
}

/**
 * @param {boolean} open - The state, as the app has it
 * @returns {DialogInput} The dialog told it
 */
function openInput(open) {
  return { open, type: 'value' }
}

/**
 * @param {i53} id - A change to `open`
 * @param {boolean} confirmed - Whether the app took it
 * @returns {DialogInput} The dialog told it was confirmed or refused
 */
function openSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'open' }
}

/**
 * @param {unknown} _implementations - The implementations the dialog is wired with: none
 * @param {boolean} _open - The state before
 * @param {Readonly<{ set: boolean }>} op - A change
 * @returns {boolean} The state after it
 */
function applyOpen(_implementations, _open, op) {
  return op.set
}

/**
 * @returns {typeof dialog} The dialog
 */
function wired() {
  return dialog
}

/** The dialog as a ready component */
const dialogComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: dialogMessages,
  params: paramsOf,
  slots: ['default', 'title', 'description'],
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

export { dialogComponent }
