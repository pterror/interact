/**
 * The default messages of the button, the toggle button, the checkbox and the switch: none, since they announce
 * nothing. A control's state is read from its `aria-pressed` or `aria-checked` as it changes.
 */

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const buttonMessages = {}

/** The toggle button's messages: the button's */
const toggleButtonMessages = buttonMessages

/** The checkbox's messages: the button's */
const checkboxMessages = buttonMessages

/** The switch's messages: the button's */
const switchMessages = buttonMessages

export { buttonMessages, checkboxMessages, switchMessages, toggleButtonMessages }
