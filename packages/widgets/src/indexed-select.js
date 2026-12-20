/**
 * The select ready to use over options indexed from their identities in order (behavior's indexed-items.js), each
 * named by its identity: the indexed listbox's implementations and Find, so a move or a find costs the same however
 * many options there are.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'

import { select } from './select.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { SelectImplementations } from './select.js' */

/**
 * The implementations the select is wired with here
 * @type {SelectImplementations<IndexedItems>}
 */
const indexedSelectImplementations = {
  applySelection: applyIndexedSet,
  find: indexedPrefixFind,
  itemsAt: indexedItemsAt,
  neighbor: indexedNeighbor,
}

const indexedSelect = select(indexedSelectImplementations)

export { indexedSelect, indexedSelectImplementations }
