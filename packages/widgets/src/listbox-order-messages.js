/**
 * The messages of a listbox's order (listbox-order.js), in English: `moved` when an option is reordered. An option is
 * named by its identity; an app whose options have other names words them with its own messages.
 */

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const listboxOrderMessages = {
  moved: (values) =>
    `${String(values['item'])} moved ${values['after'] === true ? 'after' : 'before'} ${String(values['target'])}`,
}

export { listboxOrderMessages }
