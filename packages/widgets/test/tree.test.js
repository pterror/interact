import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedTree, indexedTreeImplementations } from '../src/indexed-tree.js'
import { indexedMenus } from '../src/menu-parts.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { treeSyntax, treeTables } from '../src/tree-bindings.js'
import { tree } from '../src/tree.js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { NestedItems } from '@pterror/interact-behavior/nested-children' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedMenu } from '../src/indexed-menu.js' */
/** @import { TreeInput, TreeParams } from '../src/tree.js' */

/** @typedef {Readonly<{ height: number }>} Layout */

/**
 * A tree of food: two branches at the top, one holding a branch, and a node that is no branch; one node disabled
 * @type {NestedItems}
 */
const FOOD = {
  children: {
    banana: ['yellow', 'green'],
    fruit: ['apple', 'banana', 'cherry'],
    vegetables: ['carrot', 'pea'],
  },
  disabled: { pea: true },
  labels: {
    apple: 'Apple',
    banana: 'Banana',
    carrot: 'Carrot',
    cherry: 'Cherry',
    fruit: 'Fruit',
    grain: 'Grain',
    green: 'Green',
    pea: 'Pea',
    vegetables: 'Vegetables',
    yellow: 'Yellow',
  },
  roots: ['fruit', 'vegetables', 'grain'],
}

/**
 * Each node's menu: a checkbox item and a submenu for the fruit, one item for the grain, the vegetables and the pea,
 * nothing for the rest
 * @type {IndexedMenu}
 */
const FOOD_MENUS = indexedMenus([], {
  itemKinds: { favorite: 'checkbox' },
  itemLabels: { eat: 'Eat', favorite: 'Favorite', peel: 'Peel', share: 'Share', slice: 'Slice' },
  submenus: {
    fruit: ['favorite', 'peel', 'share'],
    grain: ['eat'],
    pea: ['eat'],
    share: ['slice'],
    vegetables: ['eat'],
  },
})

/**
 * @param {Partial<TreeParams<NestedItems, Layout, IndexedMenu>>} given - What differs from the defaults
 * @returns {TreeParams<NestedItems, Layout, IndexedMenu>} The parameters: the food tree, nothing open or selected, 20
 *   rows in view
 */
function paramsOf(given = {}) {
  return {
    actions: null,
    branchAction: 'toggle',
    active: null,
    checked: [],
    collection: FOOD,
    columns: [],
    direction: 'ltr',
    end: 20 * 32,
    expanded: [],
    label: 'Food',
    layout: { height: 32 },
    menus: FOOD_MENUS,
    multiple: false,
    columnHeaders: [],
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    width: 200,
    ...given,
  }
}

/**
 * @param {Part} holder - A part
 * @returns {readonly Part[]} Every part under it, in order
 */
function partsUnder(holder) {
  return holder.content.flatMap((content) => ('part' in content ? [content.part, ...partsUnder(content.part)] : []))
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The nodes drawn, in order
 */
function nodesIn(view) {
  return partsUnder(view.root).filter((one) => one.role === 'treeitem')
}

/**
 * @param {View} view - A view
 * @param {ItemId} item - A node
 * @returns {Part} Its part
 */
function nodeIn(view, item) {
  const found = nodesIn(view).find((one) => one.item === item)
  if (found === undefined) {
    throw new Error(`${String(item)} is not drawn`)
  }
  return found
}

/**
 * @param {View} source - A view
 * @returns {ItemId | null} The node the tree names active
 */
function activeIn(source) {
  const named = source.root.aria['activedescendant']
  return named !== null && typeof named === 'object' && 'item' in named ? named.item : null
}

/**
 * @param {string} part - The part a pointer is over
 * @param {ItemId} item - Its item
 * @param {Readonly<{ shift?: boolean, ctrl?: boolean }>} mods - The modifiers held
 * @returns {Readonly<{ alt: boolean, button: number, ctrl: boolean, item: ItemId, kind: string, meta: boolean,
 *   now: number, part: string, shift: boolean }>} A mouse's input there, but for its phase
 */
function pointerAt(part, item, mods) {
  return {
    alt: false,
    button: 0,
    ctrl: mods.ctrl ?? false,
    item,
    kind: 'mouse',
    meta: false,
    now: 0,
    part,
    shift: mods.shift ?? false,
  }
}

/**
 * A tree run with its bindings, focus on the tree
 * @param {TreeParams<NestedItems, Layout, IndexedMenu>} params - The parameters
 * @param {typeof indexedTree} widget - The tree, wired
 * @param {Readonly<{ [question: string]: Implementation<TreeInput<NestedItems, Layout, IndexedMenu>> }>} implementations - The host's
 *   implementations
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string, mods?: Readonly<{ shift?: boolean, ctrl?: boolean }>) => void,
 *   press: (part: string, item: ItemId, mods?: Readonly<{ shift?: boolean, ctrl?: boolean }>) => void,
 *   down: (part: string, item: ItemId) => void,
 *   up: (part: string, item: ItemId) => void,
 *   send: (input: TreeInput<NestedItems, Layout, IndexedMenu>) => void,
 *   active: () => ItemId | null,
 *   at: (now: number) => void,
 *   shown: () => readonly ItemId[],
 *   selected: () => readonly ItemId[],
 * }>} The run
 */
function started(params, widget = indexedTree, implementations = {}) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...treeSyntax, mac: false }, tables: treeTables })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations,
    now: () => 0,
    params,
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget,
  })
  /** @type {() => View} */
  const view = () => {
    const last = views.at(-1)
    if (last === undefined) {
      throw new Error('No view drawn')
    }
    return last
  }
  let now = 0
  run.input({ part: { item: null, part: 'tree' }, type: 'focused' })
  /**
   * @param {string} pressed - The key
   * @param {'keyDown' | 'keyUp'} type - Down or up
   * @param {Readonly<{ shift?: boolean, ctrl?: boolean }>} mods - The modifiers held
   */
  const send = (pressed, type, mods) => {
    const code = pressed === ' ' ? 'Space' : pressed.length === 1 ? `Key${pressed.toUpperCase()}` : pressed
    const shift = mods.shift ?? false
    const ctrl = mods.ctrl ?? false
    run.input({ alt: false, code, ctrl, key: pressed, meta: false, now, repeat: false, shift, type })
  }
  return {
    active: () => activeIn(view()),
    at: (time) => {
      now = time
      run.send({ now, type: 'time' })
    },
    effects,
    key: (pressed, mods = {}) => {
      send(pressed, 'keyDown', mods)
      send(pressed, 'keyUp', mods)
    },
    down: (part, item) => {
      run.input({ ...pointerAt(part, item, {}), phase: 'down', pointer: 1, type: 'pointer', x: 0, y: 0 })
    },
    press: (part, item, mods = {}) => {
      run.input({ ...pointerAt(part, item, mods), phase: 'down', pointer: 1, type: 'pointer', x: 0, y: 0 })
      run.input({ ...pointerAt(part, item, mods), phase: 'up', pointer: 1, type: 'pointer', x: 0, y: 0 })
    },
    up: (part, item) => {
      run.input({ ...pointerAt(part, item, {}), phase: 'up', pointer: 1, type: 'pointer', x: 0, y: 0 })
    },
    selected: () =>
      nodesIn(view()).flatMap((one) => (one.aria['selected'] === true && one.item !== null ? [one.item] : [])),
    send: run.send,
    shown: () => nodesIn(view()).flatMap((one) => (one.item === null ? [] : [one.item])),
    view,
  }
}

describe('the tree', () => {
  test('is a tree of treeitems, each with its level, its place among its siblings and whether it is open', () => {
    const params = paramsOf({ expanded: ['fruit'] })
    const [state] = indexedTree.init(params)
    const view = indexedTree.view(state, params)
    expect(view.root.role).toBe('tree')
    expect(view.root.aria).toEqual({
      activedescendant: null,
      busy: null,
      colcount: null,
      label: 'Food',
      multiselectable: null,
      rowcount: null,
    })
    expect(view.root.tabindex).toBe(0)
    expect(
      nodesIn(view).map((one) => [
        one.item,
        one.aria['level'],
        one.aria['posinset'],
        one.aria['setsize'],
        one.aria['expanded'],
      ]),
    ).toEqual([
      ['fruit', 1, 1, 3, true],
      ['apple', 2, 1, 3, null],
      ['banana', 2, 2, 3, false],
      ['cherry', 2, 3, 3, null],
      ['vegetables', 1, 2, 3, false],
      ['grain', 1, 3, 3, null],
    ])
    expect(nodeIn(view, 'banana').states).toMatchObject({ branch: true, expanded: false, level: 2 })
    expect(partsUnder(nodeIn(view, 'banana')).map((one) => [one.name, one.aria])).toEqual([
      ['toggle', { hidden: true }],
    ])
    expect(nodeIn(view, 'apple').content).toEqual([{ collection: 'items', item: 'apple' }])
  })

  test('Down and Up move among the nodes shown, opening and closing none; Home and End go to the ends', () => {
    const it = started(paramsOf({ expanded: ['fruit'] }))
    expect(it.active()).toBe('fruit')
    it.key('ArrowDown')
    it.key('ArrowDown')
    expect(it.active()).toBe('banana')
    it.key('ArrowDown')
    it.key('ArrowDown')
    expect(it.active()).toBe('vegetables')
    it.key('ArrowUp')
    expect(it.active()).toBe('cherry')
    it.key('End')
    expect(it.active()).toBe('grain')
    it.key('Home')
    expect(it.active()).toBe('fruit')
    expect(it.shown()).toEqual(['fruit', 'apple', 'banana', 'cherry', 'vegetables', 'grain'])
  })

  test('Right opens a closed branch, moves into an open one, and does nothing on a node that is no branch', () => {
    const it = started(paramsOf())
    it.key('ArrowRight')
    expect([it.active(), nodeIn(it.view(), 'fruit').aria['expanded']]).toEqual(['fruit', true])
    expect(it.effects).toContainEqual({
      id: 1,
      op: { items: ['fruit'], type: 'add' },
      type: 'change',
      value: 'expanded',
    })
    it.key('ArrowRight')
    expect(it.active()).toBe('apple')
    it.key('ArrowRight')
    expect(it.active()).toBe('apple')
  })

  test('Left closes an open branch, moves from any other node to its parent, and does nothing at the top', () => {
    const it = started(paramsOf({ active: 'yellow', expanded: ['fruit', 'banana'] }))
    it.key('ArrowLeft')
    expect(it.active()).toBe('banana')
    it.key('ArrowLeft')
    expect([it.active(), nodeIn(it.view(), 'banana').aria['expanded']]).toEqual(['banana', false])
    it.key('ArrowLeft')
    expect(it.active()).toBe('fruit')
    it.key('ArrowLeft')
    expect(it.shown()).toEqual(['fruit', 'vegetables', 'grain'])
    it.key('ArrowLeft')
    expect(it.active()).toBe('fruit')
  })

  test('closing a branch that holds the active node makes the branch active', () => {
    const it = started(paramsOf({ active: 'yellow', expanded: ['fruit', 'banana'] }))
    it.press('toggle', 'fruit')
    expect(it.active()).toBe('fruit')
    expect(it.shown()).toEqual(['fruit', 'vegetables', 'grain'])
  })

  test('Enter opens or closes a branch, and selects any other node and tells the app', () => {
    const it = started(paramsOf({ active: 'fruit' }))
    it.key('Enter')
    expect(nodeIn(it.view(), 'fruit').aria['expanded']).toBe(true)
    it.key('ArrowDown')
    it.key('Enter')
    expect(it.selected()).toEqual(['apple'])
    expect(it.effects).toContainEqual({ item: 'apple', type: 'action' })
    expect(nodeIn(it.view(), 'banana').aria['selected']).toBe(null)
    it.key('ArrowUp')
    it.key('Enter')
    expect(it.shown()).toEqual(['fruit', 'vegetables', 'grain'])
  })

  test('with branchAction activate, Enter on a branch tells the app and selects it; Right and Left open and close', () => {
    const params = paramsOf({ active: 'fruit', branchAction: 'activate' })
    const it = started(params)
    it.key('Enter')
    expect([it.shown(), it.selected(), it.effects.at(-1)]).toEqual([
      ['fruit', 'vegetables', 'grain'],
      ['fruit'],
      { id: 1, op: { items: ['fruit'], type: 'replace' }, type: 'change', value: 'selection' },
    ])
    expect(it.effects).toContainEqual({ item: 'fruit', type: 'action' })
    it.key('ArrowRight')
    expect(nodeIn(it.view(), 'fruit').aria['expanded']).toBe(true)
    it.key('ArrowLeft')
    expect(nodeIn(it.view(), 'fruit').aria['expanded']).toBe(false)
    // The choice follows the parameters
    it.send({ params: { ...params, branchAction: 'toggle' }, type: 'params' })
    it.key('Enter')
    expect(nodeIn(it.view(), 'fruit').aria['expanded']).toBe(true)
  })

  test('typed text moves to the next node shown whose label starts with it, and a letter typed again cycles', () => {
    const it = started(paramsOf({ expanded: ['fruit', 'vegetables'] }))
    it.key('c')
    expect(it.active()).toBe('cherry')
    it.key('c')
    expect(it.active()).toBe('carrot')
    it.at(1000)
    it.key('g')
    expect(it.active()).toBe('grain')
  })

  test('* opens every branch beside the active node', () => {
    const it = started(paramsOf({ active: 'grain' }))
    it.key('*', { shift: true })
    expect(it.shown()).toEqual(['fruit', 'apple', 'banana', 'cherry', 'vegetables', 'carrot', 'pea', 'grain'])
  })

  test('a press makes a node active and selects it; a press on a branch’s toggle opens or closes it', () => {
    const it = started(paramsOf())
    it.press('treeitem', 'grain')
    expect([it.active(), it.selected()]).toEqual(['grain', ['grain']])
    it.press('toggle', 'vegetables')
    expect(it.shown()).toEqual(['fruit', 'vegetables', 'carrot', 'pea', 'grain'])
    expect(it.active()).toBe('grain')
  })

  test('only the nodes near the view are drawn, and the active one wherever it is', () => {
    const many = Array.from({ length: 1000 }, (_, at) => `n${String(at)}`)
    const it = started(paramsOf({ collection: { ...FOOD, roots: many }, end: 10 * 32 }))
    expect(it.shown().length).toBe(20)
    it.key('End')
    expect(it.shown()).toContain('n999')
    expect(nodeIn(it.view(), 'n999').geometry?.rect).toEqual({ height: 32, width: null, x: 0, y: 999 * 32 })
  })
})

describe('focus coming to the tree', () => {
  test('makes the first node selected that shows active, or else the first node, and leaves an active one', () => {
    expect(started(paramsOf()).active()).toBe('fruit')
    expect(started(paramsOf({ expanded: ['fruit'], selected: ['cherry', 'apple'] })).active()).toBe('apple')
    expect(started(paramsOf({ selected: ['cherry'] })).active()).toBe('fruit')
    expect(started(paramsOf({ active: 'grain', selected: ['vegetables'] })).active()).toBe('grain')
  })
})

describe('selecting one at most', () => {
  test('selects the node pressed or toggled, the selected one alone carrying aria-selected', () => {
    const it = started(paramsOf({ expanded: ['fruit'] }))
    it.key(' ')
    it.key('ArrowDown')
    it.key(' ')
    expect(it.selected()).toEqual(['apple'])
    expect(nodesIn(it.view()).map((one) => one.aria['selected'])).toEqual([null, true, null, null, null, null])
  })

  test('the multiple-selection keys do nothing', () => {
    const it = started(paramsOf({ active: 'fruit' }))
    it.key('ArrowDown', { shift: true })
    it.key('a', { ctrl: true })
    expect(it.selected()).toEqual([])
  })
})

describe('selecting any number', () => {
  test('the tree is multiselectable and every node selectable carries aria-selected', () => {
    const it = started(paramsOf({ multiple: true }))
    expect(it.view().root.aria['multiselectable']).toBe(true)
    expect(nodesIn(it.view()).map((one) => one.aria['selected'])).toEqual([false, false, false])
  })

  test('Space toggles the active node; Shift with Down and Up moves and toggles the node moved to', () => {
    const it = started(paramsOf({ expanded: ['fruit'], multiple: true }))
    it.key(' ')
    it.key('ArrowDown', { shift: true })
    it.key('ArrowDown', { shift: true })
    expect(it.selected()).toEqual(['fruit', 'apple', 'banana'])
    it.key('ArrowUp', { shift: true })
    expect([it.active(), it.selected()]).toEqual(['apple', ['fruit', 'banana']])
    it.key('End')
    it.key('ArrowDown', { shift: true })
    expect(it.selected()).toEqual(['fruit', 'banana'])
  })

  test('Shift with Space selects from the node last toggled to the active one', () => {
    const it = started(paramsOf({ expanded: ['fruit'], multiple: true }))
    it.key('ArrowDown')
    it.key(' ')
    it.key('ArrowDown')
    it.key('ArrowDown')
    it.key(' ', { shift: true })
    expect(it.selected()).toEqual(['apple', 'banana', 'cherry'])
  })

  test('Ctrl with Shift and Home or End selects to an end and moves there; Ctrl with A selects every node', () => {
    const it = started(paramsOf({ active: 'apple', expanded: ['fruit'], multiple: true }))
    it.key('Home', { ctrl: true, shift: true })
    expect([it.active(), it.selected()]).toEqual(['fruit', ['fruit', 'apple']])
    it.key('ArrowDown')
    it.key('ArrowDown')
    it.key('ArrowDown')
    it.key('End', { ctrl: true, shift: true })
    expect([it.active(), it.selected()]).toEqual(['grain', ['fruit', 'apple', 'cherry', 'vegetables', 'grain']])
    it.key('a', { ctrl: true })
    expect(it.selected()).toEqual(['fruit', 'apple', 'banana', 'cherry', 'vegetables', 'grain'])
    expect(it.effects).toContainEqual({ message: 'selectedAll', type: 'announce', values: { count: 6 } })
  })

  test('Shift with a press selects from the anchor to the node pressed', () => {
    const it = started(paramsOf({ expanded: ['fruit'], multiple: true }))
    it.press('treeitem', 'apple')
    it.press('treeitem', 'vegetables', { shift: true })
    expect(it.selected()).toEqual(['apple', 'banana', 'cherry', 'vegetables'])
  })
})

describe('disabled nodes', () => {
  test('are reached and say so, and are neither selected nor activated, alone, in a range or by select all', () => {
    const it = started(paramsOf({ active: 'carrot', expanded: ['vegetables'], multiple: true }))
    expect(nodeIn(it.view(), 'pea').aria['disabled']).toBe(true)
    expect(nodeIn(it.view(), 'pea').states['disabled']).toBe(true)
    it.key('ArrowDown')
    expect(it.active()).toBe('pea')
    it.key(' ')
    it.key('Enter')
    it.press('treeitem', 'pea')
    expect(it.selected()).toEqual([])
    expect(it.effects).not.toContainEqual({ item: 'pea', type: 'action' })
    it.key('Home', { ctrl: true, shift: true })
    expect(it.selected()).not.toContain('pea')
    it.key('a', { ctrl: true })
    expect(it.selected()).toEqual(['fruit', 'vegetables', 'carrot', 'grain'])
  })
})

describe('the nodes open and selected are the app’s', () => {
  test('a change is shown until the app settles it; a refused one goes back', () => {
    const it = started(paramsOf({ active: 'fruit' }))
    it.key('ArrowRight')
    expect(it.shown()).toContain('apple')
    it.send({ id: 1, type: 'rejected', value: 'expanded' })
    expect(it.shown()).toEqual(['fruit', 'vegetables', 'grain'])
    it.key('ArrowRight')
    it.send({ items: ['fruit'], type: 'expanded' })
    it.send({ id: 2, type: 'confirmed', value: 'expanded' })
    expect(it.shown()).toContain('apple')
  })

  test('a branch the app closes over the active node leaves its nearest ancestor shown active', () => {
    const it = started(paramsOf({ active: 'green', expanded: ['fruit', 'banana'] }))
    it.send({ items: ['banana'], type: 'expanded' })
    expect(it.active()).toBe('fruit')
  })
})

/**
 * Pages of a branch's children, two nodes a page, each page's cursor the rank it starts at
 * @param {unknown} branch - The branch asked of, `null` for the top level
 * @param {unknown} from - The cursor
 * @returns {readonly Readonly<{ cursor: string | number | null, items: readonly Readonly<{ item: ItemId, label: string, branch: boolean, disabled: boolean }>[], next: string | number | null }>[]} One page
 */
function pageOf(branch, from) {
  if (!(branch === null || typeof branch === 'string') || !(from === null || typeof from === 'number')) {
    return []
  }
  const all = branch === null ? ['a', 'b', 'c', 'd', 'e'] : ['x', 'y', 'z'].map((one) => `${branch}${one}`)
  const at = from ?? 0
  const items = all.slice(at, at + 2).map((item) => ({ branch: item.length === 1, disabled: false, item, label: item }))
  return [{ cursor: from, items, next: at + 2 < all.length ? at + 2 : null }]
}

describe('children read by the host, a page at a time', () => {
  const host = tree({ ...indexedTreeImplementations, children: null })

  test('the top level is read first, and the rest as the last node read comes into view', () => {
    /** @type {unknown[]} */
    const asked = []
    const it = started(paramsOf(), host, {
      children: (question, reply) => {
        asked.push([question['branch'], question['from']])
        reply({ answer: question.id, more: false, value: pageOf(question['branch'], question['from']) })
        return undefined
      },
    })
    expect(it.shown()).toEqual(['a', 'b', 'c', 'd', 'e'])
    expect(asked).toEqual([
      [null, null],
      [null, 2],
      [null, 4],
    ])
    it.key('ArrowRight')
    expect(it.shown()).toEqual(['a', 'ax', 'ay', 'az', 'b', 'c', 'd', 'e'])
    expect(nodeIn(it.view(), 'ax').aria).toMatchObject({ level: 2, posinset: 1, setsize: 3 })
  })

  test('a branch being read is busy, its siblings’ count unknown until its last page is read; a late page shows', () => {
    /** @type {Readonly<{ id: number, branch: unknown }>[]} */
    const out = []
    /** @type {((input: TreeInput<NestedItems, Layout, IndexedMenu>) => void)[]} */
    const replies = []
    const it = started(paramsOf({ active: 'a', expanded: ['a'] }), host, {
      children: (question, reply) => {
        out.push({ branch: question['branch'], id: question.id })
        replies.push(reply)
        return undefined
      },
    })
    expect(it.view().root.aria['busy']).toBe(true)
    replies[0]?.({ answer: out[0]?.id ?? 0, more: false, value: pageOf(null, null) })
    expect(it.shown()).toEqual(['a', 'b'])
    expect(nodeIn(it.view(), 'a').aria).toMatchObject({ busy: true, expanded: true, setsize: -1 })
    const at = out.findIndex((one) => one.branch === 'a')
    replies[at]?.({ answer: out[at]?.id ?? 0, more: false, value: pageOf('a', null) })
    expect(it.shown().slice(0, 4)).toEqual(['a', 'ax', 'ay', 'b'])
    expect(nodeIn(it.view(), 'a').aria['busy']).toBe(true)
  })

  test('a failed read shows on the tree, and retrying asks again', () => {
    /** @type {unknown[]} */
    const asked = []
    let fail = true
    const it = started(paramsOf(), host, {
      children: (question, reply) => {
        asked.push(question['from'])
        reply(
          fail
            ? { error: 'offline', failed: question.id }
            : {
                answer: question.id,
                more: false,
                value: pageOf(null, question['from']),
              },
        )
        return undefined
      },
    })
    expect(it.view().root.states['failed']).toBe(true)
    expect(it.shown()).toEqual([])
    fail = false
    it.send({ command: 'retry', item: null, now: 0, text: '', type: 'command' })
    expect(it.view().root.states['failed']).toBe(false)
    expect(it.shown()).toEqual(['a', 'b', 'c', 'd', 'e'])
  })
})

describe('the tree’s steps', () => {
  test('are pure', () => {
    const params = paramsOf({ actions: 'More', columns: ['name', 'kind'], expanded: ['fruit'], multiple: true })
    const commands = /** @type {const} */ ([
      'pickActions',
      'menuNext',
      'menuInto',
      'menuToggle',
      'menuActivate',
      'menuClose',
      'menuType',
      'next',
      'previous',
      'first',
      'last',
      'firstRow',
      'lastRow',
      'open',
      'close',
      'activate',
      'toggle',
      'toggleOpen',
      'pick',
      'extendNext',
      'extendToActive',
      'extendLast',
      'selectAll',
      'expandSiblings',
      'type',
      'cancel',
    ])
    const items = ['fruit', 'apple', 'banana', 'yellow', 'pea', 'grain', 'favorite', 'share', null]
    checkPure(
      indexedTree,
      () => indexedTree.init(params),
      /** @type {(draw: () => number) => TreeInput<NestedItems, Layout, IndexedMenu>} */
      (draw) =>
        below(draw, 6) === 0
          ? {
              items: items.filter((one) => one !== null && below(draw, 2) === 0).map(String),
              type: /** @type {const} */ ('expanded'),
            }
          : {
              command: pick(draw, commands),
              item: pick(draw, items),
              now: below(draw, 2000),
              text: pick(draw, ['a', 'b', 'c', 'g']),
              type: /** @type {const} */ ('command'),
            },
      (state) => ({
        active: indexedTree.active(state),
        expanded: indexedTree.expanded(state),
        checked: indexedTree.checked(state),
        menuShown: indexedTree.menuShown(state),
        selected: indexedTree.selected(state),
        shown: indexedTree.shown(state),
        view: indexedTree.view(state, params),
      }),
      { inputs: 40, runs: 30 },
    )
  })
})

/**
 * @param {View} source - A view
 * @returns {string} What the treegrid names active: the node and its part, a row or a cell
 */
function focusIn(source) {
  const named = source.root.aria['activedescendant']
  return named !== null && typeof named === 'object' && 'item' in named && 'part' in named
    ? `${String(named.item)} ${named.part}`
    : ''
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The rows drawn, in order
 */
function rowsIn(view) {
  return partsUnder(view.root).filter((one) => one.role === 'row')
}

describe('the treegrid', () => {
  const columns = ['name', 'kind', 'menu']

  test('is a treegrid of rows of gridcells, each cell drawn from its column’s collection, the toggle in the first', () => {
    const params = paramsOf({ columns, expanded: ['fruit'] })
    const [state] = indexedTree.init(params)
    const view = indexedTree.view(state, params)
    expect(view.root.role).toBe('treegrid')
    expect([view.root.aria['colcount'], view.root.aria['rowcount']]).toEqual([3, 6])
    expect(nodesIn(view)).toEqual([])
    expect(
      rowsIn(view).map((one) => [
        one.item,
        one.aria['level'],
        one.aria['posinset'],
        one.aria['setsize'],
        one.aria['expanded'],
        one.aria['rowindex'],
      ]),
    ).toEqual([
      ['fruit', 1, 1, 3, true, 1],
      ['apple', 2, 1, 3, null, 2],
      ['banana', 2, 2, 3, false, 3],
      ['cherry', 2, 3, 3, null, 4],
      ['vegetables', 1, 2, 3, false, 5],
      ['grain', 1, 3, 3, null, 6],
    ])
    const banana = rowsIn(view).find((one) => one.item === 'banana')
    expect(
      banana?.content.map((one) =>
        'part' in one
          ? [
              one.part.id,
              one.part.role,
              one.part.aria['colindex'],
              one.part.content.map((held) => ('part' in held ? [held.part.name, held.part.aria] : held)),
            ]
          : one,
      ),
    ).toEqual([
      ['cell-name', 'gridcell', 1, [['toggle', { hidden: true }], { collection: 'name', item: 'banana' }]],
      ['cell-kind', 'gridcell', 2, [{ collection: 'kind', item: 'banana' }]],
      ['cell-menu', 'gridcell', 3, [{ collection: 'menu', item: 'banana' }]],
    ])
  })

  test('Right opens a closed row, goes from an open row or a leaf into its first cell, and along the cells to the last', () => {
    const it = started(paramsOf({ columns }))
    expect(focusIn(it.view())).toBe('fruit row')
    it.key('ArrowRight')
    expect([focusIn(it.view()), it.shown().length]).toEqual(['fruit row', 0])
    expect(rowsIn(it.view()).map((one) => one.item)).toEqual([
      'fruit',
      'apple',
      'banana',
      'cherry',
      'vegetables',
      'grain',
    ])
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('fruit cell-name')
    it.key('ArrowRight')
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('fruit cell-menu')
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('fruit cell-menu')
    const leaf = started(paramsOf({ active: 'grain', columns }))
    leaf.key('ArrowRight')
    expect(focusIn(leaf.view())).toBe('grain cell-name')
  })

  test('Left goes back along the cells, from the first to the row, closes an open row, and goes to a parent', () => {
    const it = started(paramsOf({ active: 'apple', columns, expanded: ['fruit'] }))
    it.key('ArrowRight')
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('apple cell-kind')
    it.key('ArrowLeft')
    expect(focusIn(it.view())).toBe('apple cell-name')
    it.key('ArrowLeft')
    expect(focusIn(it.view())).toBe('apple row')
    it.key('ArrowLeft')
    expect(focusIn(it.view())).toBe('fruit row')
    it.key('ArrowLeft')
    expect(rowsIn(it.view()).map((one) => one.item)).toEqual(['fruit', 'vegetables', 'grain'])
    it.key('ArrowLeft')
    expect(focusIn(it.view())).toBe('fruit row')
  })

  test('Down and Up keep a cell’s column, and a row’s focus on rows', () => {
    const it = started(paramsOf({ columns, expanded: ['fruit'] }))
    it.key('ArrowDown')
    expect(focusIn(it.view())).toBe('apple row')
    it.key('ArrowRight')
    it.key('ArrowRight')
    it.key('ArrowDown')
    expect(focusIn(it.view())).toBe('banana cell-kind')
    it.key('ArrowUp')
    it.key('ArrowUp')
    it.key('ArrowUp')
    expect(focusIn(it.view())).toBe('fruit cell-kind')
  })

  test('Home and End go to the first and last rows from a row, and to the row’s first and last cells from a cell', () => {
    const it = started(paramsOf({ active: 'vegetables', columns }))
    it.key('End')
    expect(focusIn(it.view())).toBe('grain row')
    it.key('Home')
    expect(focusIn(it.view())).toBe('fruit row')
    it.key('End')
    it.key('ArrowRight')
    it.key('End')
    expect(focusIn(it.view())).toBe('grain cell-menu')
    it.key('Home')
    expect(focusIn(it.view())).toBe('grain cell-name')
  })

  test('Ctrl with Home and End go to the first and last rows, keeping a cell’s column', () => {
    const it = started(paramsOf({ active: 'vegetables', columns }))
    it.key('End', { ctrl: true })
    expect(focusIn(it.view())).toBe('grain row')
    it.key('Home', { ctrl: true })
    expect(focusIn(it.view())).toBe('fruit row')
    it.key('End')
    it.key('ArrowRight')
    it.key('ArrowRight')
    it.key('ArrowRight')
    it.key('Home', { ctrl: true })
    expect(focusIn(it.view())).toBe('fruit cell-menu')
    it.key('End', { ctrl: true })
    expect(focusIn(it.view())).toBe('grain cell-menu')
  })

  test('Page Down and Page Up move by the rows in view, keeping a cell’s column', () => {
    const many = Array.from({ length: 50 }, (_, at) => `n${String(at)}`)
    const it = started(paramsOf({ collection: { ...FOOD, roots: many }, columns, end: 10 * 32 }))
    it.key('ArrowRight')
    it.key('ArrowRight')
    it.key('PageDown')
    expect(focusIn(it.view())).toBe('n10 cell-kind')
    it.key('PageUp')
    expect(focusIn(it.view())).toBe('n0 cell-kind')
  })

  test('Enter on a cell tells the app its node and column, and on a row opens, closes or activates as the tree does', () => {
    const it = started(paramsOf({ active: 'grain', columns }))
    it.key('Enter')
    expect(it.effects).toContainEqual({ item: 'grain', type: 'action' })
    it.key('ArrowRight')
    it.key('End')
    it.key('Enter')
    expect(it.effects).toContainEqual({ column: 'menu', item: 'grain', type: 'action' })
    it.key('ArrowUp')
    it.key('Enter')
    expect(it.effects).toContainEqual({ column: 'menu', item: 'vegetables', type: 'action' })
    expect(rowsIn(it.view()).map((one) => one.item)).toEqual(['fruit', 'vegetables', 'grain'])
  })

  test('with branchAction activate, Enter on a parent row tells the app, and Right and Left still open and close it', () => {
    const it = started(paramsOf({ active: 'fruit', branchAction: 'activate', columns }))
    it.key('Enter')
    expect(rowsIn(it.view()).length).toBe(3)
    expect(it.effects).toContainEqual({ item: 'fruit', type: 'action' })
    it.key('ArrowRight')
    expect(rowsIn(it.view()).length).toBe(6)
    it.key('ArrowLeft')
    expect(rowsIn(it.view()).length).toBe(3)
  })

  test('a disabled node’s cell is reached and Enter on it tells the app nothing', () => {
    const it = started(paramsOf({ active: 'pea', columns, expanded: ['vegetables'] }))
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('pea cell-name')
    it.key('Enter')
    expect(
      it.effects.filter((one) => typeof one === 'object' && one !== null && 'type' in one && one.type === 'action'),
    ).toEqual([])
  })

  test('a press on a cell focuses it and selects its node; a press on the row focuses the row', () => {
    const it = started(paramsOf({ columns }))
    it.press('cell-kind', 'grain')
    expect([focusIn(it.view()), it.view().root.content.length]).toEqual(['grain cell-kind', 4])
    expect(rowsIn(it.view()).find((one) => one.item === 'grain')?.aria['selected']).toBe(true)
    it.press('row', 'vegetables')
    expect(focusIn(it.view())).toBe('vegetables row')
    it.press('toggle', 'fruit')
    expect([focusIn(it.view()), rowsIn(it.view()).length]).toEqual(['vegetables row', 6])
  })

  test('with column headers, a header row of columnheaders comes first, the rows in a row group after it', () => {
    const params = paramsOf({ columnHeaders: ['Name', 'Kind'], columns, expanded: ['fruit'] })
    const [state] = indexedTree.init(params)
    const view = indexedTree.view(state, params)
    const [head, body] = view.root.content.flatMap((one) => ('part' in one ? [one.part] : []))
    expect([head?.role, body?.role, view.root.aria['rowcount']]).toEqual(['rowgroup', 'rowgroup', 7])
    const [header] = (head?.content ?? []).flatMap((one) => ('part' in one ? [one.part] : []))
    expect([header?.role, header?.aria['rowindex']]).toEqual(['row', 1])
    expect(
      (header?.content ?? []).map((one) =>
        'part' in one ? [one.part.role, one.part.aria['colindex'], one.part.content] : one,
      ),
    ).toEqual([
      ['columnheader', 1, [{ text: 'Name' }]],
      ['columnheader', 2, [{ text: 'Kind' }]],
      ['columnheader', 3, []],
    ])
    const rows = (body?.content ?? []).flatMap((one) => ('part' in one && one.part.role === 'row' ? [one.part] : []))
    expect(rows.map((one) => one.aria['rowindex'])).toEqual([2, 3, 4, 5, 6, 7])
    // The header row is placed in the layout's first row, the body over the rest, and the rows are measured from the body
    expect([header?.geometry?.rect, body?.geometry?.rect]).toEqual([
      { height: 32, width: null, x: 0, y: 0 },
      { height: 6 * 32, width: null, x: 0, y: 32 },
    ])
    expect(rows.map((one) => one.geometry?.rect?.y)).toEqual([0, 32, 64, 96, 128, 160])
    const sizer = (body?.content ?? []).flatMap((one) => ('part' in one && one.part.name === 'sizer' ? [one.part] : []))
    expect(sizer[0]?.geometry?.rect?.height).toBe(6 * 32)
  })

  test('with column headers, the rows in view are those under the header row in the pixels in view', () => {
    const params = paramsOf({ columnHeaders: ['Name'], columns, end: 2 * 32, expanded: ['fruit'], overscan: 0 })
    const it = started(params)
    const drawn = () =>
      partsUnder(it.view().root).flatMap((one) => (one.role === 'row' && one.item !== null ? [one.item] : []))
    // The header row and the first row are in view; the active row, the first since focus came, stays drawn
    expect(drawn()).toEqual(['fruit'])
    it.send({ byPerson: true, item: null, part: 'tree', type: 'scrolled', x: 0, y: 3 * 32 })
    expect(drawn()).toEqual(['fruit', 'banana', 'cherry'])
    it.send({ params: { ...params, columnHeaders: [] }, type: 'params' })
    expect([drawn(), it.view().root.content.some((one) => 'part' in one && one.part.name === 'head')]).toEqual([
      ['fruit', 'cherry', 'vegetables'],
      false,
    ])
  })

  test('with actions, each row ends in an actions cell, a menu button whose menu opens against it', () => {
    const params = paramsOf({
      actions: 'More',
      active: 'grain',
      columnHeaders: ['Name'],
      columns: ['name'],
      expanded: ['vegetables'],
    })
    const it = started(params)
    const actionsOf = (/** @type {string} */ item) =>
      partsUnder(it.view().root).find((one) => one.name === 'actions' && one.item === item)
    expect(it.view().root.aria['colcount']).toBe(2)
    expect([actionsOf('grain')?.role, actionsOf('grain')?.aria, actionsOf('grain')?.content]).toEqual([
      'gridcell',
      { colindex: 2, controls: null, disabled: null, expanded: false, haspopup: 'menu' },
      [{ text: 'More' }],
    ])
    // The header row has a column header over the actions cells too, named by their text where no header is given
    const headers = partsUnder(it.view().root).filter((one) => one.role === 'columnheader')
    expect(headers.map((one) => [one.aria['colindex'], one.content])).toEqual([
      [1, [{ text: 'Name' }]],
      [2, [{ text: 'More' }]],
    ])
    it.key('ArrowRight')
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('grain actions')
    it.key('Enter')
    // The menu is held by the actions cell, as a treegrid owns only rows, and takes focus on its first item
    const menuOf = (/** @type {string} */ item) => actionsOf(item)?.content.find((one) => 'part' in one)
    expect(menuOf('grain')).toMatchObject({
      part: { popup: { anchor: { item: 'grain', part: 'actions' } }, role: 'menu' },
    })
    expect([actionsOf('grain')?.aria['expanded'], actionsOf('grain')?.aria['controls']]).toEqual([
      true,
      { item: null, part: 'menus-menu' },
    ])
    expect(it.view().focus).toEqual({ item: 'eat', part: 'menus-item' })
    // The tree's keys do nothing while the menu is shown; Escape closes it, back on the actions cell
    it.key('Home')
    expect(it.view().focus).toEqual({ item: 'eat', part: 'menus-item' })
    it.key('Escape')
    expect([actionsOf('grain')?.aria['expanded'], it.view().focus]).toEqual([false, { item: null, part: 'tree' }])
    expect(focusIn(it.view())).toBe('grain actions')
    it.key('Home')
    expect(focusIn(it.view())).toBe('grain cell-name')
    it.key('End')
    expect(focusIn(it.view())).toBe('grain actions')
    // A press opens the node's menu as it goes down; a release on the cell leaves it open
    it.press('actions', 'fruit')
    expect([focusIn(it.view()), actionsOf('fruit')?.aria['expanded'], it.view().focus]).toEqual([
      'fruit actions',
      true,
      { item: 'favorite', part: 'menus-item' },
    ])
    // Space toggles a checkbox item, told as a change to the items checked, and the menu stays
    it.key(' ')
    expect(it.effects.at(-1)).toEqual({
      id: 1,
      op: { items: ['favorite'], type: 'add' },
      type: 'change',
      value: 'checked',
    })
    it.key('ArrowDown')
    it.key('Enter')
    expect(it.effects.at(-1)).toEqual({ action: 'peel', item: 'fruit', type: 'menuAction' })
    expect([actionsOf('fruit')?.aria['expanded'], it.view().focus]).toEqual([false, { item: null, part: 'tree' }])
    // A release over an item of the menu the press opened activates it
    it.down('actions', 'grain')
    it.up('menus-item', 'eat')
    expect([it.effects.at(-1), actionsOf('grain')?.aria['expanded']]).toEqual([
      { action: 'eat', item: 'grain', type: 'menuAction' },
      false,
    ])
    // A disabled node's menu doesn't open
    const before = it.effects.length
    it.press('actions', 'pea')
    expect([focusIn(it.view()), it.effects.length, actionsOf('pea')?.aria['expanded']]).toEqual([
      'pea actions',
      before,
      false,
    ])
    // A node with no menu items has no actions cell: a move keeping the column there is on its last, and Right stops
    expect(actionsOf('carrot')).toBeUndefined()
    it.key('ArrowUp')
    expect(focusIn(it.view())).toBe('carrot cell-name')
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('carrot cell-name')
    // A node whose menu is shown gone from the rows closes it
    it.send({ params: { ...params, menus: indexedMenus([], { submenus: { carrot: ['eat'] } }) }, type: 'params' })
    it.key('ArrowRight')
    expect(focusIn(it.view())).toBe('carrot actions')
    it.key('Enter')
    expect(it.view().focus).toEqual({ item: 'eat', part: 'menus-item' })
    it.send({ items: [], type: 'expanded' })
    expect([it.view().focus, focusIn(it.view())]).toEqual([{ item: null, part: 'tree' }, 'vegetables cell-name'])
    it.send({ items: ['vegetables'], type: 'expanded' })
    expect(actionsOf('carrot')?.aria['expanded']).toBe(false)
    it.send({ params, type: 'params' })
    // The menu shown going empty takes its actions cell and closes
    it.press('actions', 'grain')
    it.send({ params: { ...params, menus: indexedMenus([], { submenus: { fruit: ['eat'] } }) }, type: 'params' })
    expect([actionsOf('grain'), focusIn(it.view()), it.view().focus]).toEqual([
      undefined,
      'grain cell-name',
      { item: null, part: 'tree' },
    ])
    it.send({ params, type: 'params' })
    // Actions cells gone close the menu one held
    it.press('actions', 'fruit')
    it.send({ params: { ...params, actions: null }, type: 'params' })
    expect([focusIn(it.view()), actionsOf('fruit'), it.view().root.aria['colcount'], it.view().focus]).toEqual([
      'fruit cell-name',
      undefined,
      1,
      { item: null, part: 'tree' },
    ])
  })

  test('columns changed keep focus on a cell that is still there', () => {
    const params = paramsOf({ active: 'grain', columns })
    const it = started(params)
    it.key('ArrowRight')
    it.key('End')
    it.send({ params: { ...params, columns: ['name'] }, type: 'params' })
    expect(focusIn(it.view())).toBe('grain cell-name')
    it.send({ params: { ...params, columns: [] }, type: 'params' })
    expect([it.view().root.role, focusIn(it.view())]).toEqual(['tree', 'grain treeitem'])
  })
})

describe('the tree without columns', () => {
  test('Ctrl with Home and End go to the first and last nodes', () => {
    const it = started(paramsOf({ active: 'vegetables' }))
    it.key('End', { ctrl: true })
    expect(it.active()).toBe('grain')
    it.key('Home', { ctrl: true })
    expect(it.active()).toBe('fruit')
  })
})
