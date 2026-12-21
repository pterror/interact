/**
 * The tree view of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/treeview/): nodes in branches, drawn by
 * the host (by default as their labels), only those near the view drawn. `items` is the top level's nodes in order and
 * `itemChildren` each branch's children, by its identity's text (a node with an entry is a branch, though it is
 * empty); a branch's children read from the host instead (`implementations: { children: null }` and a `children`
 * host implementation) come a page at a time as they come into view. `expanded` is the branches open and `selected`
 * the nodes selected (one at most, unless `multiple`); each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultExpanded` or
 * `defaultSelected`. Enter on a node that isn't a branch tells the app (`action`, its `item` the node); on a branch it
 * opens or closes it, or, with `branchAction` `activate`, tells the app too. A disabled
 * node (`disabledItems`) stays focusable and can't be selected or activated. The tree never changes the nodes.
 *
 * With `columns`, it is the APG's treegrid (https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/): each node a row of
 * cells, one per column, each drawn by the host from the collection the column names (by default the first column as
 * the node's label, the others empty). Right and Left go into and along a row's cells, and open and close a branch
 * from its row; Home and End go to the row's first and last cells; Enter on a cell tells the app its node and column
 * (`action`, with `column`). With `actions`, the name of a menu button, each row has an actions cell after its columns:
 * Enter or a press on it opens the node's menu against the cell, the items `submenus` gives the node (any of which may
 * open a submenu of its own), with `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as
 * the menus have them (menu-parts.js), an item activated the `menuAction` event (its `item` the node, its `action`
 * the menu's). The menus' items have labels and are disabled apart from the nodes (`menuItemLabels`,
 * `disabledMenuItems`).
 */

import { heldMenuItems } from './held-menus.js'
import { indexedTreeImplementations } from './indexed-tree.js'
import { indexedMenus } from './menu-parts.js'
import { optionLabel } from './options.js'
import { treeMessages } from './tree-messages.js'
import { tree } from './tree.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { NestedItems } from '@pterror/interact-behavior/nested-children' */
/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedMenu } from './indexed-menu.js' */
/** @import { MenuItemKind } from './menu.js' */
/** @import { Tree, TreeImplementations, TreeInput, TreeParams } from './tree.js' */

/** @typedef {number} i53 */

/**
 * The tree's props as a component. `items` are the top level's nodes, in order (`defaultItems` where the component
 * keeps them itself), `itemChildren` each branch's children, `itemLabels` each node's label, both by its identity's
 * text (a node without a label is labelled by that text), and `disabledItems` the nodes that don't apply now;
 * `expanded` the branches open (`defaultExpanded` where the component keeps them) and `selected` the nodes selected
 * (`defaultSelected`), `multiple` whether any number can be; `active` the node active at first; `label` its accessible
 * name, if it has no visible label; `rowHeight` a node's height and `rows` how many are in view until the renderer
 * measures the tree, and `width` its width until then (in the renderer's units: CSS pixels in the DOM); `overscan` how
 * many screens of nodes are drawn beyond the view each way; `pause` how long typed text is kept for typeahead (ms), the
 * menus' too; `columns` the collections a treegrid's columns draw, in order (none: a tree), and `columnHeaders` the
 * text of its column headers, by column (none: no header row); `actions` the name of a treegrid's actions cells (none:
 * no actions cells), `submenus` the items of the menu each node's actions cell, or a menu item, opens, with
 * `itemKinds`, `itemGroups` and `groupLabels` as the menus have them, `menuItemLabels` and `disabledMenuItems` as
 * the nodes' labels and those disabled are, and `checked` their items checked (`defaultChecked` where the component
 * keeps them); `direction` the writing direction, which the menus' moves into and out of submenus follow;
 * `branchAction` what Enter does on a branch (`toggle`,
 * the default, or `activate`); `implementations` the implementations to swap for the ready ones (`null` lets a question leave
 * the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemChildren?: Readonly<{ [item: string]: readonly ItemId[] }> | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   expanded?: readonly ItemId[] | undefined,
 *   defaultExpanded?: readonly ItemId[] | undefined,
 *   selected?: readonly ItemId[] | undefined,
 *   defaultSelected?: readonly ItemId[] | undefined,
 *   multiple?: boolean | undefined,
 *   active?: ItemId | null | undefined,
 *   label?: string | null | undefined,
 *   rowHeight?: number | undefined,
 *   rows?: number | undefined,
 *   width?: number | undefined,
 *   overscan?: number | undefined,
 *   pause?: number | undefined,
 *   columns?: readonly string[] | undefined,
 *   columnHeaders?: readonly string[] | undefined,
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
 *   branchAction?: 'toggle' | 'activate' | undefined,
 *   implementations?: Partial<TreeImplementations<NestedItems, Layout, IndexedMenu, IndexedItems>> | undefined,
 * }>} TreeProps
 */

/** A node's height until the props say, in CSS pixels */
const ROW_HEIGHT = 32
/** How many nodes are in view until the renderer measures the tree */
const ROWS = 8
/** How long typed text is kept for typeahead, in ms */
const PAUSE = 500

/** @typedef {Readonly<{ height: number }>} Layout */
/** @typedef {TreeImplementations<NestedItems, Layout, IndexedMenu, IndexedItems>} Implementations */
/** @typedef {TreeInput<NestedItems, Layout, IndexedMenu>} Input */

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[]} The top level's nodes as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {readonly ItemId[]} items - The top level's nodes
 * @param {TreeProps} props - The props: the branches' children, the labels and the nodes disabled
 * @returns {NestedItems} The nodes, nested
 */
function nestedOf(items, props) {
  return {
    children: props.itemChildren ?? {},
    disabled: Object.fromEntries((props.disabledItems ?? []).map((item) => [String(item), true])),
    labels: props.itemLabels ?? {},
    roots: items,
  }
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[]} The menus' items checked as the component starts with them
 */
function checkedOf(props) {
  return props.checked ?? props.defaultChecked ?? []
}

/**
 * @param {TreeProps} props - The props
 * @returns {TreeParams<NestedItems, Layout, IndexedMenu>} The tree's parameters
 */
function paramsOf(props) {
  const height = props.rowHeight ?? ROW_HEIGHT
  return {
    actions: props.actions ?? null,
    branchAction: props.branchAction ?? 'toggle',
    active: props.active ?? null,
    checked: checkedOf(props),
    collection: nestedOf(itemsOf(props), props),
    columnHeaders: props.columnHeaders ?? [],
    columns: props.columns ?? [],
    direction: props.direction ?? 'ltr',
    end: (props.rows ?? ROWS) * height,
    expanded: props.expanded ?? props.defaultExpanded ?? [],
    label: props.label ?? null,
    layout: { height },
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
 * @param {TreeParams<NestedItems, Layout, IndexedMenu>} params - New parameters
 * @returns {Input} The tree told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the tree made
 * @param {'selection' | 'expanded' | 'checked'} value - A value
 * @returns {boolean} Whether it is a change to that value
 */
function isChangeTo(effect, value) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === value &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {unknown} effect - An effect the tree made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the nodes selected
 */
function isSelectedChange(effect) {
  return isChangeTo(effect, 'selection')
}

/**
 * @param {unknown} effect - An effect the tree made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the branches open
 */
function isExpandedChange(effect) {
  return isChangeTo(effect, 'expanded')
}

/**
 * @param {unknown} effect - An effect the tree made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the menus' items checked
 */
function isCheckedChange(effect) {
  return isChangeTo(effect, 'checked')
}

/**
 * @param {Implementations} implementations - The implementations the tree is wired with
 * @param {readonly ItemId[]} value - The menus' items checked
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those checked after it
 */
function applyChecked(implementations, value, op) {
  return implementations.menu.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The menus' items checked, as the app has them
 * @returns {Input} The tree told them
 */
function checkedInput(value) {
  return { items: value, type: 'checked' }
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[] | undefined} The menus' items checked as the app gives them, if it does
 */
function checkedRead(props) {
  return props.checked
}

/**
 * @param {unknown} _effect - An effect the tree made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the nodes: the tree makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the tree is wired with
 * @param {readonly ItemId[]} value - The top level's nodes
 * @returns {readonly ItemId[]} The same nodes: the tree makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {Implementations} implementations - The implementations the tree is wired with
 * @param {readonly ItemId[]} value - The nodes selected
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those selected after it
 */
function applySelected(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {Implementations} implementations - The implementations the tree is wired with
 * @param {readonly ItemId[]} value - The branches open
 * @param {SetOp} op - A change to them
 * @returns {readonly ItemId[]} Those open after it
 */
function applyExpanded(implementations, value, op) {
  return implementations.applyExpansion(value, op)
}

/**
 * @param {readonly ItemId[]} value - The top level's nodes, as the app has them
 * @param {TreeProps} props - The props: the branches' children, the labels and the nodes disabled
 * @returns {Input} The tree told them
 */
function itemsInput(value, props) {
  return { collection: nestedOf(value, props), type: 'collection' }
}

/**
 * @param {TreeProps} props - The props
 * @returns {unknown} What of the props the nodes depend on beside the top level's
 */
function itemsDepend(props) {
  return [props.itemChildren ?? null, props.itemLabels ?? null, props.disabledItems ?? null]
}

/**
 * @param {readonly ItemId[]} value - The nodes selected, as the app has them
 * @returns {Input} The tree told them
 */
function selectedInput(value) {
  return { items: value, type: 'selected' }
}

/**
 * @param {readonly ItemId[]} value - The branches open, as the app has them
 * @returns {Input} The tree told them
 */
function expandedInput(value) {
  return { items: value, type: 'expanded' }
}

/**
 * @param {'selection' | 'expanded' | 'checked'} value - A value
 * @returns {(id: i53, confirmed: boolean) => Input} The tree told a change to it was confirmed or refused
 */
function settledOf(value) {
  return (id, confirmed) => ({ id, type: confirmed ? 'confirmed' : 'rejected', value })
}

/**
 * Never called: the component settles only changes the tree tells, and it tells none to the nodes
 * @param {i53} _id - A change to the nodes
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the tree takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[]} The nodes selected as the component starts with them
 */
function selectedOf(props) {
  return props.selected ?? props.defaultSelected ?? []
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[]} The branches open as the component starts with them
 */
function expandedOf(props) {
  return props.expanded ?? props.defaultExpanded ?? []
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[] | undefined} The top level's nodes as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[] | undefined} The nodes selected as the app gives them, if it does
 */
function selectedRead(props) {
  return props.selected
}

/**
 * @param {TreeProps} props - The props
 * @returns {readonly ItemId[] | undefined} The branches open as the app gives them, if it does
 */
function expandedRead(props) {
  return props.expanded
}

/**
 * @param {TreeProps} props - The props
 * @param {ItemId} item - A node, or a menu item
 * @param {string} collection - The collection it is drawn from: the tree's, a treegrid column's, or the menus' items
 * @returns {string} Its text where the host draws none: its label in the tree and a treegrid's first column, and a
 *   menu item's label
 */
function nodeText(props, item, collection) {
  if (collection === heldMenuItems) {
    return optionLabel({ itemLabels: props.menuItemLabels }, item)
  }
  const first = props.columns?.[0] ?? 'items'
  return collection === 'items' || collection === first ? optionLabel(props, item) : ''
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Tree<NestedItems, Layout, IndexedMenu, IndexedItems>} The tree wired with them
 */
function wired(implementations) {
  return tree(implementations)
}

/** The tree as a ready component */
const treeComponent = {
  collection: 'items',
  implementations: indexedTreeImplementations,
  itemLabel: nodeText,
  messages: treeMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
  values: {
    items: {
      apply: applyItems,
      change: 'items',
      depends: itemsDepend,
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
      settled: settledOf('selection'),
    },
    expanded: {
      apply: applyExpanded,
      change: 'expanded',
      initial: expandedOf,
      input: expandedInput,
      isChange: isExpandedChange,
      read: expandedRead,
      settled: settledOf('expanded'),
    },
    checked: {
      apply: applyChecked,
      change: 'checked',
      initial: checkedOf,
      input: checkedInput,
      isChange: isCheckedChange,
      read: checkedRead,
      settled: settledOf('checked'),
    },
  },
  widget: wired,
}

export { treeComponent }
