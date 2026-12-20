/**
 * The toolbar ready to use over buttons indexed from their identities in order (behavior's indexed-items.js), each
 * named by its label: the indexed listbox's implementations, but a Neighbor that wraps at the ends and moves to a
 * disabled button too.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { toolbarNeighbor } from './toolbar-neighbor.js'
import { toolbar } from './toolbar.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ListboxImplementations } from './listbox.js' */

/**
 * The implementations the toolbar is wired with here
 * @type {ListboxImplementations<IndexedItems>}
 */
const indexedToolbarImplementations = {
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: noneGrouped,
  itemsAt: indexedItemsAt,
  neighbor: toolbarNeighbor,
}

const indexedToolbar = toolbar(indexedToolbarImplementations)

export { indexedToolbar, indexedToolbarImplementations }
