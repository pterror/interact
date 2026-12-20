/**
 * Whether an indexed item (indexed-items.js) is disabled: looked up, so asking costs the same however many items
 * there are.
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
 * Items in an order, with what makes finding one cheap. `items` is the order it was indexed in, `labels` each of those
 * items' text as written, `texts` the same lowercased, `disabled` whether each is disabled (which the indexed Neighbor
 * and Find count as any other: none is chosen, selected or activated), `groups` each one's group (`''`, or no entry:
 * none; listbox-groups.js), and `ranks` each item's first rank there, by the item's text (`3` and `'3'` share it, and
 * `items` tells them apart). `unique` is whether each item is found at its own rank, as `indexOf` finds it: no
 * item in `items` twice, and no `NaN`. The order now is `items` with `moves` made after, in turn; only a `unique`
 * index has moves
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   labels: readonly string[],
 *   texts: readonly string[],
 *   disabled: readonly boolean[],
 *   groups: readonly string[],
 *   ranks: Readonly<Record<string, i53>>,
 *   unique: boolean,
 *   moves: readonly Move[],
 * }>} IndexedItems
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
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is disabled; `false` for an item not among them
 */
function indexedDisabled(indexed, item) {
  const at = indexedRank(indexed, item)
  return at !== -1 && (indexed.disabled[at] ?? false)
}

export { indexedDisabled }
