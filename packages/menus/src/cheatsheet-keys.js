/**
 * The ids a cheatsheet shows, as render draws them: while it is open, each id not hidden that has a binding to show,
 * grouped by category (in the order categories first come, `other` for none), in the entries' order within each;
 * nothing while it is closed.
 */

import { withStrings } from './strings.js'

/** @import { StringsOption } from './strings.js' */

/**
 * @typedef {Readonly<{ category?: string, hidden?: boolean }>} Entry
 */

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * @template {Entry} E
 * @typedef {Readonly<{
 *   entries: Observable<Readonly<Record<string, E>>>,
 *   describe: Observable<(entry: E) => readonly (readonly string[])[]>,
 *   open: Observable<boolean>,
 *   strings?: StringsOption,
 * }>} CheatsheetKeysOptions
 */

/** @type {readonly string[]} */
const NONE = []

/**
 * An entry's category
 * @param {Entry | undefined} entry - The entry
 * @param {string} other - The category of an entry with none
 * @returns {string} Its category
 */
function categoryOf(entry, other) {
  const category = entry?.category ?? ''
  return category === '' ? other : category
}

/**
 * The ids to show
 * @template {Entry} E
 * @param {CheatsheetKeysOptions<E>} options - The entries, by id; how an entry's bindings are shown (one with none
 *   shown is left out); whether the cheatsheet is open; and the words to show in place of English
 * @returns {Readonly<{ keys: () => readonly string[], watch: (listener: () => void) => () => void,
 *   groupOf: (id: string) => string }>} The RenderedKeys, and an id's category
 */
function cheatsheetKeys({ describe, entries, open, strings }) {
  const { other } = withStrings(strings)
  /** @type {Readonly<{ from: Readonly<Record<string, E>>, by: unknown, keys: readonly string[] }> | undefined} */
  let cached = undefined
  return {
    groupOf: (id) => categoryOf(entries.get()[id], other),
    keys() {
      if (!open.get()) {
        return NONE
      }
      const from = entries.get()
      const parts = describe.get()
      if (cached?.from !== from || cached.by !== parts) {
        /** @type {Map<string, string[]>} */
        const groups = new Map()
        for (const [id, entry] of Object.entries(from)) {
          if (entry.hidden !== true && parts(entry).length > 0) {
            const category = categoryOf(entry, other)
            groups.set(category, [...(groups.get(category) ?? []), id])
          }
        }
        cached = { by: parts, from, keys: [...groups.values()].flat() }
      }
      return cached.keys
    },
    watch(listener) {
      const stops = [entries.watch(listener), describe.watch(listener), open.watch(listener)]
      return () => {
        for (const stop of stops) {
          stop()
        }
      }
    },
  }
}

export { cheatsheetKeys }
