/**
 * Finding items held in an array by the start of their text, ignoring case.
 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * An item and the text it is found by
 * @typedef {Readonly<{ id: ItemId, text: string }>} TextItem
 */

/**
 * A local Find implementation over a collection `C`: the first item, going on and wrapping round, whose text matches
 * `prefix`, looking from `from` (from the item after it when `next`); `null` when none matches
 * @template C
 * @typedef {(collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null} Find
 */

/**
 * The first item, going on and wrapping round, whose text starts with `prefix`, ignoring case: looking from `from`
 * (from the item after it when `next`), or from the first item when `from` is `null` or not in the array
 * @param {readonly TextItem[]} items - The items, in order
 * @param {string} prefix - What the text starts with
 * @param {ItemId | null} from - Where to look from
 * @param {boolean} next - Whether to look from the item after `from`
 * @returns {ItemId | null} The item found; `null` when none matches
 */
function prefixFind(items, prefix, from, next) {
  const wanted = prefix.toLowerCase()
  const at = from === null ? -1 : items.findIndex((item) => item.id === from)
  const start = at === -1 ? 0 : next ? at + 1 : at
  const found = [...items.slice(start), ...items.slice(0, start)].find((item) =>
    item.text.toLowerCase().startsWith(wanted),
  )
  return found === undefined ? null : found.id
}

export { prefixFind }
