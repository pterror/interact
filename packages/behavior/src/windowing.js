/**
 * The items to draw of a list too long to draw whole: those at the ranks in view and `overscan` screens more each way,
 * asked of an ItemsAt implementation, and every tracked item (the active one, say) wherever it is, its rank asked of a
 * Locate implementation. Answers may come late, in parts, in any order, or fail: what was last answered stays drawn
 * until the answer that replaces it has come in full, and each part shows as it comes.
 *
 * Each rank holds at most one item and each item is drawn once: where answers disagree (one of them stale), the
 * window's answer wins over a located rank, and the latest part over earlier ones.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * Ranks from `from` up to `to`
 * @typedef {Readonly<{ from: i53, to: i53 }>} Ranks
 */

/**
 * An item drawn, and its rank
 * @typedef {Readonly<{ item: ItemId, rank: i53 }>} Placed
 */

/**
 * `inView`: the ranks in view. `track`: the items to keep drawn wherever they are (replacing those tracked before).
 * `changed`: the list changed, so every answer is asked again. `retry`: asks everything again after a failure. `stop`:
 * gives up every question out
 * @typedef {Readonly<{ type: 'inView', from: i53, to: i53 }>
 *   | Readonly<{ type: 'track', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'changed' }>
 *   | Readonly<{ type: 'retry' }>
 *   | Readonly<{ type: 'stop' }>} WindowingMove
 */

/**
 * Items at consecutive ranks from `from`: all the answer to an `itemsAt` question or one part of it, in any order
 * @typedef {Readonly<{ from: i53, items: readonly ItemId[] }>} ItemsAtValue
 */

/**
 * Where a `locate` question's item is: its rank, or `null` if the list doesn't hold it
 * @typedef {Readonly<{ rank: i53 | null }>} LocateValue
 */

/**
 * The answer to a question, or one part of it (`more`: another part follows). An `itemsAt` question's parts each
 * place their items; a `locate` question's parts each replace the one before
 * @typedef {Readonly<{ answer: i53, value: ItemsAtValue | LocateValue, more: boolean }>} WindowingAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/** @typedef {WindowingMove | WindowingAnswer | Failed | Ended} WindowingInput */

/**
 * The items from rank `from` up to `to`; fewer where the list ends
 * @typedef {Readonly<{ question: 'itemsAt', id: i53, from: i53, to: i53 }>} ItemsAtQuestion
 */

/**
 * The rank of `item`
 * @typedef {Readonly<{ question: 'locate', id: i53, item: ItemId }>} LocateQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/** @typedef {ItemsAtQuestion | LocateQuestion | Cancel} WindowingEffect */

/**
 * A tracked item: its rank as last answered (`null`: not known), the question out for it (0: none), and why the last
 * one failed (`null`: it didn't)
 * @typedef {Readonly<{ item: ItemId, rank: i53 | null, asked: i53, failed: string | null }>} Tracked
 */

/**
 * `wanted` is the window asked for last; `held` what was answered in full before, and `parts` what has come of the
 * answer to `asked`, and `failed` why the last question for the window failed. `drawn` is worked out from them and
 * `tracked` after each step
 * @typedef {Readonly<{
 *   overscan: i53,
 *   wanted: Ranks,
 *   asked: i53,
 *   held: readonly Placed[],
 *   parts: readonly ItemsAtValue[],
 *   tracked: readonly Tracked[],
 *   drawn: readonly Placed[],
 *   last: i53,
 *   failed: string | null,
 * }>} WindowingState
 */

/** @typedef {readonly [WindowingState, readonly WindowingEffect[]]} WindowingResult */

/** @type {readonly Placed[]} */
const NONE = []

/**
 * Places a block of items at consecutive ranks over items in rank order: whatever was at those ranks, and those items
 * at other ranks, give way
 * @param {readonly Placed[]} placed - Items, in rank order
 * @param {ItemsAtValue} block - The block
 * @returns {readonly Placed[]} The items, in rank order
 */
function placeBlock(placed, block) {
  const end = block.from + block.items.length
  return [
    ...placed.filter((one) => one.rank < block.from && !block.items.includes(one.item)),
    ...block.items.map((item, at) => ({ item, rank: block.from + at })),
    ...placed.filter((one) => one.rank >= end && !block.items.includes(one.item)),
  ]
}

/**
 * The part of a block within ranks
 * @param {ItemsAtValue} block - The block
 * @param {Ranks} ranks - The ranks
 * @returns {ItemsAtValue} What of it lies in them
 */
function clip(block, ranks) {
  const from = Math.max(block.from, ranks.from)
  const to = Math.min(block.from + block.items.length, ranks.to)
  return { from, items: to > from ? block.items.slice(from - block.from, to - block.from) : [] }
}

/**
 * The window drawn: what was held, within the ranks wanted, with each part answered so far placed over it in turn
 * @param {WindowingState} state - The state
 * @returns {readonly Placed[]} The items, in rank order
 */
function windowOf(state) {
  const { wanted } = state
  return placeAll(
    state.held.filter((one) => one.rank >= wanted.from && one.rank < wanted.to),
    state.parts,
  )
}

/**
 * @param {readonly Placed[]} placed - Items, in rank order
 * @param {readonly ItemsAtValue[]} parts - Parts of an answer
 * @returns {readonly Placed[]} The items with each part placed over them in turn, in rank order
 */
function placeAll(placed, parts) {
  return parts.reduce((before, part) => placeBlock(before, part), placed)
}

/**
 * Adds a tracked item at its rank, unless its rank or the item is drawn already
 * @param {readonly Placed[]} placed - Items, in rank order
 * @param {Tracked} tracked - The tracked item
 * @returns {readonly Placed[]} The items, in rank order
 */
function addTracked(placed, tracked) {
  const { rank } = tracked
  if (rank === null || placed.some((one) => one.rank === rank || one.item === tracked.item)) {
    return placed
  }
  const at = placed.findIndex((one) => one.rank > rank)
  const entry = { item: tracked.item, rank }
  return at === -1 ? [...placed, entry] : [...placed.slice(0, at), entry, ...placed.slice(at)]
}

/**
 * @param {WindowingState} state - The state
 * @returns {WindowingState} It, with what is drawn worked out again
 */
function redrawn(state) {
  return { ...state, drawn: state.tracked.reduce((placed, one) => addTracked(placed, one), windowOf(state)) }
}

/**
 * Asks for the window wanted, giving up the question out; what has come of its answer is held meanwhile
 * @param {WindowingState} state - The state
 * @returns {WindowingResult} The state, asking
 */
function askItems(state) {
  const id = state.last + 1
  /** @type {WindowingEffect} */
  const question = { from: state.wanted.from, id, question: 'itemsAt', to: state.wanted.to }
  return [
    { ...state, asked: id, failed: null, held: windowOf(state), last: id, parts: [] },
    state.asked === 0 ? [question] : [{ cancel: state.asked }, question],
  ]
}

/**
 * Asks for the rank of tracked items, giving up any question out for them
 * @param {WindowingState} state - The state
 * @param {readonly ItemId[]} items - The tracked items to ask about
 * @returns {WindowingResult} The state, asking
 */
function askRanks(state, items) {
  const chosen = state.tracked.filter((one) => items.includes(one.item))
  const done = chosen.reduce(
    (
      /** @type {Readonly<{ last: i53, effects: readonly WindowingEffect[], tracked: readonly Tracked[] }>} */ before,
      one,
    ) => {
      /** @type {i53} */
      const id = before.last + 1
      /** @type {WindowingEffect} */
      const question = { id, item: one.item, question: 'locate' }
      return {
        effects: [...before.effects, ...(one.asked === 0 ? [] : [{ cancel: one.asked }]), question],
        last: id,
        tracked: before.tracked.map((each) => (each.item === one.item ? { ...each, asked: id, failed: null } : each)),
      }
    },
    { effects: [], last: state.last, tracked: state.tracked },
  )
  return [{ ...state, last: done.last, tracked: done.tracked }, done.effects]
}

/**
 * Asks every question again: the window and every tracked item's rank
 * @param {WindowingState} state - The state
 * @returns {WindowingResult} The state, asking
 */
function askAll(state) {
  const [asked, items] = askItems(state)
  const [located, ranks] = askRanks(
    asked,
    asked.tracked.map((one) => one.item),
  )
  return [redrawn(located), [...items, ...ranks]]
}

/**
 * @param {WindowingState} state - The state
 * @param {Ranks} ranks - The ranks in view
 * @returns {WindowingResult} The state, asking for the window around them if it isn't the one asked for already
 */
function inView(state, ranks) {
  const screen = Math.max(ranks.to - ranks.from, 0)
  const wanted = {
    from: Math.max(ranks.from - screen * state.overscan, 0),
    to: Math.max(ranks.to + screen * state.overscan, 0),
  }
  if (wanted.from === state.wanted.from && wanted.to === state.wanted.to) {
    return [state, []]
  }
  const [asked, effects] = askItems({ ...state, wanted })
  return [redrawn(asked), effects]
}

/**
 * @param {WindowingState} state - The state
 * @param {readonly ItemId[]} items - The items to track now
 * @returns {WindowingResult} The state, asking for the ranks of those not tracked before, and giving up the questions
 *   for those no longer tracked
 */
function track(state, items) {
  const unique = items.filter((item, at) => items.indexOf(item) === at)
  /** @type {readonly WindowingEffect[]} */
  const cancels = state.tracked
    .filter((one) => one.asked !== 0 && !unique.includes(one.item))
    .map((one) => ({ cancel: one.asked }))
  const tracked = unique.map(
    (item) => state.tracked.find((one) => one.item === item) ?? { asked: 0, failed: null, item, rank: null },
  )
  const [asked, questions] = askRanks(
    { ...state, tracked },
    unique.filter((item) => !state.tracked.some((one) => one.item === item)),
  )
  return [redrawn(asked), [...cancels, ...questions]]
}

/**
 * Takes in the answer, or a part of it, to a question out
 * @param {WindowingState} state - The state
 * @param {WindowingAnswer} input - The answer
 * @returns {WindowingResult} The state after
 */
function answered(state, input) {
  const { value } = input
  if (input.answer === state.asked && 'items' in value) {
    const parts = [...state.parts, clip(value, state.wanted)]
    if (input.more) {
      return [redrawn({ ...state, parts }), []]
    }
    return [redrawn({ ...state, asked: 0, held: placeAll(NONE, parts), parts: [] }), []]
  }
  if ('rank' in value) {
    const tracked = state.tracked.map((one) =>
      one.asked === input.answer ? { ...one, asked: input.more ? one.asked : 0, rank: value.rank } : one,
    )
    return [redrawn({ ...state, tracked }), []]
  }
  return [state, []]
}

/**
 * @param {Readonly<{ overscan: i53 }>} params - How many screens to draw beyond the ranks in view, each way
 * @returns {WindowingResult} The first state: nothing in view, nothing tracked
 */
function init(params) {
  return [
    {
      asked: 0,
      drawn: [],
      failed: null,
      held: [],
      last: 0,
      overscan: params.overscan,
      parts: [],
      tracked: [],
      wanted: { from: 0, to: 0 },
    },
    [],
  ]
}

/**
 * @param {WindowingState} state - The state
 * @param {WindowingInput} input - A move, or an answer
 * @returns {WindowingResult} The state after, and the questions asked or given up
 */
function step(state, input) {
  if ('answer' in input) {
    return answered(state, input)
  }
  if ('failed' in input) {
    const id = input.failed
    if (id === state.asked) {
      return [redrawn({ ...state, asked: 0, failed: input.error, held: windowOf(state), parts: [] }), []]
    }
    if (!state.tracked.some((one) => one.asked === id)) {
      return [state, []]
    }
    const tracked = state.tracked.map((one) => (one.asked === id ? { ...one, asked: 0, failed: input.error } : one))
    return [{ ...state, tracked }, []]
  }
  if ('ended' in input) {
    const id = input.ended
    if (id === state.asked) {
      return [redrawn({ ...state, asked: 0, held: placeAll(NONE, state.parts), parts: [] }), []]
    }
    return [{ ...state, tracked: state.tracked.map((one) => (one.asked === id ? { ...one, asked: 0 } : one)) }, []]
  }
  switch (input.type) {
    case 'inView': {
      return inView(state, input)
    }
    case 'track': {
      return track(state, input.items)
    }
    case 'changed':
    case 'retry': {
      return askAll(state)
    }
    case 'stop': {
      /** @type {readonly WindowingEffect[]} */
      const cancels = [
        ...(state.asked === 0 ? [] : [{ cancel: state.asked }]),
        ...state.tracked.filter((one) => one.asked !== 0).map((one) => ({ cancel: one.asked })),
      ]
      return [
        redrawn({
          ...state,
          asked: 0,
          held: windowOf(state),
          parts: [],
          tracked: state.tracked.map((one) => ({ ...one, asked: 0 })),
        }),
        cancels,
      ]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {WindowingState} state - The state
 * @returns {readonly Placed[]} The items to draw, each with its rank, in rank order
 */
function drawn(state) {
  return state.drawn
}

/**
 * @param {WindowingState} state - The state
 * @param {ItemId} item - An item
 * @returns {i53 | null} Its rank, if it is drawn
 */
function rankOf(state, item) {
  const found = state.drawn.find((one) => one.item === item)
  return found === undefined ? null : found.rank
}

/**
 * @param {WindowingState} state - The state
 * @returns {boolean} Whether a question is out, so what is drawn may be about to change
 */
function asking(state) {
  return state.asked !== 0 || state.tracked.some((one) => one.asked !== 0)
}

/**
 * @param {WindowingState} state - The state
 * @returns {string | null} Why the window, or a tracked item's rank, couldn't be had, until it is asked again;
 *   `null` if nothing failed
 */
function failed(state) {
  const tracked = state.tracked.find((one) => one.failed !== null)
  return state.failed ?? (tracked === undefined ? null : tracked.failed)
}

const windowing = { asking, drawn, failed, init, rankOf, step }

export { windowing }
