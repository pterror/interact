/**
 * Finding items held in an array by the start of any word in their text, ignoring case, so that "rec" finds "Open
 * recent" as well as "Record".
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
 * @param {string} character - One UTF-16 unit
 * @returns {boolean} Whether it is part of a word: a letter that has case, or an ASCII digit. Anything else
 *   separates words, so in a script without case every character starts a word
 */
function inWord(character) {
  return character.toLowerCase() !== character.toUpperCase() || (character >= '0' && character <= '9')
}

/**
 * @param {string} text - A text, in lower case
 * @param {string} wanted - A prefix, in lower case
 * @returns {boolean} Whether the text starts with the prefix, or a word in it does: a character of a word that
 *   follows one that isn't
 */
function wordStartsWith(text, wanted) {
  return text
    .split('')
    .some(
      (character, at) =>
        (at === 0 || (inWord(character) && !inWord(text.slice(at - 1, at)))) && text.slice(at).startsWith(wanted),
    )
}

/**
 * A local Find implementation over a collection `C`: the first item, going on and wrapping round, whose text matches
 * `prefix`, looking from `from` (from the item after it when `next`); `null` when none matches
 * @template C
 * @typedef {(collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null} Find
 */

/**
 * The first item, going on and wrapping round, with a word in its text that starts with `prefix`, ignoring case:
 * looking from `from` (from the item after it when `next`), or from the first item when `from` is `null` or not in
 * the array
 * @param {readonly TextItem[]} items - The items, in order
 * @param {string} prefix - What a word starts with
 * @param {ItemId | null} from - Where to look from
 * @param {boolean} next - Whether to look from the item after `from`
 * @returns {ItemId | null} The item found; `null` when none matches
 */
function wordStartFind(items, prefix, from, next) {
  const wanted = prefix.toLowerCase()
  const at = from === null ? -1 : items.findIndex((item) => item.id === from)
  const start = at === -1 ? 0 : next ? at + 1 : at
  const found = [...items.slice(start), ...items.slice(0, start)].find((item) =>
    wordStartsWith(item.text.toLowerCase(), wanted),
  )
  return found === undefined ? null : found.id
}

export { wordStartFind }
