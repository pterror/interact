/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/): one option selected at most, or
 * any number with `multiple`. Its options are drawn by the host, by default as their identities, every one where the
 * platform flows it. `items` is the options' identities in order, and `selected` the options selected; each is the
 * app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 * A change to the selection is told to the app, which settles it; the listbox never changes the options.
 */

import { indexedListboxImplementations } from './indexed-listbox.js'
import { listboxMessages } from './listbox-messages.js'
import { listbox } from './listbox.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'

/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Listbox, ListboxImplementations, ListboxInput, ListboxParams } from './listbox.js' */

/** @typedef {number} i53 */

/**
 * The listbox's props as a component. `items` are the options, in order (`defaultItems` where the component keeps them
 * itself); `selected` the options selected (`defaultSelected` where the component keeps the selection); `active` the
 * option active at first; `multiple` whether any number of options can be selected (one at most when it isn't
 * given); `label` its accessible name, if it has no visible label; `implementations` the implementations to swap for
 * the ready ones (`null` lets a Neighbor question leave the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
 *   selected?: readonly ItemId[] | undefined,
 *   defaultSelected?: readonly ItemId[] | undefined,
 *   active?: ItemId | null | undefined,
 *   multiple?: boolean | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<ListboxImplementations<IndexedItems>> | undefined,
 * }>} ListboxProps
 */

/** @typedef {ListboxImplementations<IndexedItems>} Implementations */
/** @typedef {ListboxInput<IndexedItems>} Input */

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly ItemId[]} The options as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {ListboxProps} props - The props
 * @returns {readonly ItemId[]} The selection as the component starts with it
 */
function selectedOf(props) {
  return props.selected ?? props.defaultSelected ?? []
}

/**
 * @param {ListboxProps} props - The props
 * @returns {ListboxParams<IndexedItems>} The listbox's parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    active: props.active ?? null,
    collection: indexedOptions(items, props),
    count: items.length,
    groupLabels: props.groupLabels ?? {},
    label: props.label ?? null,
    multiple: props.multiple ?? false,
    selected: selectedOf(props),
  }
}

/**
 * @param {unknown} effect - An effect the listbox made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the selection
 */
function isSelectionChange(effect) {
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
 * @param {unknown} _effect - An effect the listbox made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the options: the listbox makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the listbox is wired with
 * @param {readonly ItemId[]} value - The options, in order
 * @returns {readonly ItemId[]} The same options: the listbox makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {Implementations} implementations - The implementations the listbox is wired with
 * @param {readonly ItemId[]} value - The selection
 * @param {SetOp} op - A change to it
 * @returns {readonly ItemId[]} The selection after it
 */
function applySelected(implementations, value, op) {
  return implementations.applySelection(value, op)
}

/**
 * @param {readonly ItemId[]} value - The options, in order, as the app has them
 * @param {ListboxProps} props - The props: the options' labels, and those disabled
 * @returns {Input} The listbox told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
}

/**
 * @param {readonly ItemId[]} value - The selection, as the app has it
 * @returns {Input} The listbox told it
 */
function selectedInput(value) {
  return { items: value, type: 'selected' }
}

/**
 * @param {i53} id - A change to the selection
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The listbox told it was confirmed or refused
 */
function selectionSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * Never called: the component settles only changes the listbox tells, and it tells none to the options
 * @param {i53} _id - A change to the options
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the listbox takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { type: 'time' }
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
 * @returns {readonly ItemId[] | undefined} The selection as the app gives it, if it does
 */
function selectedRead(props) {
  return props.selected
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Listbox<IndexedItems>} The listbox wired with them
 */
function wired(implementations) {
  return listbox(implementations)
}

/** The listbox as a ready component */
const listboxComponent = {
  collection: 'options',
  implementations: indexedListboxImplementations,
  itemLabel: optionLabel,
  messages: listboxMessages,
  params: paramsOf,
  values: {
    items: {
      apply: applyItems,
      change: 'items',
      initial: itemsOf,
      depends: optionsDepend,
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
      isChange: isSelectionChange,
      read: selectedRead,
      settled: selectionSettled,
    },
  },
  widget: wired,
}

export { listboxComponent }
