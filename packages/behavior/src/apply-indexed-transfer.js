/**
 * The changes an item moved between collections makes (apply-transfer.js), to indexed items (indexed-items.js): one
 * leaving goes out, and one entering comes in with its label and whether it is disabled. Either indexes the items
 * again, with any moves kept made in the index first: it costs a step for each item, as an item moved in from
 * elsewhere is rare beside one moved within.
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
 * `leave`: `item` goes out. `enter`: `item` comes in just after `target` (`after`) or just before it, or at the end
 * where `target` is `null` or not among the items, labelled `label` and disabled or not
 * @typedef {Readonly<{ type: 'leave', item: ItemId }>
 *   | Readonly<{
 *     type: 'enter',
 *     item: ItemId,
 *     label: string,
 *     disabled: boolean,
 *     target: ItemId | null,
 *     after: boolean,
 *   }>} TransferOp
 */

/** A move that moves nothing */
const STAY = { from: -1, item: 0, to: -1 }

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
/**
 * @param {readonly Move[]} moves - Moves, in turn
 * @param {i53} rank - A rank after them
 * @returns {i53} The rank the item there had before them
 */
function rankBefore(moves, rank) {
  /** @type {i53} */
  let at = rank
  /** @type {i53} */
  let step = moves.length - 1
  while (step >= 0) {
    const { from, to } = moves[step] ?? STAY
    if (at === to) {
      at = from
    } else if (from < to) {
      at = at >= from && at < to ? at + 1 : at
    } else {
      at = at > to && at <= from ? at - 1 : at
    }
    step -= 1
  }
  return at
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {i53} rank - A rank in the order now
 * @returns {ItemId | null} The item there, as the last move putting it there gave it; `null` past the ends
 */
function itemAt(indexed, rank) {
  const { items, moves } = indexed
  /** @type {i53} */
  let at = rank
  /** @type {i53} */
  let step = moves.length - 1
  while (step >= 0) {
    const { from, item, to } = moves[step] ?? STAY
    if (at === to) {
      return item
    }
    if (from < to) {
      at = at >= from && at < to ? at + 1 : at
    } else {
      at = at > to && at <= from ? at - 1 : at
    }
    step -= 1
  }
  return items[at] ?? null
}

/**
 * Items indexed afresh, each with what was kept for it
 * @param {readonly ItemId[]} items - The items, in order
 * @param {readonly string[]} labels - Their labels, in the same order
 * @param {readonly string[]} texts - Their labels lowercased, in the same order
 * @param {readonly boolean[]} disabled - Whether each is disabled, in the same order
 * @param {readonly string[]} groups - Each one's group, in the same order (empty: none is in a group)
 * @returns {IndexedItems} The items indexed, with no moves
 */
function indexOrder(items, labels, texts, disabled, groups) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  /** @type {IndexedItems} */
  const made = { disabled, groups, items, labels, moves: [], ranks, texts, unique: true }
  return { ...made, unique: items.every((item, at) => indexedRank(made, item) === at) }
}

/**
 * @param {IndexedItems} value - The items
 * @returns {IndexedItems} The same items in the same order, indexed in that order, with no moves
 */
function settled(value) {
  const { disabled, groups, items, labels, moves, texts } = value
  return indexOrder(
    items.map((item, /** @type {i53} */ rank) => itemAt(value, rank) ?? item),
    labels.map((label, /** @type {i53} */ rank) => labels[rankBefore(moves, rank)] ?? label),
    texts.map((text, /** @type {i53} */ rank) => texts[rankBefore(moves, rank)] ?? text),
    disabled.map((one, /** @type {i53} */ rank) => disabled[rankBefore(moves, rank)] ?? one),
    groups.map((one, /** @type {i53} */ rank) => groups[rankBefore(moves, rank)] ?? one),
  )
}

/**
 * @param {IndexedItems} value - The items before
 * @param {TransferOp} op - The change
 * @returns {IndexedItems} The items after. Unchanged when the item leaving isn't among them, or the one entering is
 *   already
 */
function applyIndexedTransfer(value, op) {
  if (op.type === 'leave') {
    if (!holds(value, op.item)) {
      return value
    }
    const now = settled(value)
    const gone = indexedRank(now, op.item)
    return indexOrder(
      now.items.filter((_, /** @type {i53} */ rank) => rank !== gone),
      now.labels.filter((_, /** @type {i53} */ rank) => rank !== gone),
      now.texts.filter((_, /** @type {i53} */ rank) => rank !== gone),
      now.disabled.filter((_, /** @type {i53} */ rank) => rank !== gone),
      now.groups.filter((_, /** @type {i53} */ rank) => rank !== gone),
    )
  }
  if (holds(value, op.item)) {
    return value
  }
  const now = settled(value)
  const there = op.target === null ? -1 : indexedRank(now, op.target)
  const at = there === -1 ? now.items.length : there + (op.after ? 1 : 0)
  const { disabled, groups, items, labels, texts } = now
  return indexOrder(
    [...items.slice(0, at), op.item, ...items.slice(at)],
    [...labels.slice(0, at), op.label, ...labels.slice(at)],
    [...texts.slice(0, at), op.label.toLowerCase(), ...texts.slice(at)],
    [...disabled.slice(0, at), op.disabled, ...disabled.slice(at)],
    groups.length === 0 ? [] : [...groups.slice(0, at), '', ...groups.slice(at)],
  )
}

export { applyIndexedTransfer }
