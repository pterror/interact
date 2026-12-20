/**
 * Drops into indexed items (indexed-items.js): a drop next to an item puts the dragged item there, as a `reorder`
 * change, both items looked up rather than looked for.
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
 * Next to `target`, after it or before it
 * @typedef {Readonly<{ target: ItemId, after: boolean }>} ListLanding
 */

/**
 * Puts `item` just after `target` (`after`) or just before it
 * @typedef {Readonly<{ type: 'reorder', item: ItemId, target: ItemId, after: boolean }>} OrderOp
 */

/**
 * A local Drop implementation over a collection `C`, for landings `L`: the change that lands `item` at `landing`,
 * which the widget makes; `null` refuses the drop, which leaves the collection as it is
 * @template C, L
 * @typedef {(collection: C, item: ItemId, landing: L) => OrderOp | null} Drop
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
 * Whether the items hold an item as `includes` tells, which finds `NaN` where `indexOf` doesn't: only an item whose
 * key the record holds may be among them
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is among them
 */
function holds(indexed, item) {
  return indexedRank(indexed, item) !== -1 || (Object.hasOwn(indexed.ranks, item) && indexed.items.includes(item))
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - The item dropped
 * @param {ListLanding} landing - Where it lands
 * @returns {OrderOp | null} The change putting it next to the landing's target; `null` when the items don't hold
 *   either (as `includes` tells), or they are the same
 */
function indexedDrop(indexed, item, landing) {
  const { after, target } = landing
  if (item === target || !holds(indexed, item) || !holds(indexed, target)) {
    return null
  }
  return { after, item, target, type: 'reorder' }
}

export { indexedDrop }
