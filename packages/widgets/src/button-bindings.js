/**
 * The default bindings of the button, the toggle button, the checkbox and the switch, as data: the keyboard tables of
 * their WAI-ARIA APG patterns (https://www.w3.org/WAI/ARIA/apg/patterns/button/#keyboardinteraction, and the
 * checkbox's and the switch's), and the pointer's release. Each table's scope is its control's part name, and no
 * binding applies while the control is disabled. Where the APG leaves a choice open:
 *
 * - Space presses as it comes up, as the platform's button and checkbox do (its going down arms the press, and is
 *   kept from the platform); Enter as it goes down.
 * - The switch takes Enter as well as Space; the checkbox Space alone.
 *
 * The app uses a table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { ButtonCommand } from './button.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * @param {ButtonCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @param {readonly string[]} mouse - Its pointer input
 * @returns {ListboxBinding<ButtonCommand>} The binding, off while the control is disabled
 */
function enabled(command, keys, mouse) {
  return { ...bind(command, keys, mouse, []), unless: ['disabled'] }
}

/**
 * A control's table, in its scope
 * @param {string} scope - Its part name
 * @param {readonly string[]} keys - The keys that press it
 * @returns {Readonly<{ scope: string, bindings: readonly ListboxBinding<ButtonCommand>[] }>} The table
 */
function table(scope, keys) {
  return {
    bindings: [enabled('press', keys, []), enabled('arm', ['space'], []), enabled('pointerPress', [], ['Click:up'])],
    scope,
  }
}

/** The button's bindings, in its scope */
const buttonBindings = table('button', ['enter', 'space:up'])

/** The toggle button's bindings: the button's */
const toggleButtonBindings = buttonBindings

/** The checkbox's bindings, in its scope */
const checkboxBindings = table('checkbox', ['space:up'])

/** The switch's bindings, in its scope */
const switchBindings = table('switch', ['enter', 'space:up'])

/** The key syntax the tables are written in */
const buttonSyntax = { aliases: false, printable: false, symbols: false }

/** The key syntax the toggle button's table is written in */
const toggleButtonSyntax = buttonSyntax

/** The key syntax the checkbox's table is written in */
const checkboxSyntax = buttonSyntax

/** The key syntax the switch's table is written in */
const switchSyntax = buttonSyntax

export {
  buttonBindings,
  buttonSyntax,
  checkboxBindings,
  checkboxSyntax,
  switchBindings,
  switchSyntax,
  toggleButtonBindings,
  toggleButtonSyntax,
}
