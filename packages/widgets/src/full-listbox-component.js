/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) with every feature: any number of
 * options selected, with typeahead, range selection, windowing, and reordering by keys and by drag. Its options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, which a reorder
 * changes, and `selected` the selection, as intervals; each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 */

import { applyOrder } from '@pterror/interact-behavior/apply-order'

import { fullListboxMessages } from './full-listbox-messages.js'
import { fullListbox } from './full-listbox.js'
import { indexedFullListboxImplementations } from './indexed-full-listbox.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Interval, IntervalOp } from '@pterror/interact-behavior/range-selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/**
 * @import { FullListbox, FullListboxImplementations, FullListboxInput, FullListboxParams } from './full-listbox.js'
 */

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
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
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
 *   implementations?: Partial<FullListboxImplementations<IndexedItems, Readonly<{ height: number }>>> | undefined,
 * }>} FullListboxProps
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
 * @param {FullListboxProps} props - The props
 * @returns {readonly ItemId[]} The options as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {FullListboxProps} props - The props
 * @returns {FullListboxParams<IndexedItems, Readonly<{ height: number }>>} The listbox's parameters
 */
function paramsOf(props) {
  const height = props.rowHeight ?? ROW_HEIGHT
  const items = itemsOf(props)
  return {
    active: props.active ?? null,
    collection: indexedOptions(items, props),
    count: items.length,
    end: (props.rows ?? ROWS) * height,
    groupLabels: props.groupLabels ?? {},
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

/** @typedef {FullListboxImplementations<IndexedItems, Readonly<{ height: number }>>} Implementations */
/** @typedef {FullListboxInput<IndexedItems>} Input */

/**
 * @param {Implementations} _implementations - The implementations the listbox is wired with, over the options indexed
 * @param {readonly ItemId[]} value - The options, in order
 * @param {OrderOp} op - A reorder
 * @returns {readonly ItemId[]} The options after it
 */
function applyItems(_implementations, value, op) {
  return applyOrder(value, op)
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
 * @param {FullListboxProps} props - The props: the options' labels, and those disabled
 * @returns {Input} The listbox told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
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
 * @param {FullListboxProps} props - The props
 * @returns {readonly Interval[]} The selection as the component starts with it
 */
function selectedOf(props) {
  return props.selected ?? props.defaultSelected ?? []
}

/**
 * @param {FullListboxProps} props - The props
 * @returns {readonly ItemId[] | undefined} The options as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {FullListboxProps} props - The props
 * @returns {readonly Interval[] | undefined} The selection as the app gives it, if it does
 */
function selectedRead(props) {
  return props.selected
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {FullListbox<IndexedItems, Readonly<{ height: number }>>} The full listbox wired with them
 */
function wired(implementations) {
  return fullListbox(implementations)
}

/** The full listbox as a ready component */
const fullListboxComponent = {
  collection: 'options',
  implementations: indexedFullListboxImplementations,
  itemLabel: optionLabel,
  messages: fullListboxMessages,
  params: paramsOf,
  values: {
    items: {
      apply: applyItems,
      change: 'order',
      initial: itemsOf,
      depends: optionsDepend,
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

export { fullListboxComponent }
