/**
 * The toggle button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): a button that is pressed
 * or not, as `aria-pressed` says. `pressed` is its state: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultPressed` (not pressed when neither is given). A press (Enter, Space, or the
 * pointer let go on it) flips it, a change told to the app, which settles it. `button` is its one part, drawn as a
 * `<button>` holding the app's content.
 */

import { toggleButtonMessages } from './button-messages.js'
import {
  READY_IMPLEMENTATIONS,
  applyChecked,
  buttonParams,
  checkedInput,
  isChangeTo,
  paramsInput,
  settledOf,
} from './button-parts.js'
import { toggleButton } from './button.js'

/** @import { Button, ButtonParams } from './button.js' */
/** @import { ButtonBaseProps } from './button-parts.js' */

/**
 * The toggle button's props as a component: its state (`defaultPressed` where the component keeps it)
 * @typedef {ButtonBaseProps & Readonly<{
 *   pressed?: boolean | undefined,
 *   defaultPressed?: boolean | undefined,
 * }>} ToggleButtonProps
 */

/**
 * @param {ToggleButtonProps} props - The props
 * @returns {boolean} The state as the component starts with it
 */
function pressedOf(props) {
  return props.pressed ?? props.defaultPressed ?? false
}

/**
 * @param {ToggleButtonProps} props - The props
 * @returns {ButtonParams} The toggle button's parameters
 */
function paramsOf(props) {
  return buttonParams(props, pressedOf(props))
}

/**
 * @param {ToggleButtonProps} props - The props
 * @returns {boolean | undefined} The state as the app gives it, if it does
 */
function pressedRead(props) {
  return props.pressed
}

/**
 * @param {unknown} effect - An effect the toggle button made
 * @returns {effect is Readonly<{ id: number, op: Readonly<{ set: boolean }> }>} Whether it is a change to `pressed`
 */
function isPressedChange(effect) {
  return isChangeTo('pressed', effect)
}

/**
 * @returns {Button} The toggle button
 */
function wired() {
  return toggleButton
}

/** The toggle button as a ready component */
const toggleButtonComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: toggleButtonMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
  values: {
    pressed: {
      apply: applyChecked,
      change: 'pressed',
      initial: pressedOf,
      input: checkedInput,
      isChange: isPressedChange,
      read: pressedRead,
      settled: settledOf('pressed'),
    },
  },
  widget: wired,
}

export { toggleButtonComponent }
