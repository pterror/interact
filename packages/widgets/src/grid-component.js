/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids): the app's
 * items in rows of `columns`, each drawn by the host (by default as its label) in a cell, only the rows near the view
 * drawn. `items` is the items' identities in order and `selected` the selection, as intervals (one item at most,
 * unless `multiple`); each is the app's when its prop is given (a change is told to the app, which settles it), and
 * the component's own otherwise, starting from `defaultItems` or `defaultSelected`. Enter on an item tells the app
 * (`action`, its `item` the item), as a press on it does while nothing is selected; while anything is, a press toggles
 * it, as Ctrl (Meta on a Mac) with a press or a long touch always does, and Shift with a press or an arrow selects
 * from the item last toggled. With `actions`, the name of a menu button, each item has an actions cell after its
 * own: Enter or a press on it opens the item's menu against the cell, the items `submenus` gives the item (any of
 * which may open a submenu of its own), with `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or
 * `defaultChecked`) as the menus have them (menu-parts.js), an item activated the `menuAction` event (its `item` the
 * grid's item, its `action` the menu's). The menus' items have labels and are disabled apart from the grid's
 * (`menuItemLabels`, `disabledMenuItems`). A disabled item (`disabledItems`) stays focusable and can't be selected,
 * activated or have its menu opened. The grid never changes the items.
 */

import { gridMessages } from './grid-messages.js'
import { grid } from './grid.js'
import { heldMenuItems } from './held-menus.js'
import { indexedGridImplementations } from './indexed-grid.js'
import { indexedMenus } from './menu-parts.js'
import { indexedOptions, optionLabel, optionsDepend, removalsBetween } from './options.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Interval, IntervalOp } from '@pterror/interact-behavior/range-selection' */
/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Grid, GridImplementations, GridInput, GridParams } from './grid.js' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuItemKind } from './menu.js' */

/** @typedef {number} i53 */

/**
 * The grid's props as a component. `items` are the items, in order (`defaultItems` where the component keeps them
 * itself), `itemLabels` their labels by their identities' text (an item without a label is labelled by that text),
 * and `disabledItems` those that don't apply now; `selected` the selection, as intervals (`defaultSelected` where the
 * component keeps it), `multiple` whether any number of items can be selected; `active` the item active at first; `label` its accessible name,
 * if it has no visible label; `columns` how many items a row holds, or, with `columnWidth`, as many as the grid's
 * width holds of that width; `rowHeight` a row's height and `rows` how many are in view until the renderer measures
 * the grid, and `width` its width until then (in the renderer's units: CSS pixels in the DOM); `overscan` how many
 * screens of rows are drawn beyond the view each way; `pause` how long typed text is kept for typeahead (ms), the
 * menus' too; `actions` the name of each item's actions cell (none: no actions cells), `submenus` the items of the
 * menu each item's actions cell, or a menu item, opens, with `itemKinds`, `itemGroups` and `groupLabels` as the menus
 * have them, `menuItemLabels` and `disabledMenuItems` as the items' labels and those disabled are, and `checked` their
 * items checked (`defaultChecked` where the component keeps them); `direction` the writing direction, which the
 * menus' moves into and out of submenus follow; `implementations` the implementations to swap for the ready ones
 * (`null` lets a question leave the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   selected?: readonly Interval[] | undefined,
 *   defaultSelected?: readonly Interval[] | undefined,
 *   multiple?: boolean | undefined,
 *   active?: ItemId | null | undefined,
 *   label?: string | null | undefined,
 *   columns?: number | undefined,
 *   columnWidth?: number | undefined,
 *   rowHeight?: number | undefined,
 *   rows?: number | undefined,
 *   width?: number | undefined,
 *   overscan?: number | undefined,
 *   pause?: number | undefined,
 *   actions?: string | null | undefined,
 *   submenus?: Readonly<{ [item: string]: readonly ItemId[] }> | undefined,
 *   itemKinds?: Readonly<{ [item: string]: MenuItemKind }> | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
 *   menuItemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledMenuItems?: readonly ItemId[] | undefined,
 *   checked?: readonly ItemId[] | undefined,
 *   defaultChecked?: readonly ItemId[] | undefined,
 *   direction?: 'ltr' | 'rtl' | undefined,
 *   implementations?: Partial<GridImplementations<IndexedItems, IndexedMenu, IndexedItems>> | undefined,
 * }>} GridProps
 */

/** A row's height until the props say, in CSS pixels */
const ROW_HEIGHT = 32
/** How many rows are in view until the renderer measures the grid */
const ROWS = 8
/** How long typed text is kept for typeahead, in ms */
const PAUSE = 500

/** @typedef {GridImplementations<IndexedItems, IndexedMenu, IndexedItems>} Implementations */
/** @typedef {GridInput<IndexedItems, IndexedMenu>} Input */

/**
 * @param {GridProps} props - The props
 * @returns {readonly ItemId[]} The items as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {GridProps} props - The props
 * @returns {readonly ItemId[]} The menus' items checked as the component starts with them
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? []
}

/**
 * @param {GridProps} props - The props
 * @returns {GridParams<IndexedItems, IndexedMenu>} The grid's parameters
 */
function paramsOf(props) {
  const height = props.rowHeight ?? ROW_HEIGHT
  const items = itemsOf(props)
  return {
    actions: props.actions ?? null,
    active: props.active ?? null,
    checked: checkedOf(props),
    collection: indexedOptions(items, props),
    columnWidth: props.columnWidth ?? 0,
    count: items.length,
    direction: props.direction ?? 'ltr',
    end: (props.rows ?? ROWS) * height,
    label: props.label ?? null,
    layout: { columns: props.columns ?? 1, height },
    menus: indexedMenus([], {
      disabledItems: props.disabledMenuItems,
      groupLabels: props.groupLabels,
      itemGroups: props.itemGroups,
      itemKinds: props.itemKinds,
      itemLabels: props.menuItemLabels,
      submenus: props.submenus,
    }),
    multiple: props.multiple ?? false,
    overscan: props.overscan ?? 1,
    pause: props.pause ?? PAUSE,
    selected: props.selected ?? props.defaultSelected ?? [],
    start: 0,
    width: props.width ?? 0,
  }
}

/**
 * @param {GridParams<IndexedItems, IndexedMenu>} params - New parameters
 * @returns {Input} The grid told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the grid made
 * @returns {effect is Readonly<{ id: i53, op: IntervalOp }>} Whether it is a change to the selection
 */
function isSelectedChange(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === 'selection' &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {unknown} effect - An effect the grid made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the menus' items checked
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
 * @param {unknown} _effect - An effect the grid made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the items: the grid makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the grid is wired with
 * @param {readonly ItemId[]} value - The items
 * @returns {readonly ItemId[]} The same items: the grid makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {Implementations} implementations - The implementations the grid is wired with
 * @param {readonly Interval[]} value - The selection
 * @param {IntervalOp} op - A change to it
 * @returns {readonly Interval[]} The selection after it
 */
function applySelected(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {Implementations} implementations - The implementations the grid is wired with
 * @param {readonly ItemId[]} value - The menus' items checked
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those checked after it
 */
function applyChecked(implementations, value, op) {
  return implementations.menu.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The menus' items checked, as the app has them
 * @returns {Input} The grid told them
 */
function checkedInput(value) {
  return { items: value, type: 'checked' }
}

/**
 * @param {i53} id - A change to the menus' items checked
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The grid told it was confirmed or refused
 */
function checkedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'checked' }
}

/**
 * @param {GridProps} props - The props
 * @returns {readonly ItemId[] | undefined} The menus' items checked as the app gives them, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {GridProps} props - The props
 * @param {ItemId} item - An item, or a menu item
 * @param {string} collection - The collection it is drawn from: the items, or the menus' items
 * @returns {string} Its label
 */
function gridLabel(props, item, collection) {
  return collection === heldMenuItems
    ? optionLabel({ itemLabels: props.menuItemLabels }, item)
    : optionLabel(props, item)
}

/**
 * @param {readonly ItemId[]} value - The items, in order, as the app has them
 * @param {GridProps} props - The props: the items' labels, and those disabled
 * @param {readonly ItemId[]} before - The items the grid was told before
 * @returns {Input} The grid told them, and those removed
 */
function itemsInput(value, props, before) {
  return {
    collection: indexedOptions(value, props),
    count: value.length,
    removals: removalsBetween(before, value),
    type: 'collection',
  }
}

/**
 * @param {readonly Interval[]} value - The selection, as the app has it
 * @returns {Input} The grid told it
 */
function selectedInput(value) {
  return { intervals: value, type: 'selected' }
}

/**
 * @param {i53} id - A change to the selection
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The grid told it was confirmed or refused
 */
function selectedSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * Never called: the component settles only changes the grid tells, and it tells none to the items
 * @param {i53} _id - A change to the items
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the grid takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
}

/**
 * @param {GridProps} props - The props
 * @returns {readonly Interval[]} The selection as the component starts with it
 */
function selectedOf(props) {
  return props.selected ?? props.defaultSelected ?? []
}

/**
 * @param {GridProps} props - The props
 * @returns {readonly ItemId[] | undefined} The items as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {GridProps} props - The props
 * @returns {readonly Interval[] | undefined} The selection as the app gives it, if it does
 */
function selectedRead(props) {
  return props.selected
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Grid<IndexedItems, IndexedMenu, IndexedItems>} The grid wired with them
 */
function wired(implementations) {
  return grid(implementations)
}

/** The grid as a ready component */
const gridComponent = {
  collection: 'items',
  implementations: indexedGridImplementations,
  itemLabel: gridLabel,
  messages: gridMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: {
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
      depends: optionsDepend,
      initial: itemsOf,
      input: itemsInput,
      isChange: isItemsChange,
      read: itemsRead,
      settled: itemsSettled,
    },
    selected: {
      apply: applySelected,
      change: 'selection',
      initial: selectedOf,
      input: selectedInput,
      isChange: isSelectedChange,
      read: selectedRead,
      settled: selectedSettled,
    },
  },
  widget: wired,
}

export { gridComponent }
