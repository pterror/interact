/**
 * The toolbar ready to use over buttons indexed from their identities in order (behavior's indexed-items.js), each
 * named by its label: the indexed listbox's implementations, but a Neighbor that wraps at the ends and moves to a
 * disabled button too; and the indexed menus' (indexed-menu.js) for its menu buttons, the first menu the one the tool
 * whose menu is shown opens.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { menuDisabled, menuGroup, menuGroupLabel, menuKind, menuLevel, menuOpens, menuSize } from './indexed-menu.js'
import { menuNeighbor } from './menu-neighbor.js'
import { toolbarNeighbor } from './toolbar-neighbor.js'
import { toolbar } from './toolbar.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuImplementations, MenuItemKind } from './menu.js' */
/** @import { ToolbarImplementations, ToolMenus } from './toolbar.js' */

/** @typedef {ToolMenus<IndexedMenu>} Menus */

/**
 * @param {Menus} collection - The menus, and the tool whose menu is the first
 * @param {ItemId | null} parent - An item opening a menu (`null`: the tool's)
 * @returns {IndexedItems} The menu's items
 */
function toolLevel(collection, parent) {
  return menuLevel(collection.menus, parent ?? collection.tool)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {MenuItemKind} What it is
 */
function toolKind(collection, item) {
  return menuKind(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is disabled
 */
function toolDisabled(collection, item) {
  return menuDisabled(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it opens a menu
 */
function toolSubmenu(collection, item) {
  return menuOpens(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {string | null} Its group, if it has one
 */
function toolGroup(collection, item) {
  return menuGroup(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {string} group - A group
 * @returns {string | null} Its label, if it has one
 */
function toolGroupLabel(collection, group) {
  return menuGroupLabel(collection.menus, group)
}

/**
 * The indexed menus' implementations, over a toolbar's menus
 * @type {MenuImplementations<Menus, IndexedItems>}
 */
const toolMenuImplementations = {
  applySelection: applyIndexedSet,
  disabled: toolDisabled,
  find: indexedPrefixFind,
  group: toolGroup,
  groupLabel: toolGroupLabel,
  itemsAt: indexedItemsAt,
  kind: toolKind,
  level: toolLevel,
  neighbor: menuNeighbor,
  size: menuSize,
  submenu: toolSubmenu,
}

/**
 * The implementations the toolbar is wired with here
 * @type {ToolbarImplementations<IndexedItems, IndexedMenu, IndexedItems>}
 */
const indexedToolbarImplementations = {
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: noneGrouped,
  itemsAt: indexedItemsAt,
  menu: toolMenuImplementations,
  neighbor: toolbarNeighbor,
}

const indexedToolbar = toolbar(indexedToolbarImplementations)

export { indexedToolbar, indexedToolbarImplementations }
