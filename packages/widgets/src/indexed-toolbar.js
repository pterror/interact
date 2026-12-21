/**
 * The toolbar ready to use over buttons indexed from their identities in order (behavior's indexed-items.js), each
 * named by its label: the indexed listbox's implementations, but a Neighbor that wraps at the ends and moves to a
 * disabled button too; and the indexed held menus' (indexed-held-menus.js) for its menu buttons.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { indexedHeldMenus } from './indexed-held-menus.js'
import { toolbarNeighbor } from './toolbar-neighbor.js'
import { toolbar } from './toolbar.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { ToolbarImplementations } from './toolbar.js' */

/**
 * The implementations the toolbar is wired with here
 * @type {ToolbarImplementations<IndexedItems, IndexedMenu, IndexedItems>}
 */
const indexedToolbarImplementations = {
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: noneGrouped,
  itemsAt: indexedItemsAt,
  menu: indexedHeldMenus,
  neighbor: toolbarNeighbor,
}

const indexedToolbar = toolbar(indexedToolbarImplementations)

export { indexedToolbar, indexedToolbarImplementations }
