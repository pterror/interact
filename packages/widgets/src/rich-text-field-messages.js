/**
 * The rich text field's default messages, in English, by the message ids of its announcements: how many suggestions
 * are shown, as they open or change. A screen reader reads its text as it is edited.
 */

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const richTextFieldMessages = {
  suggestions: (values) => (values['count'] === 1 ? '1 suggestion' : `${String(values['count'])} suggestions`),
}

export { richTextFieldMessages }
