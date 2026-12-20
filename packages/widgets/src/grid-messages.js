/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const gridMessages = {
  selectedAll: (values) => `All ${String(values['count'])} items selected`,
}

export { gridMessages }
