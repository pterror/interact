/**
 * Filtering items held in an array by the words of a query, as design.md's palette does: an item stays when each word
 * typed is in its text (the item written as text), ignoring case; the order stays the array's.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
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
 * @param {readonly ItemId[]} items - The items, in order
 * @param {string} query - The query
 * @returns {Found<readonly ItemId[]>} The items with each word of the query in their text, in order
 */
function arrayWordFilter(items, query) {
  const words = wordsOf(query)
  const kept = items.filter((item) => {
    const text = String(item).toLowerCase()
    return words.every((word) => text.includes(word))
  })
  return { collection: kept, count: kept.length }
}

export { arrayWordFilter }
