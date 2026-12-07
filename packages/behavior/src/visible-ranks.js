/**
 * The ranks in view: from the pixels in view, which the renderer reports, and how many items there are, asked of a
 * RanksIn implementation (a layout) now or later. Any change to what the answer depends on asks again, and gives up the
 * question before; the ranks last answered hold until the new answer comes.
 */

/** @typedef {number} i53 */

/**
 * Ranks from `from` up to `to`
 * @typedef {Readonly<{ from: i53, to: i53 }>} Ranks
 */

/**
 * `visible`: the pixels in view, along the list from its first rank's edge, from `start` up to `end` (a scroll or a
 * resize). `count`: how many items the list holds. `relaid`: the layout changed (a row measured, say), so the same
 * pixels may hold other ranks. `retry`: asks again after a failure
 * @typedef {Readonly<{ type: 'visible', start: number, end: number }>
 *   | Readonly<{ type: 'count', count: i53 }>
 *   | Readonly<{ type: 'relaid' }>
 *   | Readonly<{ type: 'retry' }>} VisibleRanksMove
 */

/**
 * The answer to a `ranksIn` question, or one part of it (`more`: another part follows, which replaces it)
 * @typedef {Readonly<{ answer: i53, value: Ranks, more: boolean }>} RanksInAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/** @typedef {VisibleRanksMove | RanksInAnswer | Failed | Ended} VisibleRanksInput */

/**
 * The ranks of the `count` items whose places lie in the pixels from `start` up to `end`, within `[0, count]`
 * @typedef {Readonly<{ question: 'ranksIn', id: i53, start: number, end: number, count: i53 }>} RanksInQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/** @typedef {RanksInQuestion | Cancel} VisibleRanksEffect */

/**
 * @typedef {Readonly<{
 *   start: number,
 *   end: number,
 *   count: i53,
 *   ranks: Ranks,
 *   asked: i53,
 *   last: i53,
 *   failed: string | null,
 * }>} VisibleRanksState
 */

/** @typedef {readonly [VisibleRanksState, readonly VisibleRanksEffect[]]} VisibleRanksResult */

/**
 * Asks for the ranks in view, giving up the question out
 * @param {VisibleRanksState} state - The state
 * @returns {VisibleRanksResult} The state, asking
 */
function ask(state) {
  const id = state.last + 1
  /** @type {VisibleRanksEffect} */
  const question = { count: state.count, end: state.end, id, question: 'ranksIn', start: state.start }
  return [
    { ...state, asked: id, failed: null, last: id },
    state.asked === 0 ? [question] : [{ cancel: state.asked }, question],
  ]
}

/**
 * @param {Readonly<{ start: number, end: number, count: i53 }>} params - The pixels in view, and how many items there
 *   are, at first
 * @returns {VisibleRanksResult} The first state, asking for its ranks
 */
function init(params) {
  return ask({
    asked: 0,
    count: params.count,
    end: params.end,
    failed: null,
    last: 0,
    ranks: { from: 0, to: 0 },
    start: params.start,
  })
}

/**
 * @param {VisibleRanksState} state - The state
 * @param {VisibleRanksInput} input - A change to what is in view, or an answer
 * @returns {VisibleRanksResult} The state after, and the questions asked or given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: input.more ? state.asked : 0, ranks: input.value }, []]
  }
  if ('failed' in input) {
    if (input.failed !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0, failed: input.error }, []]
  }
  if ('ended' in input) {
    if (input.ended !== state.asked) {
      return [state, []]
    }
    return [{ ...state, asked: 0 }, []]
  }
  switch (input.type) {
    case 'visible': {
      if (input.start === state.start && input.end === state.end) {
        return [state, []]
      }
      return ask({ ...state, end: input.end, start: input.start })
    }
    case 'count': {
      if (input.count === state.count) {
        return [state, []]
      }
      return ask({ ...state, count: input.count })
    }
    case 'relaid':
    case 'retry': {
      return ask(state)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {VisibleRanksState} state - The state
 * @returns {Ranks} The ranks in view, as last answered (none, until the first answer)
 */
function ranks(state) {
  return state.ranks
}

/**
 * @param {VisibleRanksState} state - The state
 * @returns {boolean} Whether a question is out, so the ranks may be about to change
 */
function asking(state) {
  return state.asked !== 0
}

/**
 * @param {VisibleRanksState} state - The state
 * @returns {string | null} Why the last question failed, until the next is asked; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const visibleRanks = { asking, failed, init, ranks, step }

export { visibleRanks }
