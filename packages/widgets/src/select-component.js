/**
 * The select-only combobox of the WAI-ARIA APG
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/): a trigger showing the option
 * chosen (the app's children while none is), and a listbox of the options in a popup against it. Options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, and `value` the option chosen
 * (`null`: none); each is the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultItems` or `defaultValue`. A choice is told to the app, which settles it; the select never changes the
 * options.
 */

import { indexedSelectImplementations } from './indexed-select.js'
import { indexedOptions, optionLabel, optionsDepend } from './options.js'
import { selectMessages } from './select-messages.js'
import { select } from './select.js'

/** @import { SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Select, SelectImplementations, SelectInput, SelectParams } from './select.js' */

/** @typedef {number} i53 */

/** How long typed text is kept for typeahead when `pause` isn't given (ms) */
const PAUSE = 500

/**
 * The select's props as a component. `items` are the options, in order (`defaultItems` where the component keeps them
 * itself), `itemLabels` their labels by their identities' text (what typeahead matches and an option is drawn as by
 * default; an option without one is labelled by that text), `disabledItems` those that can't be chosen, and
 * `itemGroups` each option's group and `groupLabels` each group's label (listbox-groups.js; options.js); `value`
 * the option chosen (`defaultValue` where the component keeps it); `label` its accessible name, if it has no visible
 * label; `pause` how long typed text is kept for typeahead (ms, 500 when not given); `disabled` whether the whole
 * select is; `implementations` the implementations to swap for the ready ones (`null` lets a Neighbor question leave
 * the widget, for `hostImplementations` to answer)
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
 *   pause?: number | undefined,
 *   disabled?: boolean | undefined,
 *   implementations?: Partial<SelectImplementations<IndexedItems>> | undefined,
 * }>} SelectProps
 */

/** @typedef {SelectImplementations<IndexedItems>} Implementations */
/** @typedef {SelectInput<IndexedItems>} Input */

/**
 * @param {SelectProps} props - The props
 * @returns {readonly ItemId[]} The options as the app gives them, or as the component starts with them
 */
function itemsOf(props) {
  return props.items ?? props.defaultItems ?? []
}

/**
 * @param {SelectProps} props - The props
 * @returns {ItemId | null} The option chosen as the component starts with it
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? null
}

/**
 * @param {SelectParams<IndexedItems>} params - New parameters
 * @returns {Input} The select told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {SelectProps} props - The props
 * @returns {SelectParams<IndexedItems>} The select's parameters
 */
function paramsOf(props) {
  const items = itemsOf(props)
  return {
    collection: indexedOptions(items, props),
    count: items.length,
    disabled: props.disabled ?? false,
    groupLabels: props.groupLabels ?? {},
    label: props.label ?? null,
    pause: props.pause ?? PAUSE,
    value: valueOf(props),
  }
}

/**
 * @param {unknown} effect - An effect the select made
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
 * @param {unknown} _effect - An effect the select made
 * @returns {_effect is Readonly<{ id: i53, op: never }>} Whether it is a change to the options: the select makes none
 */
function isItemsChange(_effect) {
  return false
}

/**
 * @param {Implementations} _implementations - The implementations the select is wired with
 * @param {readonly ItemId[]} value - The options, in order
 * @returns {readonly ItemId[]} The same options: the select makes no change to them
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
 * @param {Implementations} implementations - The implementations the select is wired with
 * @param {ItemId | null} value - The option chosen
 * @param {SetOp} op - A change to it, as a selection
 * @returns {ItemId | null} The option chosen after it
 */
function applyValue(implementations, value, op) {
  return implementations.applySelection(asSelection(value), op)[0] ?? null
}

/**
 * @param {readonly ItemId[]} value - The options, in order, as the app has them
 * @param {SelectProps} props - The props: the options' labels, and those disabled
 * @returns {Input} The select told them
 */
function itemsInput(value, props) {
  return { collection: indexedOptions(value, props), count: value.length, type: 'collection' }
}

/**
 * @param {ItemId | null} value - The option chosen, as the app has it
 * @returns {Input} The select told it
 */
function valueInput(value) {
  return { items: asSelection(value), type: 'selected' }
}

/**
 * @param {i53} id - A change to the option chosen
 * @param {boolean} confirmed - Whether the app took it
 * @returns {Input} The select told it was confirmed or refused
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'selection' }
}

/**
 * Never called: the component settles only changes the select tells, and it tells none to the options
 * @param {i53} _id - A change to the options
 * @param {boolean} _confirmed - Whether the app took it
 * @returns {Input} An input the select takes no notice of
 */
function itemsSettled(_id, _confirmed) {
  return { type: 'measured' }
}

/**
 * @param {SelectProps} props - The props
 * @returns {readonly ItemId[] | undefined} The options as the app gives them, if it does
 */
function itemsRead(props) {
  return props.items
}

/**
 * @param {SelectProps} props - The props
 * @returns {ItemId | null | undefined} The option chosen as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {Select<IndexedItems>} The select wired with them
 */
function wired(implementations) {
  return select(implementations)
}

/** The select as a ready component */
const selectComponent = {
  collection: 'options',
  implementations: indexedSelectImplementations,
  itemLabel: optionLabel,
  messages: selectMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['default'],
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

export { selectComponent }
