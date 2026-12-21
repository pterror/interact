/**
 * The indexed menus' implementations (indexed-menu.js) over the menus a widget holds for its menu buttons
 * (held-menus.js): the first menu is the submenu of the item whose menu button is pressed.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'

import { menuDisabled, menuGroup, menuGroupLabel, menuKind, menuLevel, menuOpens, menuSize } from './indexed-menu.js'
import { menuNeighbor } from './menu-neighbor.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { HeldMenus } from './held-menus.js' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuImplementations, MenuItemKind } from './menu.js' */

/** @typedef {HeldMenus<IndexedMenu>} Menus */

/**
 * @param {Menus} collection - The menus, and the item whose menu is the first
 * @param {ItemId | null} parent - An item opening a menu (`null`: the first)
 * @returns {IndexedItems} The menu's items
 */
function heldLevel(collection, parent) {
  return menuLevel(collection.menus, parent ?? collection.owner)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {MenuItemKind} What it is
 */
function heldKind(collection, item) {
  return menuKind(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is disabled
 */
function heldDisabled(collection, item) {
  return menuDisabled(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it opens a menu
 */
function heldSubmenu(collection, item) {
  return menuOpens(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {ItemId} item - An item
 * @returns {string | null} Its group, if it has one
 */
function heldGroup(collection, item) {
  return menuGroup(collection.menus, item)
}

/**
 * @param {Menus} collection - The menus
 * @param {string} group - A group
 * @returns {string | null} Its label, if it has one
 */
function heldGroupLabel(collection, group) {
  return menuGroupLabel(collection.menus, group)
}

/**
 * The indexed menus' implementations, over a widget's held menus
 * @type {MenuImplementations<Menus, IndexedItems>}
 */
const indexedHeldMenus = {
  applySelection: applyIndexedSet,
  disabled: heldDisabled,
  find: indexedPrefixFind,
  group: heldGroup,
  groupLabel: heldGroupLabel,
  itemsAt: indexedItemsAt,
  kind: heldKind,
  level: heldLevel,
  neighbor: menuNeighbor,
  size: menuSize,
  submenu: heldSubmenu,
}

export { indexedHeldMenus }
