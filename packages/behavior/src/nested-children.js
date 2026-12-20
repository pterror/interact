/**
 * A tree's items nested in memory: each branch's children read as one page (a Pages implementation over a branch of
 * them), and whether an item is under a branch (a Contains implementation), both answered at once.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * Where a page starts in the source: opaque, compared with `===`, never read into
 * @typedef {string | number} Cursor
 */

/**
 * A tree's items in memory: the top level's, in order, each branch's children, in order, by the branch's text (an item
 * with an entry is a branch, though the entry is empty), and each item's label and whether it is disabled, by its
 * text (an item without a label is named by its text)
 * @typedef {Readonly<{
 *   roots: readonly ItemId[],
 *   children: Readonly<Record<string, readonly ItemId[]>>,
 *   labels: Readonly<Record<string, string>>,
 *   disabled: Readonly<Record<string, boolean>>,
 * }>} NestedItems
 */

/**
 * A branch of a tree's data `C`: the data, and the branch (`null`: the top level)
 * @template C
 * @typedef {Readonly<{ collection: C, branch: ItemId | null }>} BranchOf
 */

/**
 * A node as a branch read gives it: its item, the text it is named and found by, whether it is a branch, and whether
 * it is disabled
 * @typedef {Readonly<{ item: ItemId, label: string, branch: boolean, disabled: boolean }>} TreeNode
 */

/**
 * A page: the cursor it was read at (`null`: the first), its items, and the cursor of the page after it (`null`: it is
 * the last)
 * @template T
 * @typedef {Readonly<{ cursor: Cursor | null, items: readonly T[], next: Cursor | null }>} Page
 */

/**
 * A local Pages implementation over a source `C` of items `T`: at most `count` pages, in order, from the page at `from`
 * (`null`: the first)
 * @template C, T
 * @typedef {(source: C, from: Cursor | null, count: i53) => readonly Page<T>[]} Pages
 */

/**
 * A local Contains implementation over `C`: whether `item` is under `branch`, at any depth
 * @template C
 * @typedef {(collection: C, branch: ItemId, item: ItemId) => boolean} Contains
 */

/**
 * @param {NestedItems} nested - The items
 * @param {ItemId} item - An item
 * @returns {TreeNode} Its node
 */
function nodeOf(nested, item) {
  const text = String(item)
  const { children, disabled, labels } = nested
  return {
    branch: Object.hasOwn(children, text),
    disabled: Object.hasOwn(disabled, text) && (disabled[text] ?? false),
    item,
    label: Object.hasOwn(labels, text) ? (labels[text] ?? text) : text,
  }
}

/**
 * @param {NestedItems} nested - The items
 * @param {ItemId} branch - A branch
 * @returns {readonly ItemId[]} Its children, in order
 */
function childrenOf(nested, branch) {
  const text = String(branch)
  const { children } = nested
  return Object.hasOwn(children, text) ? (children[text] ?? []) : []
}

/**
 * @param {BranchOf<NestedItems>} source - The items, and a branch of them
 * @param {Cursor | null} from - The cursor to read from: only the first page is held
 * @param {i53} count - How many pages, at most
 * @returns {readonly Page<TreeNode>[]} The branch's children as one page, from the first cursor; none from any other,
 *   or for none
 */
function nestedChildren(source, from, count) {
  if (from !== null || count < 1) {
    return []
  }
  const { branch, collection } = source
  const items = branch === null ? collection.roots : childrenOf(collection, branch)
  return [{ cursor: null, items: items.map((item) => nodeOf(collection, item)), next: null }]
}

/**
 * @param {NestedItems} nested - The items
 * @param {ItemId} branch - A branch
 * @param {ItemId} item - An item
 * @returns {boolean} Whether the item is under the branch, at any depth: each item is visited once, so items nested
 *   into a cycle still answer
 */
function nestedContains(nested, branch, item) {
  return reaches(nested, childrenOf(nested, branch), [branch], item)
}

/**
 * @param {NestedItems} nested - The items
 * @param {readonly ItemId[]} waiting - The items to visit, in order
 * @param {readonly ItemId[]} seen - The items visited
 * @param {ItemId} item - The item looked for
 * @returns {boolean} Whether it is among those waiting or under them
 */
function reaches(nested, waiting, seen, item) {
  const first = waiting[0] ?? null
  const rest = waiting.slice(1)
  if (first === null) {
    return false
  }
  if (first === item) {
    return true
  }
  return seen.includes(first)
    ? reaches(nested, rest, seen, item)
    : reaches(nested, [...rest, ...childrenOf(nested, first)], [...seen, first], item)
}

export { nestedChildren, nestedContains }
