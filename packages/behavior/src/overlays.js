/**
 * Overlays over a text (docs/design.md, Overlays): each overlay marks ranges of the text with classes (search matches,
 * lore marks, highlighted code), found from the text and its syntax tree as they were when it was asked, since some
 * are found from the tree. Each is asked an `overlay` question whenever the tree is answered anew, and again when it
 * says it changed (`changed`, its `watch`). An answer's ranges are in the text it was asked with; the edits made since
 * are kept beside them, which a widget moves them through (text-ops.js, `mapPlace`). Only the answer to an overlay's
 * latest question is taken, and its last answer stands until the next comes. Overlays never change the tree or the
 * text.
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
 * A node of a syntax tree (syntax-tree.js)
 * @typedef {Readonly<{ name: string, from: i32, to: i32, parent: i32 }>} SyntaxNode
 */

/**
 * A range an overlay marks: from `from` to `to` (UTF-16 offsets), drawn with `classes`
 * @typedef {Readonly<{ from: i32, to: i32, classes: readonly string[] }>} OverlayRange
 */

/**
 * The question to overlay number `overlay`: the ranges it marks from `from` to `to` in `text`, whose syntax tree is
 * `nodes`
 * @typedef {Readonly<{
 *   question: 'overlay',
 *   id: i53,
 *   overlay: i32,
 *   text: string,
 *   nodes: readonly SyntaxNode[],
 *   from: i32,
 *   to: i32,
 * }>} OverlayQuestion
 */

/**
 * An overlay: its last answer (`ranges`), the edits made since to the text it was asked with (`since`), its question
 * out (0: none), and the edits made since the text that question was asked with (`pending`)
 * @typedef {Readonly<{
 *   ranges: readonly OverlayRange[],
 *   since: readonly TextOp[],
 *   asked: i53,
 *   pending: readonly TextOp[],
 * }>} OverlayAnswer
 */

/**
 * `parsed`: the tree was answered: `nodes` is the tree of `text`, and `edits` lead from it to the text now. `edited`:
 * the text changed by `op`. `changed`: overlay number `overlay` changed, and is asked again. `count`: the
 * overlays were given anew, `count` of them, each asked again (those that were there keep their last answers until
 * then). `stop`: every question out is given up. An answer is an overlay's ranges; a later part replaces an earlier
 * one
 * @typedef {Readonly<{ type: 'parsed', text: string, nodes: readonly SyntaxNode[], edits: readonly TextOp[] }>
 *   | Readonly<{ type: 'edited', op: TextOp }>
 *   | Readonly<{ type: 'changed', overlay: i32 }>
 *   | Readonly<{ type: 'count', count: i32 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ answer: i53, value: readonly OverlayRange[], more: boolean }>
 *   | Readonly<{ failed: i53, error: string }>
 *   | Readonly<{ ended: i53 }>} OverlaysInput
 */

/** @typedef {OverlayQuestion | Readonly<{ cancel: i53 }>} OverlaysEffect */

/**
 * Each overlay's answer; the text and tree they are asked with (`parsed`: whether there is a tree yet) and the edits
 * made since; and the last id
 * @typedef {Readonly<{
 *   overlays: readonly OverlayAnswer[],
 *   parsed: boolean,
 *   text: string,
 *   nodes: readonly SyntaxNode[],
 *   edits: readonly TextOp[],
 *   last: i53,
 * }>} OverlaysState
 */

/** @typedef {readonly [OverlaysState, readonly OverlaysEffect[]]} OverlaysResult */

/**
 * An overlay not answered yet
 * @type {OverlayAnswer}
 */
const UNANSWERED = { asked: 0, pending: [], ranges: [], since: [] }

/**
 * Asks an overlay again, giving up its question out
 * @param {OverlaysState} state - The state
 * @param {i32} at - The overlay, by number
 * @param {readonly OverlaysEffect[]} out - Effects so far
 * @returns {OverlaysResult} The state after, and the effects with its question
 */
function askOne(state, at, out) {
  const overlay = state.overlays[at] ?? null
  if (!state.parsed || overlay === null) {
    return [state, out]
  }
  const id = state.last + 1
  /** @type {readonly OverlaysEffect[]} */
  const cancel = overlay.asked === 0 ? [] : [{ cancel: overlay.asked }]
  // Exact: a string's length is below 2^31 on every target
  /** @type {i32} */
  const length = state.text.length | 0
  /** @type {OverlaysEffect} */
  const question = {
    from: 0,
    id,
    nodes: state.nodes,
    overlay: at,
    question: 'overlay',
    text: state.text,
    to: length,
  }
  const overlays = state.overlays.map((one, /** @type {i32} */ place) =>
    place === at ? { ...one, asked: id, pending: state.edits } : one,
  )
  return [{ ...state, last: id, overlays }, [...out, ...cancel, question]]
}

/**
 * Asks every overlay again
 * @param {OverlaysState} state - The state
 * @returns {OverlaysResult} The state after, and the questions
 */
function askAll(state) {
  /** @type {OverlaysResult} */
  const initial = [state, []]
  return state.overlays.reduce((asked, _overlay, /** @type {i32} */ at) => askOne(asked[0], at, asked[1]), initial)
}

/**
 * @param {i32} count - How many overlays
 * @returns {readonly OverlayAnswer[]} That many, none answered
 */
function unanswered(count) {
  return count <= 0 ? [] : [UNANSWERED, ...unanswered((count - 1) | 0)]
}

/**
 * @param {Readonly<{ count: i32 }>} params - How many overlays there are
 * @returns {OverlaysResult} None answered, nothing asked until there is a tree
 */
function init(params) {
  return [{ edits: [], last: 0, nodes: [], overlays: unanswered(params.count), parsed: false, text: '' }, []]
}

/**
 * An answer, its last part or not
 * @param {OverlaysState} state - The state
 * @param {i53} id - The question it answers
 * @param {readonly OverlayRange[]} ranges - Its ranges
 * @param {boolean} more - Whether more parts follow
 * @returns {OverlaysResult} The state after
 */
function answered(state, id, ranges, more) {
  const overlays = state.overlays.map((overlay) =>
    overlay.asked === id ? { ...overlay, asked: more ? id : 0, ranges, since: overlay.pending } : overlay,
  )
  return [{ ...state, overlays }, []]
}

/**
 * A question that won't be answered: its overlay keeps its last answer
 * @param {OverlaysState} state - The state
 * @param {i53} id - The question
 * @returns {OverlaysResult} The state after
 */
function unasked(state, id) {
  const overlays = state.overlays.map((overlay) => (overlay.asked === id ? { ...overlay, asked: 0 } : overlay))
  return [{ ...state, overlays }, []]
}

/**
 * @param {OverlayAnswer} overlay - An overlay
 * @param {TextOp} op - An edit
 * @returns {OverlayAnswer} It, with the edit made since its answer and its question
 */
function editedOverlay(overlay, op) {
  return { ...overlay, pending: [...overlay.pending, op], since: [...overlay.since, op] }
}

/**
 * @param {OverlaysState} state - The state
 * @param {OverlaysInput} input - The tree answered, an edit, an overlay changed, how many there are, a stop, or a reply
 * @returns {OverlaysResult} The state after, and the questions asked and given up
 */
function step(state, input) {
  if ('answer' in input) {
    return answered(state, input.answer, input.value, input.more)
  }
  if ('failed' in input) {
    return unasked(state, input.failed)
  }
  if ('ended' in input) {
    return unasked(state, input.ended)
  }
  switch (input.type) {
    case 'parsed': {
      return askAll({ ...state, edits: input.edits, nodes: input.nodes, parsed: true, text: input.text })
    }
    case 'edited': {
      const { op } = input
      const overlays = state.overlays.map((overlay) => editedOverlay(overlay, op))
      return [{ ...state, edits: [...state.edits, op], overlays }, []]
    }
    case 'changed': {
      return askOne(state, input.overlay, [])
    }
    case 'count': {
      const kept = state.overlays.slice(0, input.count)
      /** @type {readonly OverlaysEffect[]} */
      const cancels = state.overlays
        .slice(input.count)
        .flatMap((overlay) => (overlay.asked === 0 ? [] : [{ cancel: overlay.asked }]))
      // Exact: both counts are below 2^31
      const added = unanswered((input.count - kept.length) | 0)
      const [asked, questions] = askAll({ ...state, overlays: [...kept, ...added] })
      return [asked, [...cancels, ...questions]]
    }
    case 'stop': {
      /** @type {readonly OverlaysEffect[]} */
      const cancels = state.overlays.flatMap((overlay) => (overlay.asked === 0 ? [] : [{ cancel: overlay.asked }]))
      const overlays = state.overlays.map((overlay) => ({ ...overlay, asked: 0 }))
      return [{ ...state, overlays }, cancels]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {OverlaysState} state - The state
 * @returns {readonly OverlayAnswer[]} Each overlay's last answer, in the text it was asked with, and the edits made
 *   since, which lead from that text to the text now
 */
function answers(state) {
  return state.overlays
}

/**
 * @param {OverlaysState} state - The state
 * @returns {boolean} Whether a question is out
 */
function asking(state) {
  return state.overlays.some((overlay) => overlay.asked !== 0)
}

const overlays = { answers, asking, init, step }

export { overlays }
