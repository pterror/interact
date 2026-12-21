/**
 * What the components of the menu button and the menubar share: their props, read into the menus' parameters and
 * their collection, and the values they bind.
 */

import { indexOptions } from '@pterror/interact-behavior/indexed-items'

import { menu } from './menu.js'
import { optionLabel } from './options.js'

/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { Menu, MenuImplementations, MenuInput, MenuItemKind, MenuParams } from './menu.js' */

/** @typedef {number} i53 */

/** How long typed text is kept for typeahead when `pause` isn't given (ms) */
const PAUSE = 500

/**
 * The menus' props as a component. `items` are the items of the menubar or of the menu button's menu, in order
 * (`defaultItems` where the component keeps them itself), and `submenus` the items of the submenu each item opens, by
 * its identity's text; `itemLabels` every item's label by its identity's text (what an item is drawn as by default,
 * and typeahead finds it by; one without a label is labelled by that text); `disabledItems` those that don't apply
 * now; `itemKinds` each item that isn't a plain item: a checkbox or radio item, or a separator; `itemGroups` each
 * item's group, a run of items drawn together and named by `groupLabels`, the radio items of one group checked one at
 * most; `checked` the checkbox and radio items checked (`defaultChecked` where the component keeps them); `label` the
 * accessible name, if there is no visible one; `direction` the writing direction; `pause` how long typed text is kept
 * for typeahead (ms, 500 when not given); `implementations` the implementations to swap for the ready ones
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   submenus?: Readonly<{ [item: string]: readonly ItemId[] }> | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   itemKinds?: Readonly<{ [item: string]: MenuItemKind }> | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
 *   checked?: readonly ItemId[] | undefined,
 *   defaultChecked?: readonly ItemId[] | undefined,
 *   label?: string | null | undefined,
 *   direction?: 'ltr' | 'rtl' | undefined,
 *   pause?: number | undefined,
 *   implementations?: Partial<MenuImplementations<IndexedMenu, IndexedItems>> | undefined,
 * }>} MenuProps
 */

/** @typedef {MenuImplementations<IndexedMenu, IndexedItems>} Implementations */
/** @typedef {MenuInput<IndexedMenu>} Input */

/**
 * @param {MenuProps} props - The props
 * @returns {readonly ItemId[]} The first menu's items as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {MenuProps} props - The props
 * @returns {readonly ItemId[]} The items checked as the component starts with them
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? []
}

/**
 * @param {MenuProps} props - The props: labels and kinds
 * @param {readonly ItemId[]} items - A menu's items
 * @returns {IndexedItems} Them indexed, a separator marked disabled for the Neighbor to pass over (Find matches none, its
 *   label empty)
 */
function levelOf(props, items) {
  const kinds = props.itemKinds ?? {}
  return indexOptions(
    items.map((id) => ({ disabled: kinds[String(id)] === 'separator', id, label: optionLabel(props, id) })),
  )
}

/**
 * @param {readonly ItemId[]} items - The first menu's items
 * @param {MenuProps} props - The props
 * @returns {IndexedMenu} The menus indexed
 */
function indexedMenus(items, props) {
  const submenus = props.submenus ?? {}
  const parents = Object.keys(submenus)
  /** @type {Record<string, boolean>} */
  const disabled = {}
  for (const item of props.disabledItems ?? []) {
    disabled[String(item)] = true
  }
  return {
    disabled,
    groupLabels: props.groupLabels ?? {},
    groups: props.itemGroups ?? {},
    kinds: props.itemKinds ?? {},
    menus: [levelOf(props, items), ...parents.map((parent) => levelOf(props, submenus[parent] ?? []))],
    opens: Object.fromEntries(parents.map((parent, /** @type {i53} */ at) => [parent, at + 1])),
  }
}

/**
 * @param {MenuProps} props - The props
 * @returns {readonly unknown[]} What the collection is made from beside the first menu's items
 */
function menusDepend(props) {
  return [
    props.submenus ?? null,
    props.itemLabels ?? null,
    props.disabledItems ?? null,
    props.itemKinds ?? null,
    props.itemGroups ?? null,
    props.groupLabels ?? null,
  ]
}

/**
 * @param {MenuProps} props - The props
 * @param {boolean} bar - Whether they are a menubar
 * @returns {MenuParams<IndexedMenu>} The menus' parameters
 */
function menuParams(props, bar) {
  return {
    bar,
    checked: checkedOf(props),
    collection: indexedMenus(itemsOf(props), props),
    direction: props.direction ?? 'ltr',
    label: props.label ?? null,
    namespace: '',
    pause: props.pause ?? PAUSE,
  }
}

/**
 * @param {MenuParams<IndexedMenu>} params - New parameters
 * @returns {Input} The menus told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the menus made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the items checked
 */
function isCheckedChange(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === 'checked' &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {unknown} _effect - An effect the menus made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the items: the menus make none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the menus are wired with
 * @param {readonly ItemId[]} value - The first menu's items
 * @returns {readonly ItemId[]} The same items: the menus make no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {Implementations} implementations - The implementations the menus are wired with
 * @param {readonly ItemId[]} value - The items checked
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those checked after it
 */
function applyChecked(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The first menu's items, as the app has them
 * @param {MenuProps} props - The props: the rest of the menus
 * @returns {Input} The menus told them
 */
function itemsInput(value, props) {
  return { collection: indexedMenus(value, props), type: 'collection' }
}

/**
 * @param {readonly ItemId[]} value - The items checked, as the app has them
 * @returns {Input} The menus told them
 */
function checkedInput(value) {
  return { items: value, type: 'selected' }
}

/**
 * @param {i53} id - A change to the items checked
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The menus told it was confirmed or refused
 */
function checkedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'checked' }
}

/**
 * Never called: the component settles only changes the menus tell, and they tell none to the items
 * @param {i53} _id - A change to the items
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the menus take no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
}

/**
 * @param {MenuProps} props - The props
 * @returns {readonly ItemId[] | undefined} The first menu's items as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {MenuProps} props - The props
 * @returns {readonly ItemId[] | undefined} The items checked as the app gives them, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Menu<IndexedMenu, IndexedItems>} The menus wired with them
 */
function wired(implementations) {
  return menu(implementations)
}

/** The values the menus' components bind: the first menu's items, and the items checked */
const MENU_VALUES = {
  checked: {
    apply: applyChecked,
    change: 'checked',
    initial: checkedOf,
    input: checkedInput,
    isChange: isCheckedChange,
    read: checkedRead,
    settled: checkedSettled,
  },
  items: {
    apply: applyItems,
    change: 'items',
    depends: menusDepend,
    initial: itemsOf,
    input: itemsInput,
    isChange: isItemsChange,
    read: itemsRead,
    settled: itemsSettled,
  },
}

export { indexedMenuImplementations as READY_MENU_IMPLEMENTATIONS } from './indexed-menu.js'
export { MENU_VALUES, indexedMenus, menuParams, paramsInput, wired }
