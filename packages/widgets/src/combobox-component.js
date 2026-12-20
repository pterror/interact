/**
 * The editable combobox of the WAI-ARIA APG with list autocomplete (combobox.js) as a component: a field and a
 * listbox of the options what is typed finds, in a popup against it, drawn windowed in rows of `rowHeight` pixels.
 * Options are drawn by the host, by default as their identities, which are also their text. `items` is the options'
 * identities in order, and `value` the option chosen (`null`: none); each is the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultItems` or `defaultValue`. A choice is told to the app, which
 * settles it; the combobox never changes the options. Each new query (the text typed) is the `query` event, its `query`
 * the text, for an app that offers what was typed as an option of its own, one whose text the query finds.
 */

import { comboboxMessages } from './combobox-messages.js'
import { combobox } from './combobox.js'
import { indexedComboboxImplementations } from './indexed-combobox.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Combobox, ComboboxImplementations, ComboboxInput, ComboboxParams } from './combobox.js' */

/** @typedef {number} i53 */

/** A row's height when `rowHeight` isn't given (px) */
const ROW_HEIGHT = 32
/** The listbox's height until the renderer measures it (px) */
const VIEW = 320

/**
 * The combobox's props as a component. `items` are the options, in order (`defaultItems` where the component keeps
 * them itself); `value` the option chosen (`defaultValue` where the component keeps it); `label` its accessible name,
 * if it has no visible label; `placeholder` the field's placeholder; `disabled`, `readOnly`, `required` and `invalid`
 * its states; `rowHeight` an option's height (px, 32 when not given); `implementations` the implementations to swap
 * for the ready ones (`null` lets a question leave the widget, for `hostImplementations` to answer)
 * @typedef {Readonly<{
 *   items?: readonly ItemId[] | undefined,
 *   defaultItems?: readonly ItemId[] | undefined,
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
 *   value?: ItemId | null | undefined,
 *   defaultValue?: ItemId | null | undefined,
 *   label?: string | null | undefined,
 *   placeholder?: string | null | undefined,
 *   disabled?: boolean | undefined,
 *   readOnly?: boolean | undefined,
 *   required?: boolean | undefined,
 *   invalid?: boolean | undefined,
 *   rowHeight?: number | undefined,
 *   implementations?: Partial<ComboboxImplementations<IndexedItems, Rows>> | undefined,
 * }>} ComboboxProps
 */

/** @typedef {Readonly<{ height: number }>} Rows */
/** @typedef {ComboboxImplementations<IndexedItems, Rows>} Implementations */
/** @typedef {ComboboxInput<IndexedItems, Rows>} Input */

/**
 * @param {ComboboxProps} props - The props
 * @returns {readonly ItemId[]} The options as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {ComboboxProps} props - The props
 * @returns {ItemId | null} The option chosen as the component starts with it
 */
function valueOf(props) {
  return props.value === undefined ? (props.defaultValue ?? null) : props.value
}

/**
 * @param {ComboboxProps} props - The props
 * @returns {ComboboxParams<IndexedItems, Rows>} The combobox's parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    collection: indexedOptions(items, props),
    count: items.length,
    disabled: props.disabled ?? false,
    end: VIEW,
    invalid: props.invalid ?? false,
    groupLabels: props.groupLabels ?? {},
    label: props.label ?? null,
    layout: { height: props.rowHeight ?? ROW_HEIGHT },
    overscan: 1,
    placeholder: props.placeholder ?? null,
    readOnly: props.readOnly ?? false,
    required: props.required ?? false,
    start: 0,
    value: valueOf(props),
    width: 0,
  }
}

/**
 * @param {ComboboxParams<IndexedItems, Rows>} params - The parameters, changed
 * @returns {Input} The combobox told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the combobox made
 * @returns {effect is Readonly<{ id: i53, op: SetOp }>} Whether it is a change to the option chosen
 */
function isValueChange(effect) {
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
 * @param {unknown} _effect - An effect the combobox made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the options: it makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the combobox is wired with
 * @param {readonly ItemId[]} value - The options, in order
 * @returns {readonly ItemId[]} The same options: the combobox makes no change to them
 */
function applyItems(_implementations, value) {
  return value
}

/**
 * @param {ItemId | null} value - The option chosen
 * @returns {readonly ItemId[]} It as a selection of one, or none
 */
function asSelection(value) {
  return value === null ? [] : [value]
}

/**
 * @param {Implementations} implementations - The implementations the combobox is wired with
 * @param {ItemId | null} value - The option chosen
 * @param {SetOp} op - A change to it, as a selection
 * @returns {ItemId | null} The option chosen after it
 */
function applyValue(implementations, value, op) {
  return implementations.applySelection(asSelection(value), op)[0] ?? null
}

/**
 * @param {readonly ItemId[]} value - The options, in order, as the app has them
 * @param {ComboboxProps} props - The props: the options' labels, and those disabled
 * @returns {Input} The combobox told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
}

/**
 * @param {ItemId | null} value - The option chosen, as the app has it
 * @returns {Input} The combobox told it
 */
function valueInput(value) {
  return { items: asSelection(value), type: 'selected' }
}

/**
 * @param {i53} id - A change to the option chosen
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The combobox told it was confirmed or refused
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * Never called: the component settles only changes the combobox tells, and it tells none to the options
 * @param {i53} _id - A change to the options
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the combobox takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { now: 0, type: 'time' }
}

/**
 * @param {ComboboxProps} props - The props
 * @returns {readonly ItemId[] | undefined} The options as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {ComboboxProps} props - The props
 * @returns {ItemId | null | undefined} The option chosen as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Combobox<IndexedItems, Rows>} The combobox wired with them
 */
function wired(implementations) {
  return combobox(implementations)
}

/** The combobox as a ready component */
const comboboxComponent = {
  collection: 'options',
  implementations: indexedComboboxImplementations,
  itemLabel: optionLabel,
  messages: comboboxMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: [],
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

export { comboboxComponent }
