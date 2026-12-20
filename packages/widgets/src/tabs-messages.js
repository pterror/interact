/**
 * The tabs' default messages: `moved` when a tab is reordered, as the full listbox's (listbox-order-messages.js). The
 * tab selected is read from its `aria-selected` as focus lands on it, and a tab removed by focus leaving it.
 */

import { listboxOrderMessages } from './listbox-order-messages.js'

/** @import { Messages } from './listbox-messages.js' */

/** @type {Messages} */
const tabsMessages = { ...listboxOrderMessages }

export { tabsMessages }
