/**
 * The popup's default bindings, as data: its button's, as the APG's button
 * (https://www.w3.org/WAI/ARIA/apg/patterns/button/#keyboardinteraction) and disclosure have them (Enter as it goes
 * down, Space as it comes up, its going down arming the press and kept from the platform, and the pointer's release
 * on the button), in the button's scope; and Escape closing it with focus anywhere in it, as a dialog's does
 * (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/#keyboardinteraction), in the popup's scope while it is open.
 * Tab and Shift+Tab aren't bound: in a non-modal dialog they go on through the page, and focus leaving the popup
 * closes it. No binding applies while it is disabled.
 *
 * The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or replaces them.
 */

import { bind } from './listbox-bindings.js'

/** @import { PopupCommand } from './popup.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {PopupCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} mouse - Its pointer input
 * @param {readonly string[]} when - The states it applies in
 * @returns {ListboxBinding<PopupCommand>} The binding, off while the popup is disabled
 */
function enabled(command, keys, mouse, when) {
  return { ...bind(command, keys, mouse, when), unless: ['disabled'] }
}

/** @typedef {Readonly<{ scope: string, bindings: readonly ListboxBinding<PopupCommand>[] }>} PopupTable */

/**
 * The button's bindings, in its scope
 * @type {PopupTable}
 */
const popupBindings = {
  bindings: [
    enabled('press', ['enter', 'space:up'], [], []),
    enabled('arm', ['space'], [], []),
    enabled('pointerPress', [], ['Click:up'], []),
  ],
  scope: 'trigger',
}

/**
 * Closing, in the popup's scope while it is open
 * @type {PopupTable}
 */
const popupCloseBindings = { bindings: [enabled('close', ['escape'], [], ['open'])], scope: 'popup' }

/**
 * Both tables: what the ready popup is bound by
 * @type {readonly PopupTable[]}
 */
const popupTables = [popupBindings, popupCloseBindings]

/** The key syntax the tables are written in */
const popupSyntax = { aliases: false, printable: false, symbols: false }

export { popupBindings, popupCloseBindings, popupSyntax, popupTables }
