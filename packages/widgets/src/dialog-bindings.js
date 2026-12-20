/**
 * The dialog's default bindings, as data: the keyboard table of the WAI-ARIA APG modal dialog
 * (https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/#keyboardinteraction): Escape closes it. Tab and Shift+Tab go
 * round the elements in it by the renderer's modality, which also makes everything else inert. Its scope is the
 * dialog's part name.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { DialogCommand } from './dialog.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * The dialog's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<DialogCommand>[] }>}
 */
const dialogBindings = { bindings: [bind('close', ['escape'], [], [])], scope: 'dialog' }

/** The key syntax the table is written in */
const dialogSyntax = { aliases: false, printable: false, symbols: false }

export { dialogBindings, dialogSyntax }
