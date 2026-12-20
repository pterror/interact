/**
 * Undo and redo for a text, as editors keep them: each edit is kept with the change that undoes it and the selection
 * before and after it. Edits of one kind that carry on from the last (typing on at the caret, deleting on back from
 * it, one composition) make one step, until a line break, a step of another kind, a move of the caret elsewhere (`break`) or an
 * undo. Undoing puts the text and the selection back as they were before a step; redoing makes it again; an edit after
 * an undo drops what could be redone. At most `depth` steps are kept, the oldest dropped first.
 */

/** @typedef {number} i32 */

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
 * A field's selection (view.js): from `start` to `end` (UTF-16 offsets), and which end moves
 * @typedef {Readonly<{ start: i32, end: i32, direction: 'forward' | 'backward' | 'none' }>} TextSelection
 */

/**
 * What kind of edit it is, for which edits make one step: text inserted at the caret, deleted back from it, composed,
 * or anything else (which is always a step of its own)
 * @typedef {'insert' | 'delete' | 'compose' | 'other'} EditKind
 */

/**
 * `edit`: an edit made (`op`, to the text before it), the change that undoes it (to the text after), and the selection
 * before and after it. `break`: the next edit starts a new step. `undo`, `redo`
 * @typedef {Readonly<{
 *   type: 'edit',
 *   op: TextOp,
 *   undo: TextOp,
 *   before: TextSelection,
 *   after: TextSelection,
 *   kind: EditKind,
 * }>
 *   | Readonly<{ type: 'break' | 'undo' | 'redo' }>} TextHistoryInput
 */

/**
 * Changes to make to the text, in order, and the selection after them
 * @typedef {Readonly<{ type: 'restore', ops: readonly TextOp[], selection: TextSelection }>} TextHistoryEffect
 */

/**
 * A step: its edits in the order made, the changes undoing them in the order to make them, the selection before and
 * after it, and its kind
 * @typedef {Readonly<{
 *   ops: readonly TextOp[],
 *   undos: readonly TextOp[],
 *   before: TextSelection,
 *   after: TextSelection,
 *   kind: EditKind,
 * }>} Step
 */

/**
 * The steps that can be undone (the last made last) and redone (the next to redo last), whether the last step takes
 * more edits, and how many steps are kept
 * @typedef {Readonly<{ done: readonly Step[], undone: readonly Step[], open: boolean, depth: i32 }>} TextHistoryState
 */

/** @typedef {readonly [TextHistoryState, readonly TextHistoryEffect[]]} TextHistoryResult */

/**
 * @param {Readonly<{ depth: i32 }>} params - How many steps are kept
 * @returns {TextHistoryResult} Nothing to undo or redo
 */
function init(params) {
  return [{ depth: params.depth, done: [], open: false, undone: [] }, []]
}

/**
 * Whether an edit carries on from a step: of the same kind, and from where the step left the caret
 * @param {Step} last - The step
 * @param {Readonly<{ op: TextOp, before: TextSelection, kind: EditKind }>} edit - The edit
 * @returns {boolean} Whether it does
 */
function carriesOn(last, edit) {
  const [one] = edit.op
  if (one === undefined || edit.op.length !== 1 || last.kind !== edit.kind) {
    return false
  }
  switch (edit.kind) {
    case 'insert': {
      const before = last.ops.at(-1)?.at(-1)?.insert ?? ''
      return one.from === one.to && one.from === last.after.end && one.insert !== '\n' && before !== '\n'
    }
    case 'delete': {
      return one.insert === '' && (one.to === last.after.start || one.from === last.after.start)
    }
    case 'compose': {
      return true
    }
    case 'other': {
      return false
    }
    default: {
      return false
    }
  }
}

/**
 * @param {TextHistoryState} state - The state
 * @param {TextHistoryInput} input - An edit, a break, an undo or a redo
 * @returns {TextHistoryResult} The state after, and the changes an undo or a redo makes
 */
function step(state, input) {
  switch (input.type) {
    case 'edit': {
      const last = state.done.at(-1)
      if (state.open && last !== undefined && carriesOn(last, input)) {
        const merged = { ...last, after: input.after, ops: [...last.ops, input.op], undos: [input.undo, ...last.undos] }
        return [{ ...state, done: [...state.done.slice(0, -1), merged], undone: [] }, []]
      }
      /** @type {Step} */
      const made = { after: input.after, before: input.before, kind: input.kind, ops: [input.op], undos: [input.undo] }
      const done = [...state.done, made]
      return [{ ...state, done: done.slice(Math.max(0, done.length - state.depth)), open: true, undone: [] }, []]
    }
    case 'break': {
      return [{ ...state, open: false }, []]
    }
    case 'undo': {
      const last = state.done.at(-1)
      if (last === undefined) {
        return [state, []]
      }
      return [
        { ...state, done: state.done.slice(0, -1), open: false, undone: [...state.undone, last] },
        [{ ops: last.undos, selection: last.before, type: 'restore' }],
      ]
    }
    case 'redo': {
      const next = state.undone.at(-1)
      if (next === undefined) {
        return [state, []]
      }
      return [
        { ...state, done: [...state.done, next], open: false, undone: state.undone.slice(0, -1) },
        [{ ops: next.ops, selection: next.after, type: 'restore' }],
      ]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {TextHistoryState} state - The state
 * @returns {boolean} Whether there is a step to undo
 */
function canUndo(state) {
  return state.done.length > 0
}

/**
 * @param {TextHistoryState} state - The state
 * @returns {boolean} Whether there is a step to redo
 */
function canRedo(state) {
  return state.undone.length > 0
}

const textHistory = { canRedo, canUndo, init, step }

export { textHistory }
