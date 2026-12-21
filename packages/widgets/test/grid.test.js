import { describe, expect, test } from 'bun:test'

import { indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { gridSyntax, gridTables } from '../src/grid-bindings.js'
import { grid } from '../src/grid.js'
import { indexedGrid, indexedGridImplementations } from '../src/indexed-grid.js'
import { indexedMenus } from '../src/menu-parts.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { GridInput, GridParams } from '../src/grid.js' */
/** @import { IndexedMenu } from '../src/indexed-menu.js' */

const LETTERS = ['alpha', 'bravo', 'charlie', 'delta', 'echo', 'foxtrot', 'golf']

/**
 * @param {readonly string[]} items - The items, in order, each labelled by its text with a capital
 * @param {readonly string[]} disabled - Those disabled
 * @returns {IndexedItems} The items indexed
 */
function indexed(items, disabled = []) {
  return indexOptions(
    items.map((id) => ({
      disabled: disabled.includes(id),
      id,
      label: `${id.slice(0, 1).toUpperCase()}${id.slice(1)}`,
    })),
  )
}

/**
 * Each letter's menu: a checkbox item and a submenu for the first two, one item for the rest but charlie, which has
 * none
 * @type {IndexedMenu}
 */
const LETTER_MENUS = indexedMenus([], {
  itemKinds: { pin: 'checkbox' },
  itemLabels: { copy: 'Copy', link: 'Link', pin: 'Pin', rename: 'Rename', share: 'Share' },
  submenus: {
    alpha: ['rename', 'pin', 'share'],
    bravo: ['rename', 'share'],
    delta: ['rename'],
    echo: ['rename'],
    foxtrot: ['rename'],
    golf: ['rename'],
    share: ['copy', 'link'],
  },
})

/**
 * @param {Partial<GridParams<IndexedItems, IndexedMenu>>} given - What differs from the defaults
 * @returns {GridParams<IndexedItems, IndexedMenu>} Seven letters in rows of three, with actions, 10 rows in view
 */
function paramsOf(given = {}) {
  return {
    actions: 'More',
    active: null,
    checked: [],
    collection: indexed(LETTERS),
    columnWidth: 0,
    count: LETTERS.length,
    direction: 'ltr',
    end: 10 * 32,
    label: 'Letters',
    layout: { columns: 3, height: 32 },
    menus: LETTER_MENUS,
    multiple: false,
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    width: 300,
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
 * @returns {string} The active cell: its item, and `+` after it for its actions cell
 */
function activeIn(view) {
  const named = view.root.aria['activedescendant']
  if (named === null || typeof named !== 'object' || !('item' in named)) {
    return ''
  }
  return `${String(named.item)}${named.part === 'actions' ? '+' : ''}`
}

/**
 * A grid run: the cells and rows drawn, the effects, keys pressed (each giving the active cell after), presses on a
 * part, the items selected, input sent past the bindings, and the view
 * @typedef {Readonly<{
 *   cells: () => readonly Part[],
 *   effects: unknown[],
 *   key: (pressed: string, ctrl?: boolean, shift?: boolean) => string,
 *   keys: (pressed: readonly string[]) => readonly string[],
 *   press: (part: string, item: ItemId, how?: Press) => void,
 *   down: (part: string, item: ItemId) => void,
 *   up: (part: string, item: ItemId) => void,
 *   menuShown: () => ItemId | null,
 *   checked: () => readonly ItemId[],
 *   rows: () => readonly Part[],
 *   selected: () => readonly ItemId[],
 *   send: (input: GridInput<IndexedItems, IndexedMenu>) => void,
 *   view: () => View,
 * }>} Run
 */

/**
 * How a press is made: with Ctrl or Shift held, by a mouse or a touch, and how long it is held (ms)
 * @typedef {Readonly<{ ctrl?: boolean, shift?: boolean, kind?: string, held?: number }>} Press
 */

/**
 * A grid run with its bindings, focus on the grid
 * @param {GridParams<IndexedItems, IndexedMenu>} params - The parameters
 * @param {typeof indexedGrid} widget - The grid, wired
 * @param {Readonly<{ [question: string]: Implementation<GridInput<IndexedItems, IndexedMenu>> }>} implementations - The host's
 *   implementations
 * @returns {Run} The run
 */
function started(params, widget = indexedGrid, implementations = {}) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...gridSyntax, mac: false }, tables: gridTables })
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
  run.input({ part: { item: null, part: 'grid' }, type: 'focused' })
  let now = 0
  /**
   * @param {string} pressed - The key
   * @param {'keyDown' | 'keyUp'} type - Down or up
   * @param {boolean} ctrl - Whether Ctrl is held
   * @param {boolean} shift - Whether Shift is held
   */
  const send = (pressed, type, ctrl, shift) => {
    const code = pressed === ' ' ? 'Space' : pressed.length === 1 ? `Key${pressed.toUpperCase()}` : pressed
    run.input({ alt: false, code, ctrl, key: pressed, meta: false, now, repeat: false, shift, type })
  }
  /** @type {(pressed: string, ctrl?: boolean, shift?: boolean) => string} */
  const key = (pressed, ctrl = false, shift = false) => {
    send(pressed, 'keyDown', ctrl, shift)
    send(pressed, 'keyUp', ctrl, shift)
    return activeIn(view())
  }
  /**
   * @param {string} part - The part pressed
   * @param {ItemId} item - Its item
   * @param {Press} how - How
   * @param {'down' | 'up'} phase - Down or up
   */
  const pointer = (part, item, how, phase) => {
    const { ctrl = false, kind = 'mouse', shift = false } = how
    run.input({
      alt: false,
      button: 0,
      ctrl,
      item,
      kind,
      meta: false,
      now,
      part,
      phase,
      pointer: 1,
      shift,
      type: 'pointer',
      x: 0,
      y: 0,
    })
  }
  return {
    cells: () => partsUnder(view().root).filter((one) => one.role === 'gridcell'),
    effects,
    key,
    keys: (/** @type {readonly string[]} */ pressed) => pressed.map((one) => key(one)),
    down: (/** @type {string} */ part, /** @type {ItemId} */ item) => {
      pointer(part, item, {}, 'down')
    },
    up: (/** @type {string} */ part, /** @type {ItemId} */ item) => {
      pointer(part, item, {}, 'up')
    },
    menuShown: () =>
      partsUnder(view().root).find((one) => one.id === 'actions' && one.aria['expanded'] === true)?.item ?? null,
    checked: () =>
      partsUnder(view().root).flatMap((one) =>
        one.id === 'menus-item' && one.aria['checked'] === true && one.item !== null ? [one.item] : [],
      ),
    press: (/** @type {string} */ part, /** @type {ItemId} */ item, how = {}) => {
      pointer(part, item, how, 'down')
      now += how.held ?? 0
      pointer(part, item, how, 'up')
    },
    rows: () => partsUnder(view().root).filter((one) => one.role === 'row'),
    selected: () =>
      partsUnder(view().root).flatMap((one) =>
        one.role === 'gridcell' && one.aria['selected'] === true && one.item !== null ? [one.item] : [],
      ),
    send: run.send,
    view,
  }
}

/**
 * @param {readonly string[]} gone - Letters
 * @returns {readonly string[]} The others, in order
 */
function without(gone) {
  return LETTERS.filter((one) => !gone.includes(one))
}

/**
 * @param {unknown} value - A question's field
 * @returns {readonly string[]} The letters in it, where it is a list
 */
function lettersIn(value) {
  /** @type {readonly unknown[]} */
  const list = Array.isArray(value) ? value : []
  return list.filter((one) => typeof one === 'string')
}

/**
 * @param {readonly unknown[]} effects - What left the grid
 * @returns {unknown[]} What it told the app about an item
 */
function toldOf(effects) {
  return effects.filter((one) => typeof one === 'object' && one !== null && 'item' in one)
}

describe('the grid', () => {
  test('is a grid of rows of cells, each item a cell and its actions a menu button cell after it', () => {
    const it = started(paramsOf())
    const { root } = it.view()
    expect(root.role).toBe('grid')
    expect(root.tabindex).toBe(0)
    expect(root.aria).toMatchObject({ colcount: 6, label: 'Letters', multiselectable: false, rowcount: 3 })
    expect(it.rows().map((row) => [row.aria['rowindex'], row.content.length])).toEqual([
      [1, 5],
      [2, 6],
      [3, 2],
    ])
    const [first, actions] = it.cells()
    expect(first?.aria).toEqual({ colindex: 1, disabled: null, selected: false })
    expect(first?.content).toEqual([{ collection: 'items', item: 'alpha' }])
    expect(actions?.aria).toEqual({ colindex: 2, controls: null, disabled: null, expanded: false, haspopup: 'menu' })
    expect(actions?.content).toEqual([{ text: 'More' }])
  })

  test('focus coming to it makes the first cell active', () => {
    expect(activeIn(started(paramsOf()).view())).toBe('alpha')
  })

  test('Right and Left move cell by cell, running on across rows and stopping at the ends', () => {
    const it = started(paramsOf())
    expect(
      it.keys(['ArrowLeft', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowRight']),
    ).toEqual(['alpha', 'alpha+', 'bravo', 'bravo+', 'charlie', 'delta', 'delta+'])
    expect(it.keys(['ArrowLeft', 'ArrowLeft', 'ArrowLeft'])).toEqual(['delta', 'charlie', 'bravo+'])
    it.key('End', true)
    expect(it.keys(['ArrowRight', 'ArrowLeft'])).toEqual(['golf+', 'golf'])
  })

  test('Down and Up keep the cell, stop at the first and last rows, and Down into a shorter row goes to its last', () => {
    const it = started(paramsOf())
    expect(it.keys(['ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp'])).toEqual([
      'alpha',
      'delta',
      'golf',
      'golf',
      'delta',
    ])
    it.keys(['ArrowRight', 'ArrowRight', 'ArrowRight'])
    expect(it.keys(['ArrowDown', 'ArrowUp'])).toEqual(['golf+', 'delta+'])
  })

  test('Home and End go to the row’s first and last cells, Ctrl with them to the grid’s', () => {
    const it = started(paramsOf())
    it.key('ArrowDown')
    expect(it.keys(['End', 'Home'])).toEqual(['foxtrot+', 'delta'])
    expect(it.key('End', true)).toBe('golf+')
    expect(it.key('End')).toBe('golf+')
    expect(it.key('Home', true)).toBe('alpha')
  })

  test('Page Down and Page Up move by the rows in view, keeping the column, to the last or first row at most', () => {
    const many = Array.from({ length: 100 }, (_, at) => `n${String(at).padStart(2, '0')}`)
    const it = started(
      paramsOf({ collection: indexed(many), count: 100, end: 4 * 32, layout: { columns: 10, height: 32 } }),
    )
    it.key('ArrowRight')
    it.key('ArrowRight')
    expect(it.keys(['PageDown', 'PageDown', 'PageDown', 'PageUp'])).toEqual(['n42', 'n82', 'n92', 'n52'])
  })

  test('typed text moves to the next item whose label starts with it, onto its own cell', () => {
    const it = started(paramsOf())
    it.key('ArrowRight')
    expect(it.key('e')).toBe('echo')
  })

  test('Enter activates the item, selecting nothing, and on its actions cell opens its menu', () => {
    const it = started(paramsOf())
    it.key('Enter')
    expect(it.selected()).toEqual([])
    it.key('ArrowRight')
    it.key('Enter')
    expect(toldOf(it.effects)).toEqual([{ item: 'alpha', type: 'action' }])
    expect([it.menuShown(), it.view().focus]).toEqual(['alpha', { item: 'rename', part: 'menus-item' }])
  })

  test('a press on an item’s cell makes it active and, with nothing selected, activates it', () => {
    const it = started(paramsOf())
    it.press('cell', 'echo')
    expect(activeIn(it.view())).toBe('echo')
    expect(it.selected()).toEqual([])
    expect(toldOf(it.effects)).toEqual([{ item: 'echo', type: 'action' }])
  })

  test('a press on its actions cell opens its menu as it goes down: a release on the cell leaves it, over an item activates it', () => {
    const it = started(paramsOf())
    it.down('actions', 'bravo')
    expect([activeIn(it.view()), it.menuShown()]).toEqual(['bravo+', 'bravo'])
    it.up('actions', 'bravo')
    expect([it.menuShown(), it.view().focus]).toEqual(['bravo', { item: 'rename', part: 'menus-item' }])
    it.press('actions', 'bravo')
    expect(it.menuShown()).toBe(null)
    it.down('actions', 'alpha')
    it.up('menus-item', 'rename')
    expect([toldOf(it.effects), it.menuShown()]).toEqual([
      [{ action: 'rename', item: 'alpha', type: 'menuAction' }],
      null,
    ])
    // A press in the menu the cell holds is the menu's, not the cell's
    it.press('actions', 'alpha')
    it.press('menus-item', 'pin')
    expect([it.effects.at(-1), it.menuShown()]).toEqual([
      { id: 1, op: { items: ['pin'], type: 'add' }, type: 'change', value: 'checked' },
      null,
    ])
    // A press on another item's actions cell opens that one's menu; one elsewhere closes it
    it.press('actions', 'alpha')
    it.press('actions', 'bravo')
    expect(it.menuShown()).toBe('bravo')
    it.press('cell', 'echo')
    expect(it.menuShown()).toBe(null)
  })

  test('Ctrl with a press selects the item alone or unselects it, and then a press does so too, until none is selected', () => {
    const it = started(paramsOf())
    it.press('cell', 'echo', { ctrl: true })
    expect(it.selected()).toEqual(['echo'])
    it.press('cell', 'bravo')
    expect(it.selected()).toEqual(['bravo'])
    it.press('cell', 'bravo')
    expect(it.selected()).toEqual([])
    it.press('cell', 'delta')
    expect(it.selected()).toEqual([])
    expect(toldOf(it.effects)).toEqual([{ item: 'delta', type: 'action' }])
  })

  test('a long touch selects the item, its release doing nothing more; a long mouse press is a press', () => {
    const it = started(paramsOf({ multiple: true }))
    it.press('cell', 'charlie', { held: 600, kind: 'touch' })
    expect(it.selected()).toEqual(['charlie'])
    expect(toldOf(it.effects)).toEqual([])
    it.press('cell', 'echo', { kind: 'touch' })
    expect(it.selected()).toEqual(['charlie', 'echo'])
    it.press('cell', 'echo', { held: 600 })
    expect(it.selected()).toEqual(['charlie'])
  })

  test('the active item removed, the item after it is active, or the one before it if none after it is kept', () => {
    const it = started(paramsOf())
    it.press('cell', 'charlie')
    it.send({
      collection: indexed(without(['charlie'])),
      count: 6,
      removals: [{ item: 'charlie', next: 'delta', previous: 'bravo' }],
      type: 'collection',
    })
    expect(activeIn(it.view())).toBe('delta')
    it.send({
      collection: indexed(without(['charlie', 'delta', 'echo'])),
      count: 4,
      removals: [
        { item: 'echo', next: 'foxtrot', previous: 'delta' },
        { item: 'delta', next: 'echo', previous: 'bravo' },
      ],
      type: 'collection',
    })
    expect(activeIn(it.view())).toBe('foxtrot')
    it.key('End', true)
    it.send({
      collection: indexed(['alpha', 'bravo']),
      count: 2,
      removals: [
        { item: 'foxtrot', next: 'golf', previous: 'bravo' },
        { item: 'golf', next: null, previous: 'foxtrot' },
      ],
      type: 'collection',
    })
    expect(activeIn(it.view())).toBe('bravo+')
    it.send({ collection: indexed(['bravo', 'alpha']), count: 2, removals: [], type: 'collection' })
    expect(activeIn(it.view())).toBe('bravo+')
  })

  test('the active item removed as another is added before the one after it, that one after it is active', () => {
    const it = started(paramsOf())
    it.press('cell', 'charlie')
    it.send({
      collection: indexed(['alpha', 'bravo', 'new', 'delta', 'echo', 'foxtrot', 'golf']),
      count: 7,
      removals: [{ item: 'charlie', next: 'delta', previous: 'bravo' }],
      type: 'collection',
    })
    expect(activeIn(it.view())).toBe('delta')
  })

  test('the actions cell is a menu button holding its menu, which is against it and labelled by it', () => {
    const it = started(paramsOf())
    const actions = () => it.cells().find((one) => one.id === 'actions' && one.item === 'bravo')
    expect(actions()?.aria).toMatchObject({ controls: null, expanded: false, haspopup: 'menu' })
    it.press('actions', 'bravo')
    expect(actions()?.aria).toMatchObject({ controls: { item: null, part: 'menus-menu' }, expanded: true })
    const menu = actions()?.content.find((one) => 'part' in one)
    expect(menu && 'part' in menu ? [menu.part.role, menu.part.popup?.anchor, menu.part.aria] : null).toEqual([
      'menu',
      { item: 'bravo', part: 'actions' },
      { labelledby: { item: 'bravo', part: 'actions' } },
    ])
    expect(partsUnder(it.view().root).filter((one) => one.role === 'menu')).toHaveLength(1)
  })

  test('in the menu, the arrows, typing, submenus, checkbox items and Escape are the menu’s; the grid’s keys do nothing', () => {
    const it = started(paramsOf())
    it.key('ArrowRight')
    it.key('Enter')
    it.key('ArrowDown')
    expect(it.view().focus).toEqual({ item: 'pin', part: 'menus-item' })
    it.key(' ')
    expect(it.effects.at(-1)).toEqual({ id: 1, op: { items: ['pin'], type: 'add' }, type: 'change', value: 'checked' })
    expect(it.checked()).toEqual(['pin'])
    it.send({ id: 1, type: 'rejected', value: 'checked' })
    expect(it.checked()).toEqual([])
    it.send({ items: ['pin'], type: 'checked' })
    expect(it.checked()).toEqual(['pin'])
    it.key('s')
    it.key('ArrowRight')
    expect(it.view().focus).toEqual({ item: 'copy', part: 'menus-item' })
    expect(partsUnder(it.view().root).filter((one) => one.role === 'menu')).toHaveLength(2)
    it.key('ArrowLeft')
    expect(it.view().focus).toEqual({ item: 'share', part: 'menus-item' })
    it.key('End', true)
    it.key('PageDown')
    expect([activeIn(it.view()), it.selected()]).toEqual(['alpha+', []])
    it.key('Escape')
    expect([it.menuShown(), it.view().focus, activeIn(it.view())]).toEqual([
      null,
      { item: null, part: 'grid' },
      'alpha+',
    ])
  })

  test('an item with no menu items has no actions cell, and the moves pass it by; a disabled one doesn’t open its menu', () => {
    const it = started(paramsOf({ collection: indexed(LETTERS, ['bravo']) }))
    expect(it.cells().flatMap((one) => (one.item === 'charlie' ? [one.id] : []))).toEqual(['cell'])
    it.press('actions', 'charlie')
    expect([activeIn(it.view()), it.menuShown()]).toEqual(['alpha', null])
    it.key('End')
    expect([activeIn(it.view()), it.key('Enter'), it.menuShown()]).toEqual(['charlie', 'charlie', null])
    expect(it.keys(['ArrowDown', 'ArrowRight', 'ArrowUp'])).toEqual(['foxtrot', 'foxtrot+', 'charlie'])
    it.press('actions', 'bravo')
    expect([activeIn(it.view()), it.menuShown()]).toEqual(['bravo+', null])
  })

  test('the menu shown going empty takes its actions cell and closes', () => {
    const it = started(paramsOf())
    it.press('actions', 'delta')
    const menus = indexedMenus([], { itemLabels: { rename: 'Rename' }, submenus: { alpha: ['rename'] } })
    it.send({ params: paramsOf({ menus }), type: 'params' })
    expect([it.menuShown(), it.view().focus, activeIn(it.view())]).toEqual([
      null,
      { item: null, part: 'grid' },
      'delta',
    ])
  })

  test('the item whose menu is shown removed, or the actions cells gone, closes the menu', () => {
    const it = started(paramsOf())
    it.press('actions', 'alpha')
    it.send({
      collection: indexed(without(['alpha'])),
      count: 6,
      removals: [{ item: 'alpha', next: 'bravo', previous: null }],
      type: 'collection',
    })
    expect([it.menuShown(), it.view().focus]).toEqual([null, { item: null, part: 'grid' }])
    it.press('actions', 'bravo')
    it.send({ params: paramsOf({ actions: null, collection: indexed(without(['alpha'])), count: 6 }), type: 'params' })
    expect([it.menuShown(), it.view().focus]).toEqual([null, { item: null, part: 'grid' }])
  })

  test('with no actions, each item is one cell', () => {
    const it = started(paramsOf({ actions: null }))
    expect(it.view().root.aria['colcount']).toBe(3)
    expect(it.keys(['ArrowRight', 'End'])).toEqual(['bravo', 'charlie'])
  })

  test('as many columns as its width holds, with a column width', () => {
    const it = started(paramsOf({ actions: null, columnWidth: 100 }))
    it.send({ height: 320, item: null, part: 'grid', type: 'measured', width: 250 })
    expect(it.rows().map((row) => row.content.length)).toEqual([2, 2, 2, 1])
    expect(it.key('ArrowDown')).toBe('charlie')
  })

  test('only the rows near the view are drawn, and the active item’s wherever it is', () => {
    const many = Array.from({ length: 3000 }, (_, at) => `n${String(at)}`)
    const it = started(paramsOf({ collection: indexed(many), count: 3000, end: 5 * 32 }))
    expect(it.rows().length).toBe(10)
    it.key('End', true)
    const last = it.rows().at(-1)
    expect(last?.aria['rowindex']).toBe(1000)
    expect(last?.geometry?.rect).toEqual({ height: 32, width: null, x: 0, y: 999 * 32 })
  })
})

describe('the grid selecting any number of items', () => {
  test('Space toggles the active item, Enter activates without selecting, and Ctrl with A selects every item', () => {
    const it = started(paramsOf({ multiple: true }))
    expect(it.view().root.aria['multiselectable']).toBe(true)
    it.key(' ')
    it.key('ArrowDown')
    it.key(' ')
    expect(it.selected()).toEqual(['alpha', 'delta'])
    it.key('Enter')
    expect(it.selected()).toEqual(['alpha', 'delta'])
    it.key('a', true)
    expect(it.selected()).toEqual(LETTERS)
  })

  test('Shift with an arrow, Home or End selects from the anchor to the item it moves to, as the range grows and shrinks', () => {
    const it = started(paramsOf({ actions: null, multiple: true }))
    it.key('ArrowRight')
    it.key(' ')
    expect(it.key('ArrowDown', false, true)).toBe('echo')
    expect(it.selected()).toEqual(['bravo', 'charlie', 'delta', 'echo'])
    it.key('ArrowLeft', false, true)
    expect(it.selected()).toEqual(['bravo', 'charlie', 'delta'])
    it.key('Home', false, true)
    expect(it.selected()).toEqual(['bravo', 'charlie', 'delta'])
    it.key('ArrowUp', false, true)
    expect(it.selected()).toEqual(['alpha', 'bravo'])
    expect(it.key('End', true, true)).toBe('golf')
    expect(it.selected()).toEqual(LETTERS.slice(1))
  })

  test('the ends of a selection and its anchor move off items removed, the selection after told as a change', () => {
    const it = started(paramsOf({ actions: null, multiple: true }))
    it.key('ArrowRight')
    it.key(' ')
    it.key('ArrowRight', false, true)
    it.key('ArrowRight', false, true)
    expect(it.selected()).toEqual(['bravo', 'charlie', 'delta'])
    it.effects.length = 0
    it.send({
      collection: indexed(without(['bravo', 'delta'])),
      count: 5,
      removals: [
        { item: 'bravo', next: 'charlie', previous: 'alpha' },
        { item: 'delta', next: 'echo', previous: 'charlie' },
      ],
      type: 'collection',
    })
    expect(it.selected()).toEqual(['charlie'])
    expect(it.effects.filter((one) => typeof one === 'object' && one !== null && 'op' in one)).toMatchObject([
      { op: { intervals: [{ from: 'charlie', selected: true, to: 'charlie' }], type: 'replace' }, value: 'selection' },
    ])
    expect(activeIn(it.view())).toBe('echo')
    it.key('ArrowRight', false, true)
    expect(it.selected()).toEqual(['charlie', 'echo', 'foxtrot'])
  })

  test('Shift with a press selects from the anchor to the item pressed', () => {
    const it = started(paramsOf({ multiple: true }))
    it.press('cell', 'golf', { ctrl: true })
    it.press('cell', 'delta', { shift: true })
    expect(it.selected()).toEqual(['delta', 'echo', 'foxtrot', 'golf'])
    expect(activeIn(it.view())).toBe('delta')
  })

  test('Ctrl with A does nothing selecting one at most', () => {
    const it = started(paramsOf())
    it.key('a', true)
    expect(it.selected()).toEqual([])
  })
})

describe('a disabled item', () => {
  test('is reached and says so, and is neither selected, activated nor has its actions asked for', () => {
    const it = started(paramsOf({ collection: indexed(LETTERS, ['bravo']), multiple: true }))
    it.keys(['ArrowRight', 'ArrowRight'])
    expect(activeIn(it.view())).toBe('bravo')
    it.key(' ')
    it.key('Enter')
    it.key('ArrowRight')
    it.key('Enter')
    it.key('a', true)
    expect(it.selected()).not.toContain('bravo')
    expect(toldOf(it.effects)).toEqual([])
    const cells = it.cells().filter((one) => one.item === 'bravo')
    expect(cells.map((one) => one.aria['disabled'])).toEqual([true, true])
  })
})

describe('the grid over a host answering late', () => {
  test('a move waits for its answer, and the commands after it wait behind it', () => {
    /** @type {((value: ItemId | null) => void)[]} */
    const answers = []
    const late = grid({ ...indexedGridImplementations, neighbor: null })
    const it = started(paramsOf({ actions: null }), late, {
      neighbor: (question, reply) => {
        answers.push((value) => {
          reply({ answer: question.id, more: false, value })
        })
        return undefined
      },
    })
    answers.shift()?.('alpha')
    it.key('ArrowDown')
    it.key(' ')
    it.key('Enter')
    expect(it.selected()).toEqual([])
    expect(toldOf(it.effects)).toEqual([])
    answers.shift()?.('delta')
    expect(activeIn(it.view())).toBe('delta')
    expect(it.selected()).toEqual(['delta'])
    expect(toldOf(it.effects)).toEqual([{ item: 'delta', type: 'action' }])
  })
})

describe('the grid over a host comparing late', () => {
  test('a range waits for the comparisons it needs, the items it draws unmarked until they come', () => {
    /** @type {(() => void)[]} */
    const answers = []
    const late = grid({ ...indexedGridImplementations, compare: null })
    const it = started(paramsOf({ multiple: true }), late, {
      compare: (question, reply) => {
        const items = lettersIn(question['items'])
        const others = lettersIn(question['others'])
        answers.push(() => {
          const value = items.map((item) => ({
            item,
            orders: others.map((other) => Math.sign(LETTERS.indexOf(item) - LETTERS.indexOf(other))),
            others,
          }))
          reply({ answer: question.id, more: false, value })
        })
        return undefined
      },
    })
    it.press('cell', 'bravo', { ctrl: true })
    it.press('cell', 'echo', { shift: true })
    while (answers.length > 0) {
      answers.shift()?.()
    }
    expect(it.selected()).toEqual(['bravo', 'charlie', 'delta', 'echo'])
  })
})

describe('the grid selecting one at most', () => {
  test('Space selects the active item, unselecting any other, and Enter only activates', () => {
    const it = started(paramsOf())
    it.key(' ')
    expect(it.selected()).toEqual(['alpha'])
    it.key('ArrowDown')
    it.key('Enter')
    expect(it.selected()).toEqual(['alpha'])
    it.key(' ')
    expect(it.selected()).toEqual(['delta'])
    expect(toldOf(it.effects)).toEqual([{ item: 'delta', type: 'action' }])
  })

  test('Shift with an arrow only moves, and Shift with a press selects the item alone', () => {
    const it = started(paramsOf())
    it.press('cell', 'alpha', { ctrl: true })
    expect(it.key('ArrowDown', false, true)).toBe('delta')
    expect(it.selected()).toEqual(['alpha'])
    it.press('cell', 'echo', { shift: true })
    expect(it.selected()).toEqual(['echo'])
  })
})

describe('the grid’s modules', () => {
  test('are pure', () => {
    const params = paramsOf({ multiple: true })
    const commands = /** @type {const} */ ([
      'next',
      'previous',
      'down',
      'up',
      'rowStart',
      'rowEnd',
      'first',
      'last',
      'pageNext',
      'pagePrevious',
      'extendNext',
      'extendPrevious',
      'extendDown',
      'extendUp',
      'extendRowStart',
      'extendRowEnd',
      'extendFirst',
      'extendLast',
      'toggle',
      'activate',
      'pick',
      'togglePick',
      'extendPick',
      'pickActions',
      'menuNext',
      'menuInto',
      'menuToggle',
      'menuActivate',
      'menuClose',
      'menuType',
      'selectAll',
      'type',
      'cancel',
    ])
    const items = [...LETTERS, 'pin', 'share', null]
    checkPure(
      indexedGrid,
      () => indexedGrid.init(params),
      /** @type {(draw: () => number) => GridInput<IndexedItems, IndexedMenu>} */
      (draw) => ({
        command: pick(draw, commands),
        item: pick(draw, items),
        now: below(draw, 2000),
        text: pick(draw, ['a', 'b', 'e', 'g']),
        type: /** @type {const} */ ('command'),
      }),
      (state) => ({
        active: indexedGrid.active(state),
        cell: indexedGrid.cell(state),
        checked: indexedGrid.checked(state),
        menuShown: indexedGrid.menuShown(state),
        selection: indexedGrid.selection(state),
        view: indexedGrid.view(state, params),
      }),
      { inputs: 40, runs: 30 },
    )
  })
})
