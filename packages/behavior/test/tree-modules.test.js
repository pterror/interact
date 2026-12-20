import { describe, expect, test } from 'bun:test'

import { arrayPages } from '../src/array-pages.js'
import { collapse } from '../src/collapse.js'
import { cursorPages } from '../src/cursor-pages.js'
import { nestedChildren, nestedContains } from '../src/nested-children.js'
import { treeCache } from '../src/tree-cache.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { CursorPagesEffect, CursorPagesInput, CursorPagesState } from '../src/cursor-pages.js' */
/** @import { NestedItems } from '../src/nested-children.js' */
/** @import { TreeNode } from '../src/tree-cache.js' */

/**
 * @param {string | number} item - An item
 * @param {boolean} branch - Whether it is a branch
 * @returns {TreeNode} Its node, labelled by its text
 */
function node(item, branch = false) {
  return { branch, disabled: false, item, label: String(item) }
}

/**
 * @param {CursorPagesState<string>} state - The state
 * @param {CursorPagesInput<string>} input - An input
 * @returns {[CursorPagesState<string>, readonly CursorPagesEffect[]]} The state after it, and its effects
 */
function stepPages(state, input) {
  const [next, effects] = cursorPages.step(state, input)
  return [next, effects]
}

describe('cursor pages', () => {
  test('reads a page at a time from the cursor the last page held names, until a page names none', () => {
    let [state] = cursorPages.init({ last: 0 })
    let effects
    ;[state, effects] = stepPages(state, { type: 'more' })
    expect(effects).toEqual([{ count: 1, from: null, id: 1, question: 'pages' }])
    expect(cursorPages.reading(state)).toBe(true)
    ;[state] = stepPages(state, { answer: 1, more: false, value: [{ cursor: null, items: ['a', 'b'], next: 'c' }] })
    expect([cursorPages.items(state), cursorPages.ended(state), cursorPages.wasRead(state)]).toEqual([
      ['a', 'b'],
      false,
      true,
    ])
    ;[state, effects] = stepPages(state, { type: 'more' })
    expect(effects).toEqual([{ count: 1, from: 'c', id: 2, question: 'pages' }])
    ;[state] = stepPages(state, { answer: 2, more: false, value: [{ cursor: 'c', items: ['c'], next: null }] })
    expect([cursorPages.items(state), cursorPages.ended(state)]).toEqual([['a', 'b', 'c'], true])
    ;[, effects] = stepPages(state, { type: 'more' })
    expect(effects).toEqual([])
  })

  test('an answer coming in parts shows as it comes; a read with no item is the end', () => {
    let [state] = cursorPages.init({ last: 0 })
    ;[state] = stepPages(state, { type: 'more' })
    ;[state] = stepPages(state, { answer: 1, more: true, value: [{ cursor: null, items: ['a'], next: 'b' }] })
    expect([cursorPages.items(state), cursorPages.reading(state)]).toEqual([['a'], true])
    ;[state] = stepPages(state, { answer: 1, more: false, value: [{ cursor: 'b', items: ['b'], next: 'c' }] })
    expect([cursorPages.items(state), cursorPages.reading(state), cursorPages.ended(state)]).toEqual([
      ['a', 'b'],
      false,
      false,
    ])
    ;[state] = stepPages(state, { type: 'more' })
    ;[state] = stepPages(state, { answer: 2, more: false, value: [{ cursor: 'c', items: [], next: 'd' }] })
    expect([cursorPages.items(state), cursorPages.ended(state)]).toEqual([['a', 'b'], true])
  })

  test('a failure is kept until a retry asks the same again; a late answer to a question given up changes nothing', () => {
    let [state] = cursorPages.init({ last: 0 })
    let effects
    ;[state] = stepPages(state, { type: 'more' })
    ;[state] = stepPages(state, { error: 'offline', failed: 1 })
    expect(cursorPages.failed(state)).toBe('offline')
    ;[state, effects] = stepPages(state, { type: 'more' })
    expect(effects).toEqual([])
    ;[state, effects] = stepPages(state, { type: 'retry' })
    expect(effects).toEqual([{ count: 1, from: null, id: 2, question: 'pages' }])
    expect(cursorPages.failed(state)).toBe(null)
    ;[state] = stepPages(state, { answer: 1, more: false, value: [{ cursor: null, items: ['x'], next: null }] })
    expect(cursorPages.items(state)).toEqual([])
  })

  test('a change reads the pages held again from the first, and what is read takes their place', () => {
    let [state] = cursorPages.init({ last: 0 })
    ;[state] = stepPages(state, { type: 'more' })
    ;[state] = stepPages(state, { answer: 1, more: false, value: [{ cursor: null, items: ['a', 'b'], next: 'c' }] })
    const [changed, effects] = stepPages(state, { type: 'changed' })
    state = changed
    expect(effects).toEqual([{ count: 1, from: null, id: 2, question: 'pages' }])
    expect(cursorPages.items(state)).toEqual(['a', 'b'])
    ;[state] = stepPages(state, { answer: 2, more: false, value: [{ cursor: null, items: ['a', 'z'], next: null }] })
    expect([cursorPages.items(state), cursorPages.ended(state)]).toEqual([['a', 'z'], true])
  })

  test('stop gives up the question out', () => {
    const [first] = cursorPages.init({ last: 4 })
    const [asking] = stepPages(first, { type: 'more' })
    const [state, effects] = stepPages(asking, { type: 'stop' })
    expect([effects, cursorPages.reading(state)]).toEqual([[{ cancel: 5 }], false])
  })

  test('steps are pure', () => {
    checkPure(
      cursorPages,
      () => cursorPages.init({ last: 0 }),
      (draw, state) => {
        const id = 1 + below(draw, state.last + 1)
        const from = pick(draw, [null, 'b', 'c'])
        return pick(draw, [
          { type: 'more' },
          { type: 'changed' },
          { type: 'retry' },
          { type: 'stop' },
          {
            answer: id,
            more: below(draw, 3) === 0,
            value: [{ cursor: from, items: ['a', 'b'].slice(below(draw, 3)), next: pick(draw, [null, 'b', 'c']) }],
          },
          { error: 'offline', failed: id },
          { ended: id },
        ])
      },
      (state) => ({
        ended: cursorPages.ended(state),
        failed: cursorPages.failed(state),
        items: cursorPages.items(state),
        reading: cursorPages.reading(state),
        wasRead: cursorPages.wasRead(state),
      }),
      { inputs: 30, runs: 100 },
    )
  })
})

describe('the tree cache', () => {
  test('holds each node read with its parent, and knows what is under what', () => {
    let [state] = treeCache.init({})
    ;[state] = treeCache.step(state, { node: null, nodes: [node('a', true), node('b')], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'a', nodes: [node('c', true)], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'c', nodes: [node(3), node('3')], type: 'children' })
    expect(treeCache.node(state, 3)).toEqual(node(3))
    expect([treeCache.parent(state, 3), treeCache.parent(state, 'c'), treeCache.parent(state, 'a')]).toEqual([
      'c',
      'a',
      null,
    ])
    expect(treeCache.children(state, 'c')).toEqual([3, '3'])
    expect([treeCache.contains(state, 'a', '3'), treeCache.contains(state, 'b', 3)]).toEqual([true, false])
    expect(treeCache.contains(state, 'a', 'a')).toBe(false)
  })

  test('forgets a child no longer read, with what is under it, but not one read again under another branch', () => {
    let [state] = treeCache.init({})
    ;[state] = treeCache.step(state, { node: null, nodes: [node('a', true), node('b', true)], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'a', nodes: [node('c', true), node('d')], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'c', nodes: [node('e')], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'b', nodes: [node('d')], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'a', nodes: [], type: 'children' })
    expect([treeCache.node(state, 'c'), treeCache.node(state, 'e')]).toEqual([null, null])
    expect(treeCache.parent(state, 'd')).toBe('b')
  })

  test('a host’s data that puts a branch under itself still answers', () => {
    let [state] = treeCache.init({})
    ;[state] = treeCache.step(state, { node: null, nodes: [node('a', true)], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'a', nodes: [node('b', true)], type: 'children' })
    ;[state] = treeCache.step(state, { node: 'b', nodes: [node('a', true)], type: 'children' })
    expect(typeof treeCache.contains(state, 'a', 'z')).toBe('boolean')
  })

  test('steps are pure', () => {
    const items = ['a', 'b', 'c', 3, '3', 'toString']
    checkPure(
      treeCache,
      () => treeCache.init({}),
      (draw) => ({
        node: pick(draw, [null, ...items]),
        nodes: items.filter(() => below(draw, 3) === 0).map((item) => node(item, below(draw, 2) === 0)),
        type: /** @type {const} */ ('children'),
      }),
      (state) =>
        items.map((item) => ({
          children: treeCache.children(state, item),
          inA: treeCache.contains(state, 'a', item),
          node: treeCache.node(state, item),
          parent: treeCache.parent(state, item),
        })),
      { inputs: 30, runs: 100 },
    )
  })
})

describe('collapse', () => {
  test('opens at once; closes at once with no node active, or the branch active', () => {
    let [state] = collapse.init({ last: 0 })
    let effects
    ;[state, effects] = collapse.step(state, { branch: 'a', type: 'open' })
    expect(effects).toEqual([{ branch: 'a', type: 'opened' }])
    ;[state, effects] = collapse.step(state, { active: 'a', branch: 'a', type: 'close' })
    expect(effects).toEqual([{ branch: 'a', type: 'closed' }])
    ;[, effects] = collapse.step(state, { active: null, branch: 'a', type: 'close' })
    expect(effects).toEqual([{ branch: 'a', type: 'closed' }])
  })

  test('asks whether the active node is under a branch closing, and makes the branch active if it is', () => {
    let [state] = collapse.init({ last: 0 })
    let effects
    ;[state, effects] = collapse.step(state, { active: 'c', branch: 'a', type: 'close' })
    expect(effects).toEqual([{ branch: 'a', id: 1, item: 'c', question: 'contains' }])
    expect(collapse.closing(state)).toBe(true)
    ;[state, effects] = collapse.step(state, { branch: 'b', type: 'open' })
    expect(effects).toEqual([])
    ;[state, effects] = collapse.step(state, { answer: 1, more: false, value: true })
    expect(effects).toEqual([
      { item: 'a', type: 'activate' },
      { branch: 'a', type: 'closed' },
      { branch: 'b', type: 'opened' },
    ])
    ;[, effects] = collapse.step(collapse.step(state, { active: 'c', branch: 'x', type: 'close' })[0], {
      answer: 2,
      more: false,
      value: false,
    })
    expect(effects).toEqual([{ branch: 'x', type: 'closed' }])
  })

  test('a failed question drops that close and says why', () => {
    const [first] = collapse.init({ last: 0 })
    const [closing] = collapse.step(first, { active: 'c', branch: 'a', type: 'close' })
    const [state, effects] = collapse.step(closing, { error: 'offline', failed: 1 })
    expect([effects, collapse.failed(state), collapse.closing(state)]).toEqual([[], 'offline', false])
  })

  test('steps are pure', () => {
    const items = ['a', 'b', 'c']
    checkPure(
      collapse,
      () => collapse.init({ last: 0 }),
      (draw, state) => {
        const id = 1 + below(draw, state.last + 1)
        return pick(draw, [
          { branch: pick(draw, items), type: 'open' },
          { active: pick(draw, [null, ...items]), branch: pick(draw, items), type: 'close' },
          { type: 'stop' },
          { answer: id, more: false, value: below(draw, 2) === 0 },
          { error: 'offline', failed: id },
          { ended: id },
        ])
      },
      (state) => ({ closing: collapse.closing(state), failed: collapse.failed(state) }),
      { inputs: 30, runs: 100 },
    )
  })
})

describe('items nested in memory', () => {
  /** @type {NestedItems} */
  const nested = {
    children: { a: ['b', 3], b: ['a', 'c'], toString: [] },
    disabled: { 3: true },
    labels: { b: 'Bee' },
    roots: ['a', 'toString'],
  }

  test('read a branch’s children as one page, labelled and disabled as given', () => {
    expect(nestedChildren({ branch: null, collection: nested }, null, 1)).toEqual([
      { cursor: null, items: [node('a', true), node('toString', true)], next: null },
    ])
    expect(nestedChildren({ branch: 'a', collection: nested }, null, 1)).toEqual([
      {
        cursor: null,
        items: [
          { ...node('b', true), label: 'Bee' },
          { ...node(3), disabled: true },
        ],
        next: null,
      },
    ])
    expect([
      nestedChildren({ branch: 'c', collection: nested }, null, 1)[0]?.items,
      nestedChildren({ branch: 'a', collection: nested }, 'x', 1),
      nestedChildren({ branch: 'a', collection: nested }, null, 0),
    ]).toEqual([[], [], []])
  })

  test('say what is under a branch at any depth, nested into a cycle or not', () => {
    expect([
      nestedContains(nested, 'a', 'c'),
      nestedContains(nested, 'a', 3),
      nestedContains(nested, 'a', '3'),
      nestedContains(nested, 'toString', 'a'),
      nestedContains(nested, 'a', 'z'),
    ]).toEqual([true, true, false, false, false])
  })
})

describe('array pages', () => {
  const source = { items: ['a', 'b', 'c', 'd', 'e'], size: 2 }

  test('read pages of the size from a page’s cursor, the last naming no next', () => {
    expect(arrayPages(source, null, 2)).toEqual([
      { cursor: null, items: ['a', 'b'], next: 2 },
      { cursor: 2, items: ['c', 'd'], next: 4 },
    ])
    expect(arrayPages(source, 4, 3)).toEqual([{ cursor: 4, items: ['e'], next: null }])
  })

  test('read nothing from a cursor no page starts at, and one empty page of an empty array', () => {
    expect([arrayPages(source, 3, 1), arrayPages(source, 'x', 1), arrayPages(source, 6, 1)]).toEqual([[], [], []])
    expect(arrayPages({ items: [], size: 2 }, null, 1)).toEqual([{ cursor: null, items: [], next: null }])
  })

  test('read by cursor pages to the end', () => {
    let [state] = cursorPages.init({ last: 0 })
    for (let round = 0; round < 4 && !cursorPages.ended(state); round += 1) {
      const [asking, effects] = stepPages(state, { type: 'more' })
      const [question] = effects
      const asked = question !== undefined && 'question' in question ? question : null
      ;[state] = stepPages(asking, {
        answer: asked?.id ?? 0,
        more: false,
        value: asked === null ? [] : arrayPages(source, asked.from, asked.count),
      })
    }
    expect([cursorPages.items(state), cursorPages.ended(state)]).toEqual([['a', 'b', 'c', 'd', 'e'], true])
  })
})
