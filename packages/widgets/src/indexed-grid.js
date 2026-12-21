/**
 * The layout grid ready to use over items indexed from their identities in order (behavior's indexed-items.js), laid
 * out in rows of one height: every question answered in place, by behavior's indexed implementations, so a move or a
 * search costs the same however many items there are; and the indexed held menus' (indexed-held-menus.js) for its
 * actions cells.
 */

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { gridRows } from '@pterror/interact-behavior/grid-rows'
import { indexedCompare } from '@pterror/interact-behavior/indexed-compare'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'

import { grid } from './grid.js'
import { indexedHeldMenus } from './indexed-held-menus.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { GridImplementations } from './grid.js' */
/** @import { IndexedMenu } from './indexed-menu.js' */

/**
 * The implementations the grid is wired with here
 * @type {GridImplementations<IndexedItems, IndexedMenu, IndexedItems>}
 */
const indexedGridImplementations = {
  applySelection: applyIntervals,
  compare: indexedCompare,
  disabled: indexedDisabled,
  find: indexedPrefixFind,
  itemsAt: indexedItemsAt,
  layout: gridRows,
  locate: indexedLocate,
  menu: indexedHeldMenus,
  neighbor: indexedNeighbor,
}

const indexedGrid = grid(indexedGridImplementations)

export { indexedGrid, indexedGridImplementations }
