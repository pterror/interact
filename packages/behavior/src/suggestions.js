/**
 * Suggestions while a text is written, as editors' completions are: after text is typed, or when asked for, a
 * `suggest` question asks what could go at the caret, and its answer is what to replace (`from` to `to`, the word
 * being written) and the options for it, the first of them active. Further typing asks again, while what was shown
 * stays until the answer, what it replaces moved with the edit; deleting asks again only while suggestions are shown. `close` hides them until they are
 * asked for or text is typed again. Moves go through the options and stop at their ends; taking one is the widget's,
 * which reads the active option and what it replaces, and closes them.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * An option: what it is shown as, and the text it puts in place of what it replaces
 * @typedef {Readonly<{ label: string, insert: string }>} SuggestOption
 */

/**
 * What could go at the caret: the text from `from` to `to` (UTF-16 offsets) replaced by one of the options
 * @typedef {Readonly<{ from: i32, to: i32, options: readonly SuggestOption[] }>} Suggestion
 */

/**
 * What could go at `at` in `text`, answered with a `Suggestion`, or `null` for nothing; `explicit` when a person asked
 * for it, rather than typed
 * @typedef {Readonly<{ question: 'suggest', id: i53, text: string, at: i32, explicit: boolean }>} SuggestQuestion
 */

/**
 * `edited`: the text is `text` now, the caret at `at`, after text was typed (`typed`) or deleted, and the text the
 * suggestions shown replace is from `from` to `to` in it (the widget moves it with the edit). `ask`: a person asks
 * for suggestions. `by`: the active option moves. `close` hides them, and gives up the question out
 * @typedef {Readonly<{ type: 'edited', text: string, at: i32, typed: boolean, from: i32, to: i32 }>
 *   | Readonly<{ type: 'ask', text: string, at: i32 }>
 *   | Readonly<{ type: 'by', by: i32 }>
 *   | Readonly<{ type: 'close' }>
 *   | Readonly<{ answer: i53, value: Suggestion | null, more: boolean }>
 *   | Readonly<{ failed: i53, error: string }>
 *   | Readonly<{ ended: i53 }>} SuggestionsInput
 */

/** @typedef {SuggestQuestion | Readonly<{ cancel: i53 }>} SuggestionsEffect */

/**
 * What is shown (`null`: nothing), the active option, the question out (0: none), the last id, and why the latest
 * question failed
 * @typedef {Readonly<{
 *   shown: Suggestion | null,
 *   active: i32,
 *   asked: i53,
 *   last: i53,
 *   failed: string | null,
 * }>} SuggestionsState
 */

/** @typedef {readonly [SuggestionsState, readonly SuggestionsEffect[]]} SuggestionsResult */

/**
 * @returns {SuggestionsResult} Nothing shown
 */
function init() {
  return [{ active: 0, asked: 0, failed: null, last: 0, shown: null }, []]
}

/**
 * @param {SuggestionsState} state - The state
 * @returns {readonly SuggestionsEffect[]} The cancel of the question out, if any
 */
function cancelOut(state) {
  return state.asked === 0 ? [] : [{ cancel: state.asked }]
}

/**
 * Asks what could go at the caret, giving up the question out
 * @param {SuggestionsState} state - The state
 * @param {string} text - The text
 * @param {i32} at - The caret
 * @param {boolean} explicit - Whether a person asked
 * @returns {SuggestionsResult} The state after, and the question
 */
function ask(state, text, at, explicit) {
  const id = state.last + 1
  return [{ ...state, asked: id, last: id }, [...cancelOut(state), { at, explicit, id, question: 'suggest', text }]]
}

/**
 * @param {SuggestionsState} state - The state
 * @param {SuggestionsInput} input - An input
 * @returns {SuggestionsResult} The state after, and the questions asked and given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    const { value } = input
    const showing = value === null || value.options.length === 0 ? null : value
    return [{ ...state, active: 0, asked: input.more ? state.asked : 0, failed: null, shown: showing }, []]
  }
  if ('failed' in input) {
    return input.failed === state.asked ? [{ ...state, asked: 0, failed: input.error }, []] : [state, []]
  }
  if ('ended' in input) {
    return input.ended === state.asked ? [{ ...state, asked: 0 }, []] : [state, []]
  }
  switch (input.type) {
    case 'edited': {
      const was = state.shown
      if (was === null) {
        return input.typed ? ask(state, input.text, input.at, false) : [state, []]
      }
      return ask({ ...state, shown: { ...was, from: input.from, to: input.to } }, input.text, input.at, false)
    }
    case 'ask': {
      return ask(state, input.text, input.at, true)
    }
    case 'by': {
      const count = state.shown === null ? 0 : state.shown.options.length | 0
      return [{ ...state, active: Math.max(0, Math.min((count - 1) | 0, (state.active + input.by) | 0)) }, []]
    }
    case 'close': {
      return [{ ...state, active: 0, asked: 0, shown: null }, cancelOut(state)]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SuggestionsState} state - The state
 * @returns {Suggestion | null} What is shown, or `null`
 */
function shown(state) {
  return state.shown
}

/**
 * @param {SuggestionsState} state - The state
 * @returns {i32} The active option's place among the options shown
 */
function active(state) {
  return state.active
}

/**
 * @param {SuggestionsState} state - The state
 * @returns {string | null} Why the latest question failed, until the next is answered; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const suggestions = { active, failed, init, shown, step }

export { suggestions }
