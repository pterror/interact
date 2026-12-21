/**
 * The tree ready to use over items nested in memory (behavior's nested-children.js), each branch's children read as
 * one page, laid out in rows of one height: the nodes shown are indexed in reading order (behavior's
 * indexed-items.js), so a move, a search or a reveal costs the same however many there are, and whether a node is
 * under a branch is looked up among the nodes held (behavior's tree-cache.js); and the indexed held menus'
 * (indexed-held-menus.js) for a treegrid's actions cells.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'
import { nestedChildren } from '@pterror/interact-behavior/nested-children'
import { rows } from '@pterror/interact-behavior/rows'
import { cacheContains } from '@pterror/interact-behavior/tree-cache'

import { indexedHeldMenus } from './indexed-held-menus.js'
import { tree } from './tree.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { NestedItems } from '@pterror/interact-behavior/nested-children' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { TreeImplementations } from './tree.js' */

/**
 * The implementations the tree is wired with here
 * @type {TreeImplementations<NestedItems, Readonly<{ height: number }>, IndexedMenu, IndexedItems>}
 */
const indexedTreeImplementations = {
  applyExpansion: applyIndexedSet,
  applySelection: applyIndexedSet,
  children: nestedChildren,
  contains: cacheContains,
  find: indexedPrefixFind,
  itemsAt: indexedItemsAt,
  layout: rows,
  locate: indexedLocate,
  menu: indexedHeldMenus,
  neighbor: indexedNeighbor,
}

const indexedTree = tree(indexedTreeImplementations)

export { indexedTree, indexedTreeImplementations }
