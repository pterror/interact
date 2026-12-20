/**
 * Filtering indexed items (indexed-items.js) by the words of a query, as design.md's palette does: an item stays when
 * each word typed is in its text, ignoring case. What stays is indexed again, in the order now, so the questions over
 * it cost what they cost over any indexed items.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * One item moved: the item at rank `from` taken out and `item` put in its place at rank `to`, the items between
 * closing up behind it
 * @typedef {Readonly<{ from: i53, to: i53, item: ItemId }>} Move
 */

/**
 * Items in an order, with what makes finding one cheap, as indexed-items.js makes them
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
 * The items a query finds: their collection, and how many there are
 * @template C
 * @typedef {Readonly<{ collection: C, count: i53 }>} Found
 */

/**
 * A local Filter implementation over a collection `C`: the items of it a query finds
 * @template C
 * @typedef {(collection: C, query: string) => Found<C>} Filter
 */

/**
 * @param {string} character - One UTF-16 unit
 * @returns {boolean} Whether it is white space, as `trim` takes it
 */
function isSpace(character) {
  return character.trim() === ''
}

/**
 * @param {string} text - A text
 * @param {i53} at - Where in it
 * @returns {readonly string[]} The word that starts there, if one does: what white space separates
 */
function wordAt(text, at) {
  if (isSpace(text.slice(at, at + 1)) || (at > 0 && !isSpace(text.slice(at - 1, at)))) {
    return []
  }
  const length = text
    .slice(at)
    .split('')
    .findIndex((one) => isSpace(one))
  return [length === -1 ? text.slice(at) : text.slice(at, at + length)]
}

/**
 * @param {string} query - A query
 * @returns {readonly string[]} Its words, in lower case
 */
function wordsOf(query) {
  const text = query.toLowerCase()
  return text.split('').flatMap((_, at) => wordAt(text, at))
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {ItemId} item - An item
 * @returns {i53} Its first rank in the order indexed, or -1 if it isn't there
 */
function rankOf(indexed, item) {
  const { items, ranks } = indexed
  /** @type {i53} */
  const at = Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
  return at === -1 || (items[at] ?? null) === item ? at : items.indexOf(item)
}

/**
 * @param {readonly ItemId[]} order - Items in an order
 * @param {Move} move - A move
 * @returns {readonly ItemId[]} The order after it
 */
function movedIn(order, move) {
  const without = [...order.slice(0, move.from), ...order.slice(move.from + 1)]
  return [...without.slice(0, move.to), move.item, ...without.slice(move.to)]
}

/**
 * @param {IndexedItems} indexed - The items found among
 * @param {readonly ItemId[]} items - Some of them, in order
 * @returns {IndexedItems} Those items indexed, each with its label, text, group and whether it is disabled, with no moves,
 *   as indexed-items.js indexes them
 */
function indexOrder(indexed, items) {
  const last = items.length - 1
  const ranks = Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
  const was = items.map((item) => rankOf(indexed, item))
  /** @type {IndexedItems} */
  const made = {
    disabled: was.map((rank) => indexed.disabled[rank] ?? false),
    groups: indexed.groups.length === 0 ? [] : was.map((rank) => indexed.groups[rank] ?? ''),
    items,
    labels: was.map((rank) => indexed.labels[rank] ?? ''),
    moves: [],
    ranks,
    texts: was.map((rank) => indexed.texts[rank] ?? ''),
    unique: true,
  }
  return { ...made, unique: items.every((item, at) => rankOf(made, item) === at) }
}

/**
 * @param {IndexedItems} indexed - The items
 * @param {string} query - The query
 * @returns {Found<IndexedItems>} The items with each word of the query in their text, in the order now, indexed
 */
function indexedWordFilter(indexed, query) {
  const words = wordsOf(query)
  const order = indexed.moves.reduce(movedIn, indexed.items)
  const kept = order.filter((item) => {
    const text = indexed.texts[rankOf(indexed, item)] ?? ''
    return words.every((word) => text.includes(word))
  })
  return { collection: indexOrder(indexed, kept), count: kept.length }
}

export { indexedWordFilter }
