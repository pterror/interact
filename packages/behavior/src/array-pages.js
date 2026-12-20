/**
 * Pages over an array in memory (a Pages implementation): pages of `size` items, each page's cursor the rank it
 * starts at.
 */

/** @typedef {number} i53 */

/**
 * Where a page starts in the source: opaque, compared with `===`, never read into
 * @typedef {string | number} Cursor
 */

/**
 * A page: the cursor it was read at (`null`: the first), its items, and the cursor of the page after it (`null`: it is
 * the last)
 * @template T
 * @typedef {Readonly<{ cursor: Cursor | null, items: readonly T[], next: Cursor | null }>} Page
 */

/**
 * A local Pages implementation over a source `C` of items `T`: at most `count` pages, in order, from the page at `from`
 * (`null`: the first)
 * @template C, T
 * @typedef {(source: C, from: Cursor | null, count: i53) => readonly Page<T>[]} Pages
 */

/**
 * An array read in pages: its items, and how many a page holds (at least 1)
 * @template T
 * @typedef {Readonly<{ items: readonly T[], size: i53 }>} ArrayPages
 */

/**
 * @template T
 * @param {ArrayPages<T>} source - The array, and its page size
 * @param {i53} at - The rank a page starts at
 * @param {i53} count - How many pages, at most
 * @returns {readonly Page<T>[]} The pages from there, the first read at `at`
 */
function pagesFrom(source, at, count) {
  const size = Math.max(1, source.size)
  if (count < 1 || at >= source.items.length) {
    return []
  }
  const next = Math.min(at + size, source.items.length)
  /** @type {Page<T>} */
  const page = {
    cursor: at,
    items: source.items.slice(at, next),
    next: next < source.items.length ? next : null,
  }
  return [page, ...pagesFrom(source, next, count - 1)]
}

/**
 * @param {i53} size - A page's size
 * @param {i53} length - The array's length
 * @param {i53} at - A rank a page starts at
 * @param {Cursor} from - A cursor
 * @returns {i53} The rank of the page whose cursor is `from`, from `at` on; -1 if none is
 */
function startOf(size, length, at, from) {
  if (at >= length) {
    return -1
  }
  return at === from ? at : startOf(size, length, Math.max(at + 1, Math.min(at + size, length)), from)
}

/**
 * @template T
 * @param {ArrayPages<T>} source - The array, and its page size
 * @param {Cursor | null} from - The cursor to read from: a rank a page starts at, or `null` for the first
 * @param {i53} count - How many pages, at most
 * @returns {readonly Page<T>[]} The pages from there (an empty array is one empty page), none from a cursor no page
 *   starts at
 */
function arrayPages(source, from, count) {
  if (from === null) {
    const pages = pagesFrom(source, 0, count)
    const first = pages[0] ?? null
    if (first === null) {
      return count < 1 ? [] : [{ cursor: null, items: [], next: null }]
    }
    return [{ ...first, cursor: null }, ...pages.slice(1)]
  }
  const start = startOf(Math.max(1, source.size), source.items.length, 0, from)
  return start < 0 ? [] : pagesFrom(source, start, count)
}

export { arrayPages }
