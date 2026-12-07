/**
 * The full listbox's default bindings, as data: the listbox's (listbox-bindings.js) and those each feature composed
 * into it brings, in one table in the listbox's scope. Typeahead's come first, so that Space types while text is
 * typed. Reordering by drag binds nothing: pointer input goes to the gesture as it is, and the release that ends a
 * drag activates nothing.
 */

import { listboxBindings } from './listbox-bindings.js'
import { listboxRangeSelectionBindings } from './listbox-range-selection-bindings.js'
import { listboxReorderBindings } from './listbox-reorder-bindings.js'
import { listboxTypeaheadBindings } from './listbox-typeahead-bindings.js'
import { listboxWindowingBindings } from './listbox-windowing-bindings.js'

/** @import { FullListboxCommand } from './full-listbox.js' */
/** @import { ListboxBinding } from './listbox-bindings.js' */

/**
 * The full listbox's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<FullListboxCommand>[] }>}
 */
const fullListboxBindings = {
  bindings: [
    ...listboxTypeaheadBindings,
    ...listboxBindings.bindings,
    ...listboxRangeSelectionBindings,
    ...listboxWindowingBindings,
    ...listboxReorderBindings,
  ],
  scope: listboxBindings.scope,
}

/** The key syntax the table is written in: `printable` for typeahead */
const fullListboxSyntax = { aliases: false, printable: true, symbols: false }

export { fullListboxBindings, fullListboxSyntax }
