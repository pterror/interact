/**
 * The checkbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/): checked, not, or (the
 * third state) `mixed`. `checked` is its state: the app's when its prop is given, and the component's own otherwise,
 * starting from `defaultChecked` (not checked when neither is given). A press (Space, or the pointer let go on it)
 * flips it, a mixed one becoming checked, a change told to the app, which settles it; with `triState`, the APG's
 * mixed checkbox, a press cycles mixed, checked, unchecked and mixed again. `checkbox` is its one part,
 * holding the app's content, which names it.
 */

import { checkboxMessages } from './button-messages.js'
import {
  READY_IMPLEMENTATIONS,
  applyChecked,
  buttonParams,
  checkedInput,
  isChangeTo,
  paramsInput,
  settledOf,
} from './button-parts.js'
import { checkbox } from './button.js'

/** @import { Button, ButtonParams } from './button.js' */
/** @import { ButtonBaseProps } from './button-parts.js' */

/**
 * The checkbox's props as a component: its state (`defaultChecked` where the component keeps it)
 * @typedef {ButtonBaseProps & Readonly<{
 *   checked?: boolean | 'mixed' | undefined,
 *   defaultChecked?: boolean | 'mixed' | undefined,
 *   triState?: boolean | undefined,
 * }>} CheckboxProps
 */

/**
 * @param {CheckboxProps} props - The props
 * @returns {boolean | 'mixed'} The state as the component starts with it
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? false
}

/**
 * @param {CheckboxProps} props - The props
 * @returns {ButtonParams} The checkbox's parameters
 */
function paramsOf(props) {
  return { ...buttonParams(props, checkedOf(props)), triState: props.triState ?? false }
}

/**
 * @param {CheckboxProps} props - The props
 * @returns {boolean | 'mixed' | undefined} The state as the app gives it, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {unknown} effect - An effect the checkbox made
 * @returns {effect is Readonly<{ id: number, op: Readonly<{ set: boolean | 'mixed' }> }>} Whether it is a change to `checked`
 */
function isCheckedChange(effect) {
  return isChangeTo('checked', effect)
}

/**
 * @returns {Button} The checkbox
 */
function wired() {
  return checkbox
}

/** The checkbox as a ready component */
const checkboxComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: checkboxMessages,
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

export { checkboxComponent }
