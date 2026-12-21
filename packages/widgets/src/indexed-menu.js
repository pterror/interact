/**
 * Menus over indexed items: the collection holds each menu's items indexed (the menubar's or the menu button's first),
 * which menu each item opens, and each item's kind, whether it is disabled, and its group. In a menu's index an item
 * is marked disabled when it is a separator, so the Neighbor (menuNeighbor, which wraps) passes over
 * separators alone, and Find finds no separator, its label empty: a disabled item stays focusable, as the APG has
 * menu items.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'

import { menuNeighbor } from './menu-neighbor.js'
import { menu } from './menu.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { MenuImplementations, MenuItemKind } from './menu.js' */

/** @typedef {number} i53 */

/**
 * Menus indexed: `menus` each menu's items (the first the menubar's or the menu button's), `opens` the menu each item
 * opening one opens (by the item's text, its rank in `menus`), and by each item's text its kind (a plain item where
 * none is given), whether it is disabled, and its group; and each group's label
 * @typedef {Readonly<{
 *   menus: readonly IndexedItems[],
 *   opens: Readonly<Record<string, i53>>,
 *   kinds: Readonly<Record<string, MenuItemKind>>,
 *   disabled: Readonly<Record<string, boolean>>,
 *   groups: Readonly<Record<string, string>>,
 *   groupLabels: Readonly<Record<string, string>>,
 * }>} IndexedMenu
 */

/** @type {IndexedItems} */
const EMPTY = { disabled: [], groups: [], items: [], labels: [], moves: [], ranks: {}, texts: [], unique: true }

/**
 * @param {IndexedMenu} collection - The menus
 * @param {ItemId | null} parent - An item opening a menu (`null`: the first menu)
 * @returns {IndexedItems} The menu's items
 */
function menuLevel(collection, parent) {
  if (parent === null) {
    return collection.menus[0] ?? EMPTY
  }
  const { opens } = collection
  const key = String(parent)
  const at = Object.hasOwn(opens, key) ? (opens[key] ?? -1) : -1
  return at === -1 ? EMPTY : (collection.menus[at] ?? EMPTY)
}

/**
 * @param {IndexedItems} level - A menu
 * @returns {i53} How many items it has
 */
function menuSize(level) {
  return level.items.length
}

/**
 * @param {IndexedMenu} collection - The menus
 * @param {ItemId} item - An item
 * @returns {MenuItemKind} What it is
 */
function menuKind(collection, item) {
  const { kinds } = collection
  const key = String(item)
  return Object.hasOwn(kinds, key) ? (kinds[key] ?? 'item') : 'item'
}

/**
 * @param {IndexedMenu} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is disabled
 */
function menuDisabled(collection, item) {
  const { disabled } = collection
  const key = String(item)
  return Object.hasOwn(disabled, key) && (disabled[key] ?? false)
}

/**
 * @param {IndexedMenu} collection - The menus
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it opens a menu
 */
function menuOpens(collection, item) {
  return Object.hasOwn(collection.opens, String(item))
}

/**
 * @param {IndexedMenu} collection - The menus
 * @param {ItemId} item - An item
 * @returns {string | null} Its group, if it has one
 */
function menuGroup(collection, item) {
  const { groups } = collection
  const key = String(item)
  return Object.hasOwn(groups, key) ? (groups[key] ?? null) : null
}

/**
 * @param {IndexedMenu} collection - The menus
 * @param {string} group - A group
 * @returns {string | null} Its label, if it has one
 */
function menuGroupLabel(collection, group) {
  const { groupLabels } = collection
  return Object.hasOwn(groupLabels, group) ? (groupLabels[group] ?? null) : null
}

/**
 * The ready implementations of menus over indexed items
 * @type {MenuImplementations<IndexedMenu, IndexedItems>}
 */
const indexedMenuImplementations = {
  applySelection: applyIndexedSet,
  disabled: menuDisabled,
  find: indexedPrefixFind,
  group: menuGroup,
  groupLabel: menuGroupLabel,
  itemsAt: indexedItemsAt,
  kind: menuKind,
  level: menuLevel,
  neighbor: menuNeighbor,
  size: menuSize,
  submenu: menuOpens,
}

/** Menus over indexed items */
const indexedMenu = menu(indexedMenuImplementations)

export {
  indexedMenu,
  indexedMenuImplementations,
  menuDisabled,
  menuGroup,
  menuGroupLabel,
  menuKind,
  menuLevel,
  menuOpens,
  menuSize,
}
