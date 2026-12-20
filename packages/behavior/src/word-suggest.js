/**
 * Suggesting words: the word being written before the caret (what runs back to a space, a line break or a mark of
 * punctuation) is completed from a list of words, those that start with it, ignoring case, in the list's order. It
 * suggests once a letter of the word is typed, or for an empty word when asked; a word already whole suggests
 * nothing more.
 */

/** @typedef {number} i32 */

/**
 * What could go at the caret (suggestions.js): the text from `from` to `to` (UTF-16 offsets) replaced by one of the
 * options, each shown as its label
 * @typedef {Readonly<{ from: i32, to: i32, options: readonly Readonly<{ label: string, insert: string }>[] }>} Suggestion
 */

/**
 * A local Suggest implementation over a collection `C`: what could go at `at` in `text` (`null`: nothing), `explicit`
 * when a person asked
 * @template C
 * @typedef {(collection: C, text: string, at: i32, explicit: boolean) => Suggestion | null} Suggest
 */

/** What ends a word: white space and punctuation */
const BREAKS = ' \t\n.,;:!?()[]{}<>"\'`/\\|'

/**
 * Where the word before a place starts, found by what follows the last break, so the text is cut only between code
 * points
 * @param {string} text - The text
 * @param {i32} at - The place, between code points
 * @returns {i32} Where the word ending there starts (`at` itself where none does)
 */
function wordStart(text, at) {
  const word = BREAKS.split('').reduce((rest, mark) => rest.split(mark).at(-1) ?? rest, text.slice(0, at))
  // Exact: a string's length is below 2^31 on every target
  return (at - word.length) | 0
}

/** How many options it suggests at most */
const MOST = 20

/**
 * @param {readonly string[]} words - The words it completes from, in order
 * @param {string} text - The text
 * @param {i32} at - The caret
 * @param {boolean} explicit - Whether a person asked
 * @returns {Suggestion | null} The words the one before the caret starts, or `null`
 */
function wordSuggest(words, text, at, explicit) {
  const from = wordStart(text, at)
  const written = text.slice(from, at).toLowerCase()
  if (written === '' && !explicit) {
    return null
  }
  const options = words
    .filter((word) => word.toLowerCase().startsWith(written) && word.length > written.length)
    .slice(0, MOST)
    .map((word) => ({ insert: word, label: word }))
  return options.length === 0 ? null : { from, options, to: at }
}

export { BREAKS, wordStart, wordSuggest }
