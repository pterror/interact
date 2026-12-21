/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with automatic activation: a tablist
 * of the app's tabs, drawn by the host (by default as their identities), and one panel holding the app's children for
 * the tab selected. `items` is the tabs' identities in order, and `value` the tab selected (`null`: the first); each
 * is the app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or
 * `defaultValue`. `vertical` runs the tablist down the page, and `direction` (`ltr` when not given) is the writing
 * direction. `manual` selects a tab only when it is activated (Enter, Space, a press), not as focus lands on it. A
 * tab selected is told to the app, which settles it. With `removable`, Delete asks the app to remove the tab active
 * (the `remove` event, its `item` the tab), as does a press on the tab's close control; the tabs never remove a tab
 * themselves. The close control holds an empty `close-icon` part for the app's styles to draw, or, with
 * `closeContent`, the host's drawing of the tab in the `closes` collection. With `reorderable`, Ctrl+Shift with Page
 * Down and Page Up moves the tab active a place along the tablist, and with End and Home to an end, and a tab dragged
 * lands where it is let go, the tabs it passes moving aside: a change to `items` the app settles. Reorderable tabs
 * given a `container` take part in the drag shared by the widgets given the same `dragContext` (the DOM's
 * `dragContext`): a tab dragged onto another of them moves there, as does one moved by the `moveNextGroup` and
 * `movePreviousGroup` commands (which the app binds), told to the app once, by the context.
 */

import { applyItems as applyItemsOp } from './apply-items.js'
import { indexedTabsImplementations } from './indexed-tabs.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'
import { tabsMessages } from './tabs-messages.js'
import { tabs } from './tabs.js'

/** @import { SharedDragTold } from '@pterror/interact-behavior/shared-drag' */
/** @import { ItemsOp } from './listbox-order.js' */
/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Tabs, TabsImplementations, TabsInput, TabsParams } from './tabs.js' */

/** @typedef {number} i53 */

/**
 * The tabs' props as a component. `items` are the tabs, in order (`defaultItems` where the component keeps them
 * itself); `value` the tab selected (`defaultValue` where the component keeps it); `vertical` whether the tablist runs
 * down the page; `closeContent` whether the host draws each close control's content; `label` the tablist's accessible
 * name, if it has no visible label; `container` the identity of the container they are of a shared drag;
 * `implementations` the implementations to swap for the ready ones (`null` lets a Neighbor question leave the widget,
 * for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   value?: ItemId | null | undefined,
 *   defaultValue?: ItemId | null | undefined,
 *   vertical?: boolean | undefined,
 *   direction?: 'ltr' | 'rtl' | undefined,
 *   manual?: boolean | undefined,
 *   removable?: boolean | undefined,
 *   reorderable?: boolean | undefined,
 *   closeContent?: boolean | undefined,
 *   label?: string | null | undefined,
 *   container?: ItemId | null | undefined,
 *   implementations?: Partial<TabsImplementations<IndexedItems>> | undefined,
 * }>} TabsProps
 */

/** @typedef {TabsImplementations<IndexedItems>} Implementations */
/** @typedef {TabsInput<IndexedItems>} Input */

/**
 * @param {TabsProps} props - The props
 * @returns {readonly ItemId[]} The tabs as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {TabsProps} props - The props
 * @returns {ItemId | null} The tab selected as the component starts with it
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? null
}

/**
 * @param {TabsProps} props - The props
 * @returns {TabsParams<IndexedItems>} The tabs' parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    closeContent: props.closeContent ?? false,
    collection: indexedOptions(items, props),
    container: props.container ?? null,
    count: items.length,
    direction: props.direction ?? 'ltr',
    label: props.label ?? null,
    manual: props.manual ?? false,
    removable: props.removable ?? false,
    reorderable: props.reorderable ?? false,
    value: valueOf(props),
    vertical: props.vertical ?? false,
  }
}

/**
 * @param {TabsParams<IndexedItems>} params - New parameters
 * @returns {Input} The tabs told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the tabs made
 * @param {'order' | 'selection'} value - A value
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
 * @param {unknown} effect - An effect the tabs made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the tab selected
 */
function isValueChange(effect) {
  return isChangeTo(effect, 'selection')
}

/**
 * @param {unknown} effect - An effect the tabs made
 * @returns {effect is Readonly<{ id: i53, op: ItemsOp }>} Whether it is a change to the tabs: their order, or a tab
 *   moved out or in
 */
function isItemsChange(effect) {
  return isChangeTo(effect, 'order')
}

/**
 * @param {Implementations} _implementations - The implementations the tabs are wired with, over the tabs indexed
 * @param {readonly ItemId[]} value - The tabs, in order
 * @param {ItemsOp} op - A reorder, or a tab moved out or in
 * @returns {readonly ItemId[]} The tabs after it
 */
function applyItems(_implementations, value, op) {
  return applyItemsOp(value, op)
}

/**
 * @param {ItemId | null} value - The tab selected
 * @returns {readonly ItemId[]} It as a selection of one, or none
 */
function asSelection(value) {
  return value === null ? [] : [value]
}

/**
 * @param {Implementations} implementations - The implementations the tabs are wired with
 * @param {ItemId | null} value - The tab selected
 * @param {SetOp} op - A change to it, as a selection
 * @returns {ItemId | null} The tab selected after it
 */
function applyValue(implementations, value, op) {
  return implementations.applySelection(asSelection(value), op)[0] ?? null
}

/**
 * @param {readonly ItemId[]} value - The tabs, in order, as the app has them
 * @param {TabsProps} props - The props: the tabs' labels, and those disabled
 * @returns {Input} The tabs told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
}

/**
 * @param {ItemId | null} value - The tab selected, as the app has it
 * @returns {Input} The tabs told it
 */
function valueInput(value) {
  return { items: asSelection(value), type: 'selected' }
}

/**
 * @param {i53} id - A change to the tab selected
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The tabs told it was confirmed or refused
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * @param {i53} id - A change to the tabs' order
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The tabs told it was confirmed or refused
 */
function itemsSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'order' }
}

/**
 * @param {TabsProps} props - The props
 * @returns {readonly ItemId[] | undefined} The tabs as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {TabsProps} props - The props
 * @returns {ItemId | null | undefined} The tab selected as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {TabsProps} props - The props
 * @param {ItemId} item - A tab
 * @param {string} collection - What of it is drawn: the tab, or its close control's content
 * @returns {string} The text it is drawn as when the host draws none: the tab's label, and nothing in its close control
 */
function tabText(props, item, collection) {
  return collection === 'closes' ? '' : optionLabel(props, item)
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Tabs<IndexedItems>} The tabs wired with them
 */
function wired(implementations) {
  return tabs(implementations)
}

/**
 * @param {TabsProps} props - The props
 * @returns {ItemId | null} The container the tabs are of a shared drag, if they take part in one: only reorderable tabs
 *   do
 */
function containerOf(props) {
  return props.reorderable === true ? (props.container ?? null) : null
}

/**
 * @param {SharedDragTold} told - What a shared drag's host tells the tabs
 * @returns {Input} The tabs told it
 */
function sharedInput(told) {
  return told
}

/** The tabs as a ready component */
const tabsComponent = {
  collection: 'tabs',
  container: containerOf,
  shared: sharedInput,
  implementations: indexedTabsImplementations,
  itemLabel: tabText,
  messages: tabsMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
  values: {
    items: {
      apply: applyItems,
      change: 'order',
      initial: itemsOf,
      depends: optionsDepend,
      input: itemsInput,
      isChange: isItemsChange,
      read: itemsRead,
      settled: itemsSettled,
    },
    value: {
      apply: applyValue,
      change: 'selection',
      initial: valueOf,
      input: valueInput,
      isChange: isValueChange,
      read: valueRead,
      settled: valueSettled,
    },
  },
  widget: wired,
}

export { tabsComponent }
