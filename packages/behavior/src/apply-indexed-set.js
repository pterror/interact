/**
 * The `apply` of a set of items held as an array in the order items joined it, as `applySet` makes each change, with
 * the items looked up in an index of their ranks rather than looked for: a change costs a step for each item in the
 * set and in the change, rather than for each pair of them. A change of a few items is looked for instead, which
 * makes nothing, and a change that changes nothing gives the set it is given.
 */

/** @typedef {number} i53 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A change to a set of items: `add` puts in the items not yet in it (after the rest), `remove` takes the items out,
 * `replace` makes it exactly the items
 * @typedef {Readonly<{ type: 'add' | 'remove' | 'replace', items: readonly ItemId[] }>} SetOp
 */

/** Up to this many items, a change's items are looked for in the set rather than indexed */
const FEW = 8

/**
 * @param {readonly ItemId[]} items - Items
 * @returns {Readonly<Record<string, i53>>} Each item's first rank, by its text (`3` and `'3'` share it)
 */
function ranksOf(items) {
  const last = items.length - 1
  return Object.fromEntries(items.map((item, at) => [items[last - at] ?? item, last - at]))
}

/**
 * @param {Readonly<Record<string, i53>>} ranks - Items' first ranks, by text
 * @param {ItemId} item - An item
 * @returns {i53} The rank of the first item with its text, or -1
 */
function firstOf(ranks, item) {
  return Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
}

/**
 * @param {readonly ItemId[]} items - Items
 * @param {Readonly<Record<string, i53>>} ranks - Their first ranks, by text
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it is one of them, as `includes` tells
 */
function has(items, ranks, item) {
  const first = firstOf(ranks, item)
  return first !== -1 && ((items[first] ?? null) === item || items.includes(item))
}

/**
 * @param {readonly ItemId[]} items - Items
 * @param {Readonly<Record<string, i53>>} ranks - Their first ranks, by text
 * @param {ItemId} item - One of them
 * @param {i53} at - Its rank
 * @returns {boolean} Whether it is first where it is, as `indexOf` finds it
 */
function firstHere(items, ranks, item, at) {
  const first = firstOf(ranks, item)
  return (items[first] ?? null) === item ? first === at : items.indexOf(item) === at
}

/**
 * @param {readonly ItemId[]} value - The set, in the order items joined it
 * @param {SetOp} op - A change
 * @returns {readonly ItemId[]} The set after it
 */
function applyIndexedSet(value, op) {
  switch (op.type) {
    case 'add': {
      if (op.items.length <= FEW && op.items.every((item) => value.includes(item))) {
        return value
      }
      const ranks = ranksOf(value)
      const given = ranksOf(op.items)
      return [
        ...value,
        ...op.items.filter(
          (item, /** @type {i53} */ at) => !has(value, ranks, item) && firstHere(op.items, given, item, at),
        ),
      ]
    }
    case 'remove': {
      if (op.items.length <= FEW && !value.some((item) => op.items.includes(item))) {
        return value
      }
      const given = ranksOf(op.items)
      return value.filter((item) => !has(op.items, given, item))
    }
    case 'replace': {
      const given = ranksOf(op.items)
      return op.items.filter((item, /** @type {i53} */ at) => firstHere(op.items, given, item, at))
    }
    default: {
      return value
    }
  }
}

export { applyIndexedSet }
