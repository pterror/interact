/**
 * Suggesting what follows a trigger, as mentions after `@` or commands after `/` are: from the trigger before the
 * caret, which starts the text or follows a break (white space or punctuation), to the caret (with no break between), the name being written is
 * completed from a list of names, those that start with it, ignoring case, in the list's order. The trigger alone
 * suggests every name. What is replaced is the trigger and the name, by the trigger and the name chosen.
 */

/** @typedef {number} i32 */

/**
 * What could go at the caret (suggestions.js): the text from `from` to `to` (UTF-16 offsets) replaced by one of the
 * options, each shown as its label
 * @typedef {Readonly<{ from: i32, to: i32, options: readonly Readonly<{ label: string, insert: string }>[] }>} Suggestion
 */

/** What ends a word, as word-suggest.js has it: white space and punctuation */
const BREAKS = ' \t\n.,;:!?()[]{}<>"\'`/\\|'

/**
 * A local Suggest implementation over a collection `C`: what could go at `at` in `text` (`null`: nothing), `explicit`
 * when a person asked
 * @template C
 * @typedef {(collection: C, text: string, at: i32, explicit: boolean) => Suggestion | null} Suggest
 */

/**
 * The names suggested after a trigger: the trigger (what starts a name, such as `@`), and the names
 * @typedef {Readonly<{ trigger: string, names: readonly string[] }>} Triggered
 */

/** How many options it suggests at most */
const MOST = 20

/**
 * @param {Triggered} triggered - The trigger and the names
 * @param {string} text - The text
 * @param {i32} at - The caret
 * @param {boolean} _explicit - Whether a person asked, which changes nothing: the trigger says when
 * @returns {Suggestion | null} The names the one being written starts, or `null`
 */
function triggerSuggest(triggered, text, at, _explicit) {
  const parts = text.slice(0, at).split(triggered.trigger)
  const named = parts.at(-1) ?? ''
  // Exact: a string's length is below 2^31 on every target
  const from = (at - named.length - triggered.trigger.length) | 0
  if (parts.length < 2 || BREAKS.split('').some((mark) => named.includes(mark))) {
    return null
  }
  const before = text.slice(0, from)
  if (before !== '' && !BREAKS.split('').some((mark) => before.endsWith(mark))) {
    return null
  }
  const written = named.toLowerCase()
  const options = triggered.names
    .filter((name) => name.toLowerCase().startsWith(written))
    .slice(0, MOST)
    .map((name) => ({ insert: `${triggered.trigger}${name}`, label: name }))
  return options.length === 0 ? null : { from, options, to: at }
}

export { triggerSuggest }
