/**
 * Indexing items: what makes the indexed implementations' answers cheap (indexed-locate.js and the others), made once
 * from the items in their order. An index is a value like the array it is made from: a change makes another.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * One item moved: the item at rank `from` taken out and `item` put in its place at rank `to`, the items between
 * closing up behind it. `item` is the item as the change gave it, which is the one taken out, though maybe written
 * otherwise (`-0` for `0`)
 * @typedef {Readonly<{ from: i53, to: i53, item: ItemId }>} Move
 */

/**
 * Items in an order, with what makes finding one cheap. `items` is the order it was indexed in, `texts` each of those
 * items' text lowercased, and `ranks` each item's first rank there, by the item's text (`3` and `'3'` share it, and
 * `items` tells them apart). `unique` is whether each item is found at its own rank, as `indexOf` finds it: no item
 * in `items` twice, and no `NaN`. The order now is `items` with `moves` made after, in turn; only a `unique` index
 * has moves
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   texts: readonly string[],
 *   ranks: Readonly<Record<string, i53>>,
 *   unique: boolean,
 *   moves: readonly Move[],
 * }>} IndexedItems
 */

/**
 * An item and the text it is found by
 * @typedef {Readonly<{ id: ItemId, text: string }>} TextItem
 */

/**
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - An item
 * @returns {i53} Its first rank in the order indexed, or -1 if it isn't there
 */
function indexedRank(indexed, item) {
  const { items, ranks } = indexed
  /** @type {i53} */
  const at = Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
  return at === -1 || (items[at] ?? null) === item ? at : items.indexOf(item)
}

/**
 * @param {readonly ItemId[]} items - The items, in order
 * @param {readonly string[]} texts - Their texts lowercased, in the same order
 * @returns {IndexedItems} The items indexed, with no moves
 */
function indexOrder(items, texts) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  /** @type {IndexedItems} */
  const made = { items, moves: [], ranks, texts, unique: true }
  return { ...made, unique: items.every((item, at) => indexedRank(made, item) === at) }
}

/**
 * Items whose identity is also their text (a list of names), indexed: as `idPrefixFind` finds them
 * @param {readonly ItemId[]} items - The items, in order
 * @returns {IndexedItems} The items indexed
 */
function indexItems(items) {
  return indexOrder(
    items,
    items.map((item) => String(item).toLowerCase()),
  )
}

/**
 * Items found by a text of their own, indexed: as `prefixFind` finds them
 * @param {readonly TextItem[]} items - The items, in order
 * @returns {IndexedItems} The items indexed
 */
function indexTextItems(items) {
  return indexOrder(
    items.map((one) => one.id),
    items.map((one) => one.text.toLowerCase()),
  )
}

export { indexItems, indexTextItems }
