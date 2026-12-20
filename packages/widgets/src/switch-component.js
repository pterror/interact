/**
 * The switch of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/switch/): on or off. `checked` is its
 * state: the app's when its prop is given, and the component's own otherwise, starting from `defaultChecked` (off
 * when neither is given). A press (Enter, Space, or the pointer let go on it) flips it, a change told to the app,
 * which settles it. `switch` is its one part, holding the app's content, which names it.
 */

import { switchMessages } from './button-messages.js'
import {
  READY_IMPLEMENTATIONS,
  applyChecked,
  buttonParams,
  checkedInput,
  isChangeTo,
  paramsInput,
  settledOf,
} from './button-parts.js'
import { switchWidget } from './button.js'

/** @import { Button, ButtonParams } from './button.js' */
/** @import { ButtonBaseProps } from './button-parts.js' */

/**
 * The switch's props as a component: its state (`defaultChecked` where the component keeps it)
 * @typedef {ButtonBaseProps & Readonly<{
 *   checked?: boolean | undefined,
 *   defaultChecked?: boolean | undefined,
 * }>} SwitchProps
 */

/**
 * @param {SwitchProps} props - The props
 * @returns {boolean} The state as the component starts with it
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? false
}

/**
 * @param {SwitchProps} props - The props
 * @returns {ButtonParams} The switch's parameters
 */
function paramsOf(props) {
  return buttonParams(props, checkedOf(props))
}

/**
 * @param {SwitchProps} props - The props
 * @returns {boolean | undefined} The state as the app gives it, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {unknown} effect - An effect the switch made
 * @returns {effect is Readonly<{ id: number, op: Readonly<{ set: boolean }> }>} Whether it is a change to `checked`
 */
function isCheckedChange(effect) {
  return isChangeTo('checked', effect)
}

/**
 * @returns {Button} The switch
 */
function wired() {
  return switchWidget
}

/** The switch as a ready component */
const switchComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: switchMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
  values: {
    checked: {
      apply: applyChecked,
      change: 'checked',
      initial: checkedOf,
      input: checkedInput,
      isChange: isCheckedChange,
      read: checkedRead,
      settled: settledOf('checked'),
    },
  },
  widget: wired,
}

export { switchComponent }
