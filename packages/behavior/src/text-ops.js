/**
 * Working with changes to a text (apply-text.js, `TextOp`): the change between two texts, the change that undoes one,
 * and where a place in a text is after a change.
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
 * The change from one text to another, as one replacement of what lies between the lines they start and end with in
 * common
 * @param {string} before - The text before
 * @param {string} after - The text after
 * @returns {TextOp} The change
 */
function lineChange(before, after) {
  const was = before.split('\n')
  const now = after.split('\n')
  // Exact: a string's length is below 2^31 on every target, and its lines fewer
  const beforeLength = before.length | 0
  const afterLength = after.length | 0
  const most = (Math.min(was.length, now.length) - 1) | 0
  /** @type {i32} */
  let lead = 0
  /** @type {i32} */
  let head = 0
  while (lead < most && (was[lead] ?? '') === (now[lead] ?? null)) {
    head = (head + (was[lead] ?? '').length + 1) | 0
    lead = (lead + 1) | 0
  }
  /** @type {i32} */
  let trail = 0
  /** @type {i32} */
  let tail = 0
  while (
    trail < ((most - lead) | 0) &&
    (was[(was.length - 1 - trail) | 0] ?? '') === (now[(now.length - 1 - trail) | 0] ?? null)
  ) {
    tail = (tail + (was[(was.length - 1 - trail) | 0] ?? '').length + 1) | 0
    trail = (trail + 1) | 0
  }
  return [{ from: head, insert: after.slice(head, (afterLength - tail) | 0), to: (beforeLength - tail) | 0 }]
}

/**
 * The change from one text to another, as one replacement. Where the caret after it is known, the change is taken to
 * end there, as an edit at the caret does: text typed at it, or deleted back to it, is the change exactly; otherwise,
 * and for a change from elsewhere, the change is what lies between the lines the texts start and end with in common.
 * Each place it cuts at is between code points, so it holds on every target
 * @param {string} before - The text before
 * @param {string} after - The text after
 * @param {i32} near - The caret after the change, between code points (`-1`: not known)
 * @returns {TextOp} The change: none where the texts are equal
 */
function diffText(before, after, near) {
  if (before === after) {
    return []
  }
  if (near < 0 || near > after.length) {
    return lineChange(before, after)
  }
  const kept = after.slice(near)
  if (!before.endsWith(kept)) {
    return lineChange(before, after)
  }
  // Exact: a string's length is below 2^31 on every target
  const head = before.slice(0, (before.length - kept.length) | 0)
  const typed = after.slice(0, near)
  const headLength = head.length | 0
  if (typed.startsWith(head)) {
    return [{ from: headLength, insert: typed.slice(headLength), to: headLength }]
  }
  if (head.startsWith(typed)) {
    return [{ from: near, insert: '', to: headLength }]
  }
  return lineChange(head, typed)
}

/**
 * The change that undoes a change: each replacement's text put back over what it inserted, at its place in the text
 * after the change
 * @param {string} before - The text the change was made to
 * @param {TextOp} op - The change
 * @returns {TextOp} The change that undoes it, made to the text after
 */
function invertText(before, op) {
  return op.reduce(
    (/** @type {Readonly<{ undone: readonly Replacement[], shift: i32 }>} */ done, one) => {
      /** @type {i32} */
      const at = (one.from + done.shift) | 0
      const inserted = one.insert.length | 0
      /** @type {Replacement} */
      const undoing = { from: at, insert: before.slice(one.from, one.to), to: (at + inserted) | 0 }
      return { shift: (done.shift + inserted - (one.to - one.from)) | 0, undone: [...done.undone, undoing] }
    },
    { shift: 0, undone: [] },
  ).undone
}

/**
 * Where a place in a text is after a change. A place a replacement covers goes to its start (`side` < 0) or its end
 * (`side` > 0), as does one where text is inserted
 * @param {i32} at - The place, in the text before
 * @param {TextOp} op - The change
 * @param {i32} side - Which side of what is put there it keeps to
 * @returns {i32} The place in the text after
 */
function mapPlace(at, op, side) {
  /** @type {i32} */
  let shift = 0
  /** @type {i32} */
  let next = 0
  while (next < op.length) {
    const one = op[next]
    if (one === undefined || at < one.from) {
      return (at + shift) | 0
    }
    const inserted = one.insert.length | 0
    if (at <= one.to) {
      return side < 0 ? (one.from + shift) | 0 : (one.from + shift + inserted) | 0
    }
    shift = (shift + inserted - (one.to - one.from)) | 0
    next = (next + 1) | 0
  }
  return (at + shift) | 0
}

export { diffText, invertText, mapPlace }
