/**
 * Puts a parent's children in order with the fewest moves: nodes are opaque handles, compared by identity. What is out
 * goes; of what stays, the longest run already in order is left where it is, and only the rest is moved or inserted.
 */

/**
 * The indices of a longest strictly increasing subsequence
 * @param {readonly number[]} values - The values; `-1` is never part of it
 * @returns {ReadonlySet<number>} The indices into `values`
 */
function longestIncreasing(values) {
  /** @type {number[]} */
  const tails = []
  /** @type {number[]} */
  const previous = []
  for (const [index, value] of values.entries()) {
    previous.push(-1)
    if (value < 0) {
      continue
    }
    let low = 0
    let high = tails.length
    while (low < high) {
      const middle = (low + high) >> 1
      if ((values[tails[middle] ?? 0] ?? 0) < value) {
        low = middle + 1
      } else {
        high = middle
      }
    }
    if (low > 0) {
      previous[index] = tails[low - 1] ?? -1
    }
    tails[low] = index
  }
  /** @type {Set<number>} */
  const kept = new Set()
  for (let at = tails.at(-1) ?? -1; at !== -1; at = previous[at] ?? -1) {
    kept.add(at)
  }
  return kept
}

/**
 * Makes a parent's children exactly `wanted`, in order
 * @param {ParentNode & Node} parent - The parent
 * @param {readonly ChildNode[]} wanted - Its children, each once
 * @returns {void}
 */
function placeChildren(parent, wanted) {
  const keep = new Set(wanted)
  /** @type {Map<Node, number>} */
  const current = new Map()
  for (let child = parent.firstChild; child !== null;) {
    const after = child.nextSibling
    if (keep.has(child)) {
      current.set(child, current.size)
    } else {
      child.remove()
    }
    child = after
  }
  const kept = longestIncreasing(wanted.map((node) => current.get(node) ?? -1))
  /** @type {ChildNode | null} */
  let next = null
  for (let index = wanted.length - 1; index >= 0; index -= 1) {
    const node = wanted[index]
    if (node === undefined) {
      continue
    }
    if (!kept.has(index)) {
      if (next === null) {
        parent.append(node)
      } else {
        next.before(node)
      }
    }
    next = node
  }
}

export { placeChildren }
