/**
 * A list read a page at a time after a cursor, with no ranks or total of its own: ranks count the pages read so far.
 * It holds one run of consecutive pages and keeps every page's cursor and size, so a dropped page is read again by its
 * cursor. Only the answer to the latest question is used.
 */

/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */

/**
 * A page: the cursor it was read at (none: the first), its keys, and the cursor of the page after it (none: the last)
 * @template K, C
 * @typedef {Readonly<{ cursor: C | undefined, keys: readonly K[], next: C | undefined }>} Page
 */

/**
 * The pages from the one at cursor `from` (none: the first), each the page after the one before: at most `count`,
 * fewer when the list ends or the source reads fewer at once; and hearing the list change
 * @template K, C
 * @typedef {Readonly<{
 *   fetch: (from: C | undefined, count: number) => Promise<readonly Page<K, C>[]>,
 *   watch: (listener: () => void) => () => void,
 * }>} Pages
 */

/**
 * The keys at ranks, a tracked key's rank, steps through the tracked keys, how many keys are known, whether the list's end
 * has been read, and hearing the tracked keys change
 * @template K
 * @typedef {Readonly<{
 *   keysAt: (from: number, to: number) => Promise<readonly K[]>,
 *   watch: (listener: () => void) => () => void,
 *   locate: (key: K) => Promise<number | undefined>,
 *   step: (key: K | undefined, by: number) => Promise<K | undefined>,
 *   count: Observable<number>,
 *   ended: Observable<boolean>,
 * }>} CursorPages
 */

/**
 * @template C
 * @typedef {Readonly<{ cursor: C | undefined, size: number, next: C | undefined }>} LoadedPage
 */

/**
 * @typedef {Readonly<{ start: number, count: number }>} Run
 */

/**
 * @template K
 * @typedef {Readonly<{ from: number, to: number, resolve: (keys: readonly K[]) => void }>} PendingRange
 */

/**
 * Tells each listener
 * @param {ReadonlySet<() => void>} listeners - The listeners
 * @returns {void}
 */
function notify(listeners) {
  for (const listener of listeners) {
    listener()
  }
}

/**
 * An Observable over listeners kept elsewhere
 * @template T
 * @param {() => T} get - The value now
 * @param {Set<() => void>} listeners - Where its listeners go
 * @returns {Observable<T>} It
 */
function observableBy(get, listeners) {
  return {
    get,
    watch(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

/**
 * Reads a list by its pages' cursors
 * @template K, C
 * @param {Pages<K, C>} pages - The source of pages
 * @returns {CursorPages<K>} The list as ranks
 */
function cursorPages(pages) {
  /** @type {LoadedPage<C>[]} */
  const known = []
  let ended = false
  /** @type {{ start: number, keys: (readonly K[])[] }} */
  let kept = { keys: [], start: 0 }
  let reading = false
  let changed = true
  /** @type {PendingRange<K> | undefined} */
  let wanted = undefined
  /** @type {PendingRange<K> | undefined} */
  let stalled = undefined
  /** @type {Set<() => void>} */
  const listeners = new Set()
  /** @type {Set<() => void>} */
  const countListeners = new Set()

  const total = () => known.reduce((sum, page) => sum + page.size, 0)
  const offsetOf = (/** @type {number} */ index) => known.slice(0, index).reduce((sum, page) => sum + page.size, 0)
  const perPage = () => Math.max(1, ...known.map((page) => page.size))
  const cursorAt = (/** @type {number} */ index) => (index < known.length ? known[index]?.cursor : known.at(-1)?.next)
  const keptKeys = () => kept.keys.flat()
  const keysIn = (/** @type {number} */ from, /** @type {number} */ to) => {
    const offset = offsetOf(kept.start)
    return keptKeys().filter((_, index) => offset + index >= from && offset + index < to)
  }

  /**
   * The run of pages ranks `from` up to `to` lie on
   * @param {number} from - The first rank
   * @param {number} to - The rank after the last
   * @returns {Run & { beyond: boolean } | undefined} The run, and whether it reads pages not known yet
   */
  const needed = (from, to) => {
    let offset = 0
    let first = known.length
    let last = -1
    for (const [index, page] of known.entries()) {
      if (first === known.length && offset + page.size > from) {
        first = index
      }
      if (offset < to) {
        last = index
      }
      offset += page.size
    }
    if (to > offset && !ended) {
      const more = Math.ceil((to - offset) / perPage())
      return { beyond: true, count: known.length - first + Math.max(more, 1), start: first }
    }
    return last >= first ? { beyond: false, count: last - first + 1, start: first } : undefined
  }

  const covered = (/** @type {Readonly<Run & { beyond: boolean }>} */ run) =>
    !run.beyond && kept.start <= run.start && run.start + run.count <= kept.start + kept.keys.length

  /**
   * Takes in the pages read from a run's start
   * @param {number} start - The run's first page
   * @param {readonly Page<K, C>[]} fetched - The pages read
   * @returns {void}
   */
  const take = (start, fetched) => {
    const countBefore = total()
    const endedBefore = ended
    const keysBefore = keptKeys()
    const offsetBefore = offsetOf(kept.start)
    for (const [index, page] of fetched.entries()) {
      known[start + index] = { cursor: page.cursor, next: page.next, size: page.keys.length }
    }
    const last = fetched.at(-1)
    const end = start + fetched.length
    if (last?.next === undefined) {
      known.length = Math.min(known.length, end)
      ended = true
    } else {
      if (known.length > end && known[end]?.cursor !== last.next) {
        known.length = end
      }
      ended = false
    }
    kept = { keys: fetched.map((page) => page.keys), start }
    const keysNow = keptKeys()
    if (total() !== countBefore || ended !== endedBefore) {
      notify(countListeners)
    }
    if (
      offsetOf(start) !== offsetBefore ||
      keysNow.length !== keysBefore.length ||
      keysNow.some((key, index) => keysBefore[index] !== key)
    ) {
      notify(listeners)
    }
  }

  /**
   * Reads a run and takes it in, then goes on with what is wanted; a read that fails leaves what is held
   * @param {Readonly<Run & { beyond: boolean }>} run - The run
   * @param {PendingRange<K> | undefined} asker - The range it reads for, if any
   * @returns {Promise<void>} When it is taken in
   */
  async function read(run, asker) {
    reading = true
    const knownBefore = known.length
    const fetched = await pages.fetch(cursorAt(run.start), run.count).catch(() => undefined)
    reading = false
    if (fetched !== undefined) {
      take(run.start, fetched)
    }
    if (asker !== undefined && (fetched === undefined || (run.beyond && known.length <= knownBefore && !ended))) {
      stalled = asker
    }
    pump()
  }

  /**
   * Starts the read that what is wanted needs, or answers the question waiting
   * @returns {void}
   */
  function pump() {
    if (reading) {
      return
    }
    if (changed) {
      changed = false
      const count = Math.max(kept.keys.length, 1)
      void read({ beyond: false, count, start: kept.keys.length > 0 ? kept.start : 0 }, undefined)
      return
    }
    const range = wanted
    if (range === undefined) {
      return
    }
    const run = needed(range.from, range.to)
    if (run === undefined || covered(run) || stalled === range) {
      wanted = undefined
      stalled = undefined
      range.resolve(keysIn(range.from, range.to))
      return
    }
    void read(run, range)
  }

  pages.watch(() => {
    changed = true
    pump()
  })
  pump()

  return {
    count: observableBy(total, countListeners),
    ended: observableBy(() => ended, countListeners),
    keysAt(from, to) {
      wanted?.resolve([])
      const { promise, resolve } = Promise.withResolvers()
      wanted = { from, resolve, to }
      pump()
      return promise
    },
    locate(key) {
      const at = keptKeys().indexOf(key)
      return Promise.resolve(at === -1 ? undefined : offsetOf(kept.start) + at)
    },
    step(key, by) {
      const keys = keptKeys()
      if (keys.length === 0) {
        return Promise.resolve(undefined)
      }
      if (key === undefined) {
        return Promise.resolve(by > 0 ? keys[Math.min(by, keys.length) - 1] : keys[Math.max(keys.length + by, 0)])
      }
      const at = keys.indexOf(key)
      return Promise.resolve(at === -1 ? key : keys[Math.min(Math.max(at + by, 0), keys.length - 1)])
    },
    watch(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

export { cursorPages }
