/**
 * What a ready component over options takes for them beside their identities, and makes of it: each option's label
 * (its text: what typeahead and a filter match, and what the option is drawn as when the app draws none), by its
 * identity's text, and the options that are disabled (never made active, found or chosen). Both are plain data, so a
 * server renders them as the client does.
 */

import { indexOptions } from '@pterror/interact-behavior/indexed-items'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/**
 * The props for options beside their identities: `itemLabels` each option's label, by its identity's text (an option
 * without one is labelled by that text), and `disabledItems` the options that are disabled
 * @typedef {Readonly<{
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 * }>} OptionProps
 */

/**
 * @param {OptionProps} props - The props
 * @param {ItemId} item - An option
 * @returns {string} Its label
 */
function optionLabel(props, item) {
  const labels = props.itemLabels
  const key = String(item)
  return labels !== undefined && Object.hasOwn(labels, key) ? (labels[key] ?? key) : key
}

/**
 * @param {readonly ItemId[]} items - The options, in order
 * @param {OptionProps} props - The props
 * @returns {IndexedItems} The options indexed with their labels, the disabled ones marked
 */
function indexedOptions(items, props) {
  const disabled = new Set(props.disabledItems)
  return indexOptions(items.map((id) => ({ disabled: disabled.has(id), id, label: optionLabel(props, id) })))
}

/**
 * @param {OptionProps} props - The props
 * @returns {unknown} What of the props the options' collection depends on beside their identities
 */
function optionsDepend(props) {
  return [props.itemLabels ?? null, props.disabledItems ?? null]
}

export { indexedOptions, optionLabel, optionsDepend }
