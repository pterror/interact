/**
 * The select ready to use over options indexed from their identities in order (behavior's indexed-items.js), each
 * named by its identity: the indexed listbox's implementations, so a move costs the same however many options there
 * are.
 */

import { indexedListboxImplementations } from './indexed-listbox.js'
import { select } from './select.js'

const indexedSelect = select(indexedListboxImplementations)

export { indexedSelect }
