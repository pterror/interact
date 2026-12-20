/**
 * A text's syntax tree, kept up to date as the text is edited: each edit asks a `parse` question with the text and
 * the edits made since the tree last answered, so an implementation that keeps its own trees (lezer's) parses again
 * only what the edits touched, and one that doesn't parses the text whole. Only the answer to the latest question is
 * taken. Until it comes, the tree last answered stands, with the edits made since, which a widget moves its nodes
 * through (text-ops.js, `mapPlace`) so what is drawn from it stays in place while the text changes.
 *
 * The tree is plain data: its nodes in order, each before the nodes inside it, each naming the node it is in by its
 * place in the list (`-1`: none, the top node).
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The text from `from` to `to` (UTF-16 offsets into the text before the change) replaced by `insert`
 * @typedef {Readonly<{ from: i32, to: i32, insert: string }>} Replacement
 */

/**
 * A change to a text (apply-text.js): replacements that don't overlap, in the order of their offsets, all against the
 * text before the change
 * @typedef {readonly Replacement[]} TextOp
 */

/**
 * A node of a syntax tree: its kind (the grammar's name for it), where it is in the text (UTF-16 offsets, `from` to
 * `to`), and the node it is in, by its place among the nodes (`-1`: none)
 * @typedef {Readonly<{ name: string, from: i32, to: i32, parent: i32 }>} SyntaxNode
 */

/**
 * The text's syntax tree: `text` is the text now, and `edits` the changes, in order, that made it from the text of
 * the tree last taken, which was the answer to the question numbered `since` (0: none yet). Each question is
 * numbered (`version`), so an implementation that keeps the trees it answered with knows which one the edits start
 * from; the number stays the same wherever the question is routed, where its `id` may not
 * @typedef {Readonly<{
 *   question: 'parse',
 *   id: i53,
 *   version: i53,
 *   text: string,
 *   edits: readonly TextOp[],
 *   since: i53,
 * }>} ParseQuestion
 */

/**
 * `edited`: the text changed by `op`, and is `text` now. `stop`: the question out is given up. An answer is the
 * tree's nodes; a later part replaces an earlier one
 * @typedef {Readonly<{ type: 'edited', text: string, op: TextOp }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ answer: i53, value: readonly SyntaxNode[], more: boolean }>
 *   | Readonly<{ failed: i53, error: string }>
 *   | Readonly<{ ended: i53 }>} SyntaxTreeInput
 */

/** @typedef {ParseQuestion | Readonly<{ cancel: i53 }>} SyntaxTreeEffect */

/**
 * The tree last answered and the text it was parsed from, the edits made since to that text, the question out (0:
 * none), how many of the edits it was asked with and its text, the question the tree answered, the last id, and why
 * the latest question failed
 * @typedef {Readonly<{
 *   nodes: readonly SyntaxNode[],
 *   text: string,
 *   edits: readonly TextOp[],
 *   asked: i53,
 *   askedWith: i32,
 *   askedText: string,
 *   since: i53,
 *   last: i53,
 *   failed: string | null,
 * }>} SyntaxTreeState
 */

/** @typedef {readonly [SyntaxTreeState, readonly SyntaxTreeEffect[]]} SyntaxTreeResult */

/**
 * Asks for the tree of a text, giving up the question out
 * @param {SyntaxTreeState} state - The state
 * @param {string} written - The text
 * @returns {SyntaxTreeResult} The state after, and the question
 */
function ask(state, written) {
  const id = state.last + 1
  /** @type {readonly SyntaxTreeEffect[]} */
  const cancel = state.asked === 0 ? [] : [{ cancel: state.asked }]
  return [
    { ...state, asked: id, askedText: written, askedWith: state.edits.length | 0, last: id },
    [...cancel, { edits: state.edits, id, question: 'parse', since: state.since, text: written, version: id }],
  ]
}

/**
 * @param {Readonly<{ text: string }>} params - The text it starts with
 * @returns {SyntaxTreeResult} No tree yet, and the question for the first
 */
function init(params) {
  return ask(
    { asked: 0, askedText: '', askedWith: 0, edits: [], failed: null, last: 0, nodes: [], since: 0, text: '' },
    params.text,
  )
}

/**
 * @param {SyntaxTreeState} state - The state
 * @param {SyntaxTreeInput} input - An edit, a stop, or a reply
 * @returns {SyntaxTreeResult} The state after, and the questions asked and given up
 */
function step(state, input) {
  if ('answer' in input) {
    if (input.answer !== state.asked) {
      return [state, []]
    }
    return [
      {
        ...state,
        asked: input.more ? state.asked : 0,
        askedWith: 0,
        edits: state.edits.slice(state.askedWith),
        failed: null,
        nodes: input.value,
        since: state.asked,
        text: state.askedText,
      },
      [],
    ]
  }
  if ('failed' in input) {
    return input.failed === state.asked ? [{ ...state, asked: 0, failed: input.error }, []] : [state, []]
  }
  if ('ended' in input) {
    return input.ended === state.asked ? [{ ...state, asked: 0 }, []] : [state, []]
  }
  switch (input.type) {
    case 'edited': {
      return ask({ ...state, edits: [...state.edits, input.op] }, input.text)
    }
    case 'stop': {
      return state.asked === 0 ? [state, []] : [{ ...state, asked: 0 }, [{ cancel: state.asked }]]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {readonly SyntaxNode[]} The tree last answered, of the text before the edits since
 */
function nodes(state) {
  return state.nodes
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {i53} The question the tree last answered was the answer to (0: none yet), which changes with each answer
 */
function answered(state) {
  return state.since
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {string} The text the tree last answered was parsed from
 */
function text(state) {
  return state.text
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {readonly TextOp[]} The edits made since the tree last answered, in order, which lead from its text to the
 *   text now
 */
function since(state) {
  return state.edits
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {boolean} Whether a question is out
 */
function parsing(state) {
  return state.asked !== 0
}

/**
 * @param {SyntaxTreeState} state - The state
 * @returns {string | null} Why the latest question failed, until the next is answered; `null` if it didn't
 */
function failed(state) {
  return state.failed
}

const syntaxTree = { answered, failed, init, nodes, parsing, since, step, text }

export { syntaxTree }
