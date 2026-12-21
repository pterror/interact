/**
 * The tabs ready to use over tabs indexed from their identities in order (behavior's indexed-items.js), each named by
 * its identity: the indexed listbox's implementations, but a Neighbor that wraps at the ends, the indexed order's
 * `apply`, and the indexed label.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLabel } from '@pterror/interact-behavior/indexed-label'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { applyIndexedItems } from './apply-items.js'
import { tabsNeighbor } from './tabs-neighbor.js'
import { tabs } from './tabs.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { TabsImplementations } from './tabs.js' */

/**
 * The implementations the tabs are wired with here
 * @type {TabsImplementations<IndexedItems>}
 */
const indexedTabsImplementations = {
  applyOrder: applyIndexedItems,
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: noneGrouped,
  itemsAt: indexedItemsAt,
  label: indexedLabel,
  neighbor: tabsNeighbor,
}

const indexedTabs = tabs(indexedTabsImplementations)

export { indexedTabs, indexedTabsImplementations }
