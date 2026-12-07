/**
 * Typeahead, as the WAI-ARIA listbox and menu patterns have it (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/):
 * text typed in quick succession makes a prefix, kept until a pause, and a Find implementation answers which item's
 * text starts with it. The first text typed, or the same text typed again, finds the next item after the one typing
 * starts from, so repeating a character cycles through the items starting with it; a longer prefix finds from that
 * item itself, so it stays while it still matches. Each item found is handed on as a `found` effect, which the
 * widget turns into a move on whatever holds the active item.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A move or the time: `type` adds `text` (a character, or more at once) to the prefix at `now`, looking from `from`
 * (the active item; `null` for none); `time` says the time is `now`, which clears the prefix once the pause is over;
 * `stop` clears the prefix and gives up the question out. Times are on the inputs' clock, in the unit of `pause`
 * @typedef {Readonly<{ type: 'type', text: string, from: ItemId | null, now: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'stop' }>} TypeaheadMove
 */

/**
 * The answer to a `find` question, or one part of it (`more`: another part follows)
 * @typedef {Readonly<{ answer: i53, value: ItemId | null, more: boolean }>} FindAnswer
 */

/**
 * A question failed: `error` is why, as the implementation words it
 * @typedef {Readonly<{ failed: i53, error: string }>} Failed
 */
/** @typedef {Readonly<{ ended: i53 }>} Ended */

/** @typedef {TypeaheadMove | FindAnswer | Failed | Ended} TypeaheadInput */

/**
 * The first item, going on and wrapping round, whose text starts with `prefix`: looking from `from` (from the item
 * after it when `next`), or from the first item when `from` is `null`. `null` when no item matches. Whether case and
 * the like count is the implementation's
 * @typedef {Readonly<{ question: 'find', id: i53, prefix: string, from: ItemId | null, next: boolean }>} FindQuestion
 */

/** @typedef {Readonly<{ cancel: i53 }>} Cancel */

/**
 * The host is to give a `time` input at `at` or later
 * @typedef {Readonly<{ type: 'setTimer', at: number }>} SetTimer
 */

/**
 * The latest find found `item`
 * @typedef {Readonly<{ type: 'found', item: ItemId }>} Found
 */

/** @typedef {FindQuestion | Cancel | SetTimer | Found} TypeaheadEffect */

/**
 * `prefix` is what has been typed, kept until `until`; `asked` is the question out (0: none); `found` is the latest
 * find's answer so far
 * @typedef {Readonly<{
 *   pause: number,
 *   prefix: string,
 *   until: number,
 *   asked: i53,
 *   last: i53,
 *   found: ItemId | null,
 *   failed: string | null,
 * }>} TypeaheadState
 */

/** @typedef {readonly [TypeaheadState, readonly TypeaheadEffect[]]} TypeaheadResult */

/**
 * @param {Readonly<{ pause: number }>} params - How long a prefix is kept after text is typed
 * @returns {TypeaheadResult} The first state: nothing typed
 */
function init(params) {
  return [{ asked: 0, failed: null, found: null, last: 0, pause: params.pause, prefix: '', until: 0 }, []]
}

/**
 * Gives up the question out, if any
 * @param {TypeaheadState} state - The state
 * @returns {readonly TypeaheadEffect[]} The cancel, or nothing
 */
function cancelOut(state) {
  return state.asked === 0 ? [] : [{ cancel: state.asked }]
}

/**
 * Text typed: the prefix after it, and the find it asks
 * @param {TypeaheadState} state - The state
 * @param {Readonly<{ text: string, from: ItemId | null, now: number }>} move - The text
 * @returns {TypeaheadResult} The state after, the find, and the timer for the pause
 */
function typed(state, move) {
  if (move.text === '') {
    return [state, []]
  }
  const prefix = typing(state, move.now) ? `${state.prefix}${move.text}` : move.text
  const repeated = prefix.split(move.text).every((between) => between === '')
  const id = state.last + 1
  const until = move.now + state.pause
  return [
    { ...state, asked: id, failed: null, found: null, last: id, prefix, until },
    [
      ...cancelOut(state),
      { from: move.from, id, next: repeated, prefix: repeated ? move.text : prefix, question: 'find' },
      { at: until, type: 'setTimer' },
    ],
  ]
}

/**
 * @param {TypeaheadState} state - The state
 * @param {TypeaheadInput} input - A move, the time, or an answer
 * @returns {TypeaheadResult} The state after, the questions asked or canceled, timers, and the items found
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    const asked = input.more ? state.asked : 0
    return [{ ...state, asked, found: input.value }, input.value === null ? [] : [{ item: input.value, type: 'found' }]]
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
    case 'type': {
      return typed(state, input)
    }
    case 'time': {
      return [typing(state, input.now) ? state : { ...state, prefix: '' }, []]
    }
    case 'stop': {
      return [{ ...state, asked: 0, prefix: '' }, cancelOut(state)]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {TypeaheadState} state - The state
 * @param {number} now - The time
 * @returns {boolean} Whether a prefix is being typed: text typed less than the pause ago. While it is, a widget
 *   typically has a space typed into the prefix rather than taken as a command
 */
function typing(state, now) {
  return state.prefix !== '' && now < state.until
}

/**
 * @param {TypeaheadState} state - The state
 * @returns {boolean} Whether a find is under way (a question is out)
 */
function finding(state) {
  return state.asked !== 0
}

/**
 * @param {TypeaheadState} state - The state
 * @returns {ItemId | null} The item the latest find found so far; `null` while it hasn't, or when nothing matches
 */
function found(state) {
  return state.found
}

/**
 * @param {TypeaheadState} state - The state
 * @returns {string | null} Why the latest find failed, until text is typed again; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const typeahead = { failed, finding, found, init, step, typing }

export { typeahead }
