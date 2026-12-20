/**
 * The tree's default messages, in English.
 */

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const treeMessages = {
  selectedAll: (values) => `All ${String(values['count'])} items selected`,
}

export { treeMessages }
