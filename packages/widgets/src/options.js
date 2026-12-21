/**
 * What a ready component over options takes for them beside their identities, and makes of it: each option's label
 * (its text: what typeahead and a filter match, and what the option is drawn as when the app draws none), by its
 * identity's text, the options that are disabled (reached, but never chosen), and each option's group and each group's
 * label (listbox-groups.js). All are plain data, so a server renders them as the client does.
 */

import { indexGroupedOptions } from '@pterror/interact-behavior/indexed-items'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { Removal } from '@pterror/interact-behavior/navigation' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

/**
 * The props for options beside their identities: `itemLabels` each option's label, by its identity's text (an option
 * without one is labelled by that text), `disabledItems` the options that are disabled, `itemGroups` each option's group,
 * by its identity's text (an option without one is in none), and `groupLabels` each group's label, by the group (a group
 * without one is labelled by its name)
 * @typedef {Readonly<{
 *   itemLabels?: Readonly<{ [item: string]: string }> | undefined,
 *   disabledItems?: readonly ItemId[] | undefined,
 *   itemGroups?: Readonly<{ [item: string]: string }> | undefined,
 *   groupLabels?: Readonly<{ [group: string]: string }> | undefined,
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
 * @returns {IndexedItems} The options indexed with their labels and groups, the disabled ones marked
 */
function indexedOptions(items, props) {
  const disabled = new Set(props.disabledItems)
  const groups = props.itemGroups ?? {}
  return indexGroupedOptions(
    items.map((id) => ({
      disabled: disabled.has(id),
      group: Object.hasOwn(groups, String(id)) ? (groups[String(id)] ?? '') : '',
      id,
      label: optionLabel(props, id),
    })),
  )
}

/**
 * @param {OptionProps} props - The props
 * @returns {unknown} What of the props the options' collection depends on beside their identities
 */
function optionsDepend(props) {
  return [props.itemLabels ?? null, props.disabledItems ?? null, props.itemGroups ?? null]
}

/**
 * The items one list of options has and the next doesn't, each with its neighbors in the first, as a collection tells
 * a widget what an edit removed
 * @param {readonly ItemId[]} before - The options before
 * @param {readonly ItemId[]} after - The options after
 * @returns {readonly Removal[]} What the edit removed
 */
function removalsBetween(before, after) {
  if (before === after) {
    return []
  }
  const kept = new Set(after)
  return before.flatMap((item, at) =>
    kept.has(item) ? [] : [{ item, next: before[at + 1] ?? null, previous: before[at - 1] ?? null }],
  )
}

export { indexedOptions, optionLabel, optionsDepend, removalsBetween }
