/**
 * The listbox ready to use over options indexed from their identities in order (behavior's indexed-items.js), each
 * named by its identity: every question answered in place, by behavior's indexed implementations, so a move costs
 * the same however many options there are.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedGroup } from '@pterror/interact-behavior/indexed-group'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'

import { listbox } from './listbox.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ListboxImplementations } from './listbox.js' */

/**
 * The implementations the listbox is wired with here
 * @type {ListboxImplementations<IndexedItems>}
 */
const indexedListboxImplementations = {
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: indexedGroup,
  itemsAt: indexedItemsAt,
  neighbor: indexedNeighbor,
}

const indexedListbox = listbox(indexedListboxImplementations)

export { indexedListbox, indexedListboxImplementations }
