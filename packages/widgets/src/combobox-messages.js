/**
 * The combobox's default messages, in English, by the message ids of its announcements: how many options a query
 * found, as the listbox shows them.
 */

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const comboboxMessages = {
  found: (values) => (values['count'] === 1 ? '1 option' : `${String(values['count'])} options`),
}

export { comboboxMessages }
