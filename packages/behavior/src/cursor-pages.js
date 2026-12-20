/**
 * A list read a page at a time after a cursor, with no ranks or total of its own: its items are the pages read so far,
 * in order (list's cursorPages, as a pure module). Each page read keeps its cursor and the cursor of the page after it,
 * so the list goes on from where it was read to (`more`), and reads again the pages it holds in one question when the
 * source changes (`changed`), so they always follow one another; the pages known after a page whose next cursor moved
 * are forgotten. One question is out at a time, and only the answer to the latest is used; a failed read leaves what
 * is held. Each part of an answer shows as it comes.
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
 * `more`: read the page after the last held (the first, when none is), unless the list's end is held, a read is out,
 * or the last read failed (`retry` asks it again). `changed`: the source changed, so the pages held are read again,
 * the question out given up. `retry`: asks again what failed. `stop`: gives up the question out
 * @typedef {Readonly<{ type: 'more' }>
 *   | Readonly<{ type: 'changed' }>
 *   | Readonly<{ type: 'retry' }>
 *   | Readonly<{ type: 'stop' }>} CursorPagesMove
 */

/**
 * The answer to a `pages` question, or one part of it (`more`: another part follows): pages, each the page after the
 * one before, the first at the cursor asked from. Each part holds the pages after the last part's
 * @template T
 * @typedef {Readonly<{ answer: i53, value: readonly Page<T>[], more: boolean }>} PagesAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/**
 * @template T
 * @typedef {CursorPagesMove | PagesAnswer<T> | Failed | Ended} CursorPagesInput
 */

/**
 * The pages from the one at cursor `from` (`null`: the first), each the page after the one before: at most `count`,
 * fewer where the list ends or the source reads fewer at once
 * @typedef {Readonly<{ question: 'pages', id: i53, from: Cursor | null, count: i53 }>} PagesQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/** @typedef {PagesQuestion | Cancel} CursorPagesEffect */

/**
 * `pages` are the pages held, in order, `read` whether any answer has come, and `end` whether the last answer held the
 * list's last page, or no item; `asked` is the question out (0: none),
 * `at` the page it reads from (the pages from there on give way to its answer), `count` how many it asks for, and
 * `parts` what has come of its answer; `failed` is why the last question failed. `again` is the last question asked,
 * kept for `retry`
 * @template T
 * @typedef {Readonly<{
 *   pages: readonly Page<T>[],
 *   read: boolean,
 *   end: boolean,
 *   asked: i53,
 *   at: i53,
 *   count: i53,
 *   parts: readonly Page<T>[],
 *   last: i53,
 *   failed: string | null,
 *   again: Readonly<{ at: i53, count: i53 }> | null,
 * }>} CursorPagesState
 */

/**
 * @template T
 * @typedef {readonly [CursorPagesState<T>, readonly CursorPagesEffect[]]} CursorPagesResult
 */

/**
 * @template T
 * @param {Readonly<{ last: i53 }>} params - The id of the last question asked before (0 for none): ids go on from it
 * @returns {CursorPagesResult<T>} The first state: nothing read, nothing asked
 */
function init(params) {
  return [
    {
      again: null,
      asked: 0,
      at: 0,
      count: 0,
      end: false,
      failed: null,
      last: params.last,
      pages: [],
      parts: [],
      read: false,
    },
    [],
  ]
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {readonly CursorPagesEffect[]} The cancel of the question out, or nothing
 */
function cancelOut(state) {
  return state.asked === 0 ? [] : [{ cancel: state.asked }]
}

/**
 * Asks for `count` pages from the page at `at` (the one after the last held, when `at` is past them), giving up the
 * question out
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @param {i53} at - The page to read from
 * @param {i53} count - How many pages
 * @returns {CursorPagesResult<T>} The state, asking
 */
function ask(state, at, count) {
  const id = state.last + 1
  const before = state.pages[at - 1] ?? null
  /** @type {Cursor | null} */
  const from = at === 0 || before === null ? null : before.next
  /** @type {CursorPagesEffect} */
  const question = { count, from, id, question: 'pages' }
  return [
    { ...state, again: { at, count }, asked: id, at, count, failed: null, last: id, parts: [] },
    [...cancelOut(state), question],
  ]
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {boolean} Whether the last page held is the list's last
 */
function atEnd(state) {
  return state.read && state.end
}

/**
 * Takes in the pages an answer read from page `at`: they replace the pages from there; past them, the pages held are
 * kept only while they still follow on (the next cursor of the last page read is the cursor of the next page held),
 * and none is kept after the list's last page
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @param {readonly Page<T>[]} fetched - The pages read
 * @returns {readonly Page<T>[]} The pages held after
 */
function taken(state, fetched) {
  const end = state.at + fetched.length
  const last = fetched.at(-1) ?? null
  const before = state.pages.slice(0, state.at)
  const after = state.pages.slice(end)
  const first = after[0] ?? null
  if (last === null) {
    return before
  }
  const follows = last.next !== null && first !== null && first.cursor === last.next
  return [...before, ...fetched, ...(follows ? after : [])]
}

/**
 * The answer to the question out has come in full: its pages are held
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @param {readonly Page<T>[]} fetched - Every page of the answer
 * @returns {CursorPagesResult<T>} The state after
 */
function settled(state, fetched) {
  const pages = taken(state, fetched)
  const last = pages.at(-1) ?? null
  // An answer that reads on without a single item is taken as the end: `more` asked again would read nothing again.
  const end = fetched.every((page) => page.items.length === 0) || (last?.next ?? null) === null
  return [{ ...state, asked: 0, end, pages, parts: [], read: true }, []]
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @param {CursorPagesInput<T>} input - A move, or a reply
 * @returns {CursorPagesResult<T>} The state after, and the questions asked or given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    const parts = [...state.parts, ...input.value]
    return input.more ? [{ ...state, parts }, []] : settled(state, parts)
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0, failed: input.error, parts: [] }, []]
  }
  if ('ended' in input) {
    return input.ended === state.asked ? settled(state, state.parts) : [state, []]
  }
  switch (input.type) {
    case 'more': {
      if (state.asked !== 0 || atEnd(state) || state.failed !== null) {
        return [state, []]
      }
      return ask(state, state.pages.length, 1)
    }
    case 'changed': {
      return ask(state, 0, Math.max(state.pages.length, 1))
    }
    case 'retry': {
      const { again } = state
      if (state.failed === null || again === null) {
        return [state, []]
      }
      return ask(state, again.at, again.count)
    }
    case 'stop': {
      return [{ ...state, asked: 0, parts: [] }, cancelOut(state)]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {readonly T[]} The items read, in order: those held, with what has come of the answer out in place of the
 *   pages it reads again
 */
function items(state) {
  const { parts } = state
  const shown =
    parts.length === 0
      ? state.pages
      : [...state.pages.slice(0, state.at), ...parts, ...state.pages.slice(state.at + parts.length)]
  return shown.flatMap((page) => page.items)
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {boolean} Whether the list's last page is held: no page is left to read
 */
function ended(state) {
  return atEnd(state)
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {boolean} Whether any answer has come
 */
function wasRead(state) {
  return state.read
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {boolean} Whether a read is out
 */
function reading(state) {
  return state.asked !== 0
}

/**
 * @template T
 * @param {CursorPagesState<T>} state - The state
 * @returns {string | null} Why the last read failed, until it is asked again; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const cursorPages = { ended, failed, init, items, reading, step, wasRead }

export { cursorPages }
