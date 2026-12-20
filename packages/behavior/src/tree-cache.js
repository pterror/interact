/**
 * The latest answers about a tree, read a branch at a time (list's treeCache, as a pure module): each branch's
 * children as last read, and each node read, with its parent, so a node's children, the node an item is and its
 * ancestors are looked up. Nodes are held while a branch read holds them: a branch read again without a child forgets
 * that child and everything under it, unless a read elsewhere has moved it since.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A node as a branch read gives it: its item, the text it is named and found by, whether it is a branch (it has
 * children to read, maybe none), and whether it is disabled
 * @typedef {Readonly<{ item: ItemId, label: string, branch: boolean, disabled: boolean }>} TreeNode
 */

/**
 * `children`: a branch's children are now `nodes`, in order (`node` `null`: the top level)
 * @typedef {Readonly<{ type: 'children', node: ItemId | null, nodes: readonly TreeNode[] }>} TreeCacheInput
 */

/**
 * A node held, and the branch it was read under (`null`: the top level)
 * @typedef {Readonly<{ node: TreeNode, parent: ItemId | null }>} Held
 */

/**
 * A branch's children as last read
 * @typedef {Readonly<{ branch: ItemId, items: readonly ItemId[] }>} Read
 */

/**
 * A local Contains implementation over `C`: whether `item` is under `branch`, at any depth
 * @template C
 * @typedef {(collection: C, branch: ItemId, item: ItemId) => boolean} Contains
 */

/**
 * `roots` are the top level's items; `branches` each branch's children read, and `nodes` each node held, both by an
 * item's text (`3` and `'3'` share it, so each text holds a list, told apart by `===`); `size` is how many nodes are
 * held
 * @typedef {Readonly<{
 *   roots: readonly ItemId[],
 *   branches: Readonly<Record<string, readonly Read[]>>,
 *   nodes: Readonly<Record<string, readonly Held[]>>,
 *   size: i53,
 * }>} TreeCacheState
 */

/** @typedef {readonly [TreeCacheState, readonly never[]]} TreeCacheResult */

/**
 * @param {Readonly<Record<string, never>>} _params - Nothing
 * @returns {TreeCacheResult} The first state: nothing read
 */
function init(_params) {
  return [{ branches: {}, nodes: {}, roots: [], size: 0 }, []]
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId} item - An item
 * @returns {Held | null} Its node as held, and its parent
 */
function heldOf(state, item) {
  const text = String(item)
  const { nodes } = state
  const all = Object.hasOwn(nodes, text) ? (nodes[text] ?? []) : []
  return all.find((one) => one.node.item === item) ?? null
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @returns {readonly ItemId[]} Its children as last read; none if it hasn't been read
 */
function childrenOf(state, branch) {
  if (branch === null) {
    return state.roots
  }
  const text = String(branch)
  const { branches } = state
  const all = Object.hasOwn(branches, text) ? (branches[text] ?? []) : []
  const found = all.find((one) => one.branch === branch) ?? null
  return found === null ? [] : found.items
}

/**
 * @param {TreeCacheState} state - The state
 * @param {Held} held - A node and its parent
 * @returns {TreeCacheState} The state with the node held under that parent
 */
function withHeld(state, held) {
  const text = String(held.node.item)
  const { nodes } = state
  const all = Object.hasOwn(nodes, text) ? (nodes[text] ?? []) : []
  const others = all.filter((one) => one.node.item !== held.node.item)
  return {
    ...state,
    nodes: { ...nodes, [text]: [...others, held] },
    size: others.length === all.length ? state.size + 1 : state.size,
  }
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId} branch - A branch
 * @param {readonly ItemId[]} items - Its children read
 * @returns {TreeCacheState} The state with the branch's children
 */
function withRead(state, branch, items) {
  const text = String(branch)
  const { branches } = state
  const all = Object.hasOwn(branches, text) ? (branches[text] ?? []) : []
  const others = all.filter((one) => one.branch !== branch)
  return { ...state, branches: { ...branches, [text]: items.length === 0 ? others : [...others, { branch, items }] } }
}

/**
 * Forgets a node read under `parent`, and every node under it, unless it is held under another parent since
 * @param {TreeCacheState} state - The state
 * @param {ItemId} item - The node
 * @param {ItemId | null} from - The branch it was a child of
 * @returns {TreeCacheState} The state after
 */
function forget(state, item, from) {
  const held = heldOf(state, item)
  if (held === null || held.parent !== from) {
    return state
  }
  const under = childrenOf(state, item)
  const text = String(item)
  const { nodes } = state
  const all = Object.hasOwn(nodes, text) ? (nodes[text] ?? []) : []
  /** @type {TreeCacheState} */
  const gone = {
    ...withRead(state, item, []),
    nodes: { ...nodes, [text]: all.filter((one) => one.node.item !== item) },
    size: state.size - 1,
  }
  return under.reduce((before, child) => forget(before, child, item), gone)
}

/**
 * @param {TreeCacheState} state - The state
 * @param {TreeCacheInput} input - A branch read
 * @returns {TreeCacheResult} The state after
 */
function step(state, input) {
  const branch = input.node
  const { nodes } = input
  const items = nodes.map((one) => one.item)
  const before = childrenOf(state, branch)
  const held = nodes.reduce((was, one) => withHeld(was, { node: one, parent: branch }), state)
  const kept = before.filter((item) => !items.includes(item)).reduce((was, item) => forget(was, item, branch), held)
  return [branch === null ? { ...kept, roots: items } : withRead(kept, branch, items), []]
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId} item - An item
 * @returns {TreeNode | null} Its node, if it is held
 */
function node(state, item) {
  const held = heldOf(state, item)
  return held === null ? null : held.node
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId} item - An item
 * @returns {ItemId | null} The branch it was read under; `null` at the top level, or for an item not held
 */
function parent(state, item) {
  const held = heldOf(state, item)
  return held === null ? null : held.parent
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @returns {readonly ItemId[]} Its children as last read
 */
function children(state, branch) {
  return childrenOf(state, branch)
}

/**
 * @param {TreeCacheState} state - The state
 * @param {ItemId} branch - A branch
 * @param {ItemId} item - An item
 * @returns {boolean} Whether the item is under the branch, at any depth, as held: its ancestors are looked up, at most
 *   as many as there are nodes, so a tree whose answers disagree into a cycle still answers
 */
function cacheContains(state, branch, item) {
  /** @type {ItemId | null} */
  let at = parent(state, item)
  /** @type {i53} */
  let left = state.size
  while (at !== null && left > 0) {
    if (at === branch) {
      return true
    }
    at = parent(state, at)
    left -= 1
  }
  return false
}

const treeCache = { children, contains: cacheContains, init, node, parent, step }

export { cacheContains, treeCache }
