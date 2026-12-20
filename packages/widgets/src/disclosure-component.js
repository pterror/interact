/**
 * The disclosure of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/): a button that shows and
 * hides a panel. `open` is its state: the app's when its prop is given, and the component's own otherwise, starting
 * from `defaultOpen` (closed when neither is given). A press on the button (Enter, Space, or the pointer let go on it)
 * flips it, a change told to the app, which settles it. `trigger` is the button, drawn as a `<button>` holding the
 * `summary` slot, and `panel` the panel, holding the default slot and hidden while the disclosure is closed.
 */

import {
  READY_IMPLEMENTATIONS,
  applyChecked,
  buttonParams,
  checkedInput,
  isChangeTo,
  paramsInput,
  settledOf,
} from './button-parts.js'
import { disclosureMessages } from './disclosure-messages.js'
import { disclosure } from './disclosure.js'

/** @import { ButtonParams } from './button.js' */
/** @import { Disclosure } from './disclosure.js' */
/** @import { ButtonBaseProps } from './button-parts.js' */

/**
 * The disclosure's props as a component: its state (`defaultOpen` where the component keeps it)
 * @typedef {ButtonBaseProps & Readonly<{
 *   open?: boolean | undefined,
 *   defaultOpen?: boolean | undefined,
 * }>} DisclosureProps
 */

/**
 * @param {DisclosureProps} props - The props
 * @returns {boolean} The state as the component starts with it
 */
function openOf(props) {
  return props.open ?? props.defaultOpen ?? false
}

/**
 * @param {DisclosureProps} props - The props
 * @returns {ButtonParams} The disclosure's parameters
 */
function paramsOf(props) {
  return buttonParams(props, openOf(props))
}

/**
 * @param {DisclosureProps} props - The props
 * @returns {boolean | undefined} The state as the app gives it, if it does
 */
function openRead(props) {
  return props.open
}

/**
 * @param {unknown} effect - An effect the disclosure made
 * @returns {effect is Readonly<{ id: number, op: Readonly<{ set: boolean }> }>} Whether it is a change to `open`
 */
function isOpenChange(effect) {
  return isChangeTo('open', effect)
}

/**
 * @returns {Disclosure} The disclosure
 */
function wired() {
  return disclosure
}

/** The disclosure as a ready component */
const disclosureComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: disclosureMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['summary', 'default'],
  values: {
    open: {
      apply: applyChecked,
      change: 'open',
      initial: openOf,
      input: checkedInput,
      isChange: isOpenChange,
      read: openRead,
      settled: settledOf('open'),
    },
  },
  widget: wired,
}

export { disclosureComponent }
