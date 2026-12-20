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
 * Items in an order, with what makes finding one cheap. `items` is the order it was indexed in, `labels` each of those
 * items' text as written, `texts` the same lowercased, `disabled` whether each is disabled (which the indexed Neighbor
 * and Find count as any other: none is chosen, selected or activated), and `ranks` each item's first rank there, by the item's text (`3` and `'3'` share
 * it, and `items` tells them apart). `unique` is whether each item is found at its own rank, as `indexOf` finds it: no
 * item in `items` twice, and no `NaN`. The order now is `items` with `moves` made after, in turn; only a `unique`
 * index has moves
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   labels: readonly string[],
 *   texts: readonly string[],
 *   disabled: readonly boolean[],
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
 * An option: its identity, the text it is named and found by (its label), and whether it is disabled
 * @typedef {Readonly<{ id: ItemId, label: string, disabled: boolean }>} OptionItem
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
 * @param {readonly string[]} labels - Their texts, in the same order
 * @param {readonly boolean[]} disabled - Whether each is disabled, in the same order
 * @returns {IndexedItems} The items indexed, with no moves
 */
function indexOrder(items, labels, disabled) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  const texts = labels.map((label) => label.toLowerCase())
  /** @type {IndexedItems} */
  const made = { disabled, items, labels, moves: [], ranks, texts, unique: true }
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
    // oxlint-disable-next-line unicorn/prefer-native-coercion-functions -- the generator's subset passes no function as a value
    items.map((item) => String(item)),
    items.map(() => false),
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
    items.map((one) => one.text),
    items.map(() => false),
  )
}

/**
 * Options, each with its label and whether it is disabled, indexed: found by their labels, the disabled ones too
 * @param {readonly OptionItem[]} options - The options, in order
 * @returns {IndexedItems} The options indexed
 */
function indexOptions(options) {
  return indexOrder(
    options.map((one) => one.id),
    options.map((one) => one.label),
    options.map((one) => one.disabled),
  )
}

export { indexItems, indexOptions, indexTextItems }
