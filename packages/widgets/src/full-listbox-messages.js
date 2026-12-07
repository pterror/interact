/**
 * The full listbox's default messages, in English: the listbox's and those of its order.
 */

import { listboxMessages } from './listbox-messages.js'
import { listboxOrderMessages } from './listbox-order-messages.js'

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const fullListboxMessages = { ...listboxMessages, ...listboxOrderMessages }

export { fullListboxMessages }
