/**
 * The button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): the app's content, which a press
 * (Enter, Space, or the pointer let go on it) tells the app as `press`. `button` is its one part, drawn as a `<button>`.
 */

import { buttonMessages } from './button-messages.js'
import { READY_IMPLEMENTATIONS, buttonParams, paramsInput } from './button-parts.js'
import { button } from './button.js'

/** @import { Button, ButtonParams } from './button.js' */
/** @import { ButtonBaseProps } from './button-parts.js' */

/**
 * The button's props as a component
 * @typedef {ButtonBaseProps} ButtonProps
 */

/**
 * @param {ButtonProps} props - The props
 * @returns {ButtonParams} The button's parameters
 */
function paramsOf(props) {
  return buttonParams(props, false)
}

/**
 * @returns {Button} The button
 */
function wired() {
  return button
}

/** The button as a ready component */
const buttonComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: buttonMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
  values: {},
  widget: wired,
}

export { buttonComponent }
