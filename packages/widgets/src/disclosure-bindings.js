/**
 * The disclosure's default bindings, as data: the keyboard table of the WAI-ARIA APG disclosure pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/#keyboardinteraction), which is the button's, and the
 * pointer's release, in the scope of the disclosure's button. No binding applies while it is disabled.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { buttonBindings, buttonSyntax } from './button-bindings.js'

/** @import { ButtonCommand } from './button.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * The disclosure's bindings: the button's, in the scope of its button
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<ButtonCommand>[] }>}
 */
const disclosureBindings = { ...buttonBindings, scope: 'trigger' }

/** The key syntax the disclosure's table is written in */
const disclosureSyntax = buttonSyntax

export { disclosureBindings, disclosureSyntax }
