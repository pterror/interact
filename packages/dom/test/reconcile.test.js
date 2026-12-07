import { describe, expect, test } from 'bun:test'

import { placeChildren } from '../src/reconcile.js'

/**
 * A parent holding an element per name, and a record of the children added and removed while it is changed
 * @param {readonly string[]} names - The names, in order
 * @returns {Readonly<{ parent: HTMLElement, byName: ReadonlyMap<string, HTMLElement>, moves: () => number }>} It
 */
function setUp(names) {
  const parent = document.createElement('div')
  /** @type {Map<string, HTMLElement>} */
  const byName = new Map()
  for (const name of names) {
    const child = document.createElement('div')
    child.id = name
    byName.set(name, child)
    parent.append(child)
  }
  const observer = new MutationObserver(() => {})
  observer.observe(parent, { childList: true })
  return {
    byName,
    moves: () => observer.takeRecords().reduce((sum, record) => sum + record.addedNodes.length, 0),
    parent,
  }
}

/**
 * @param {HTMLElement} parent - A parent
 * @returns {string[]} Its children's ids
 */
function ids(parent) {
  return [...parent.children].map((child) => child.id)
}

describe('placeChildren', () => {
  test('moves only what the longest run in order leaves out', () => {
    const it = setUp(['a', 'b', 'c', 'd', 'e'])
    const order = ['b', 'c', 'd', 'e', 'a']
    placeChildren(
      it.parent,
      order.map((name) => it.byName.get(name) ?? document.createElement('div')),
    )
    expect(ids(it.parent)).toEqual(order)
    expect(it.moves()).toBe(1)
  })

  test('takes out what goes and puts in what is new', () => {
    const it = setUp(['a', 'b', 'c'])
    const fresh = document.createElement('div')
    fresh.id = 'x'
    placeChildren(it.parent, [it.byName.get('c') ?? fresh, fresh, it.byName.get('a') ?? fresh])
    expect(ids(it.parent)).toEqual(['c', 'x', 'a'])
    expect(it.moves()).toBe(2)
  })

  test('changes nothing when the order is the same', () => {
    const it = setUp(['a', 'b', 'c'])
    placeChildren(it.parent, [...it.byName.values()])
    expect(it.moves()).toBe(0)
  })

  test('reverses in n - 1 moves', () => {
    const names = ['a', 'b', 'c', 'd']
    const it = setUp(names)
    placeChildren(
      it.parent,
      names.toReversed().map((name) => it.byName.get(name) ?? document.createElement('div')),
    )
    expect(ids(it.parent)).toEqual(names.toReversed())
    expect(it.moves()).toBe(3)
  })
})
