/**
 * The listbox as a ready component, which each framework's generated component and the generated custom element run:
 * the props it takes, the parameters they give the widget, the implementations it is wired with unless the app swaps
 * some, its messages, and the two values it binds. `items` is the options' identities in order, which a reorder
 * changes, and `selected` the selection, as intervals; each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 */

import { arrayListboxImplementations } from './array-listbox.js'
import { listboxMessages } from './listbox-messages.js'
import { listbox } from './listbox.js'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { Interval, IntervalOp } from '@pterror/interact-behavior/range-selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Listbox, ListboxImplementations, ListboxInput, ListboxParams } from './listbox.js' */

/** @typedef {number} i53 */

/**
 * The listbox's props as a component. `items` are the options, in order (`defaultItems` where the component keeps the
 * order itself); `selected` the options selected (`defaultSelected` where the component keeps the selection);
 * `active` the option active at first; `label` its accessible name, if it has no visible label; `rowHeight` an
 * option's height and `rows` how many are in view until the renderer measures the listbox, and `width` its width
 * until then (in the renderer's units: CSS pixels in the DOM); `overscan` how many screens of options are drawn beyond
 * the view each way; `pause` how long typed text is kept for typeahead (ms); `threshold` how far a press moves before
 * it drags; `implementations` the implementations to swap for the ready ones (`null` lets a question leave the widget,
 * for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   selected?: readonly Interval[] | undefined,
 *   defaultSelected?: readonly Interval[] | undefined,
 *   active?: ItemId | null | undefined,
 *   label?: string | null | undefined,
 *   rowHeight?: number | undefined,
 *   rows?: number | undefined,
 *   width?: number | undefined,
 *   overscan?: number | undefined,
 *   pause?: number | undefined,
 *   threshold?: number | undefined,
 *   implementations?: Partial<ListboxImplementations<readonly ItemId[], Readonly<{ height: number }>>> | undefined,
 * }>} ListboxProps
 */

/** An option's height until the props say, in CSS pixels */
const ROW_HEIGHT = 32
/** How many options are in view until the renderer measures the listbox */
const ROWS = 8
/** How long typed text is kept for typeahead, in ms */
const PAUSE = 500
/** How far a press moves before it drags, in CSS pixels */
const THRESHOLD = 4

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly ItemId[]} The options as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {ListboxProps} props - The props
 * @returns {ListboxParams<readonly ItemId[], Readonly<{ height: number }>>} The listbox's parameters
 */
function paramsOf(props) {
  const height = props.rowHeight ?? ROW_HEIGHT
  const collection = itemsOf(props)
  return {
    active: props.active ?? null,
    collection,
    count: collection.length,
    end: (props.rows ?? ROWS) * height,
    label: props.label ?? null,
    layout: { height },
    overscan: props.overscan ?? 1,
    pause: props.pause ?? PAUSE,
    selected: props.selected ?? props.defaultSelected ?? [],
    start: 0,
    threshold: props.threshold ?? THRESHOLD,
    width: props.width ?? 0,
  }
}

/**
 * @param {unknown} effect - An effect the listbox made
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
 * @param {unknown} effect - An effect the listbox made
 * @returns {effect is Readonly<{ id: i53, op: OrderOp }>} Whether it is a change to the order
 */
function isOrderChange(effect) {
  return isChangeTo(effect, 'order')
}

/**
 * @param {unknown} effect - An effect the listbox made
 * @returns {effect is Readonly<{ id: i53, op: IntervalOp }>} Whether it is a change to the selection
 */
function isSelectionChange(effect) {
  return isChangeTo(effect, 'selection')
}

/** @typedef {ListboxImplementations<readonly ItemId[], Readonly<{ height: number }>>} Implementations */
/** @typedef {ListboxInput<readonly ItemId[]>} Input */

/**
 * @param {Implementations} implementations - The implementations the listbox is wired with
 * @param {readonly ItemId[]} value - The options, in order
 * @param {OrderOp} op - A reorder
 * @returns {readonly ItemId[]} The options after it
 */
function applyItems(implementations, value, op) {
  return implementations.applyOrder(value, op)
}

/**
 * @param {Implementations} implementations - The implementations the listbox is wired with
 * @param {readonly Interval[]} value - The selection
 * @param {IntervalOp} op - A change to it
 * @returns {readonly Interval[]} The selection after it
 */
function applySelected(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The options, in order, as the app has them
 * @returns {Input} The listbox told them
 */
function itemsInput(value) {
  return { collection: value, count: value.length, type: 'collection' }
}

/**
 * @param {readonly Interval[]} value - The selection, as the app has it
 * @returns {Input} The listbox told it
 */
function selectedInput(value) {
  return { intervals: value, type: 'selected' }
}

/**
 * @param {'order' | 'selection'} value - A value
 * @returns {(id: i53, confirmed: boolean) => Input} The listbox told a change to it was confirmed or refused
 */
function settledOf(value) {
  return (id, confirmed) => ({ id, type: confirmed ? 'confirmed' : 'rejected', value })
}

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly Interval[]} The selection as the component starts with it
 */
function selectedOf(props) {
  return props.selected ?? props.defaultSelected ?? []
}

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly ItemId[] | undefined} The options as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly Interval[] | undefined} The selection as the app gives it, if it does
 */
function selectedRead(props) {
  return props.selected
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Listbox<readonly ItemId[], Readonly<{ height: number }>>} The listbox wired with them
 */
function wired(implementations) {
  return listbox(implementations)
}

/** The listbox as a ready component */
const listboxComponent = {
  collection: 'options',
  implementations: arrayListboxImplementations,
  messages: listboxMessages,
  params: paramsOf,
  values: {
    items: {
      apply: applyItems,
      change: 'order',
      initial: itemsOf,
      input: itemsInput,
      isChange: isOrderChange,
      read: itemsRead,
      settled: settledOf('order'),
    },
    selected: {
      apply: applySelected,
      change: 'selection',
      initial: selectedOf,
      input: selectedInput,
      isChange: isSelectionChange,
      read: selectedRead,
      settled: settledOf('selection'),
    },
  },
  widget: wired,
}

export { listboxComponent }
