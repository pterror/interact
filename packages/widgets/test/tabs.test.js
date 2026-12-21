import { describe, expect, test } from 'bun:test'

import { indexItems, indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedTabs } from '../src/indexed-tabs.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { tabsSyntax, tabsTables } from '../src/tabs-bindings.js'
import { tabsNeighbor } from '../src/tabs-neighbor.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { TabsInput, TabsParams } from '../src/tabs.js' */

const PAGES = ['general', 'privacy', 'about']

/** Where a pointer is when a test doesn't say */
const ORIGIN = { x: 0, y: 0 }

/**
 * @param {ItemId | null} value - The tab selected
 * @param {boolean} vertical - Whether the tablist runs down the page
 * @param {Partial<TabsParams<IndexedItems>>} more - What else differs from left-to-right automatic tabs
 * @returns {TabsParams<IndexedItems>} Tabs of the pages
 */
function paramsOf(value, vertical, more = {}) {
  return {
    collection: indexItems(PAGES),
    count: PAGES.length,
    direction: 'ltr',
    label: 'Settings',
    manual: false,
    closeContent: false,
    container: null,
    removable: false,
    reorderable: false,
    value,
    vertical,
    ...more,
  }
}

/**
 * @param {Part | undefined} holder - A part
 * @returns {readonly Part[]} The parts it holds
 */
function partsIn(holder) {
  return (holder?.content ?? []).flatMap((content) => ('part' in content ? [content.part] : []))
}

/**
 * Tabs run with their bindings, focused on the tab selected
 * @param {ItemId | null} value - The tab selected at first
 * @param {boolean} vertical - Whether the tablist runs down the page
 * @param {Partial<TabsParams<IndexedItems>>} more - What else differs
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string, held?: boolean) => void,
 *   press: (item: ItemId, part?: string) => void,
 *   point: (
 *     phase: 'down' | 'move' | 'up' | 'cancel',
 *     item: ItemId | null,
 *     part?: string | null,
 *     at?: Readonly<{ x: number, y: number }>,
 *   ) => void,
 *   input: (input: TabsInput<IndexedItems>) => void,
 * }>} The run
 */
function started(value, vertical, more = {}) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({ ...defaultTiming, syntax: { ...tabsSyntax, mac: false }, tables: tabsTables })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params: paramsOf(value, vertical, more),
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: indexedTabs,
  })
  run.input({ part: { item: value ?? 'general', part: 'tab' }, type: 'focused' })
  /** @type {(pressed: string, held?: boolean) => void} */
  const key = (pressed, held = false) => {
    const base = {
      alt: false,
      code: pressed === ' ' ? 'Space' : pressed,
      ctrl: held,
      key: pressed,
      meta: false,
      now: 0,
      repeat: false,
      shift: held,
    }
    run.input({ ...base, type: 'keyDown' })
    run.input({ ...base, type: 'keyUp' })
  }
  /**
   * @type {(
   *   phase: 'down' | 'move' | 'up' | 'cancel',
   *   item: ItemId | null,
   *   part?: string | null,
   *   at?: Readonly<{ x: number, y: number }>,
   * ) => void}
   */
  const point = (phase, item, part = 'tab', at = ORIGIN) => {
    run.input({
      alt: false,
      button: 0,
      ctrl: false,
      item,
      kind: 'mouse',
      meta: false,
      now: 0,
      part,
      phase,
      pointer: 1,
      shift: false,
      type: 'pointer',
      ...at,
    })
  }
  /** @type {(item: ItemId, part?: string) => void} */
  const press = (item, part = 'tab') => {
    point('down', item, part)
    point('up', item, part)
  }
  return {
    effects,
    input: (input) => {
      run.send(input)
    },
    key,
    point,
    press,
    view: () => {
      const last = views.at(-1)
      if (last === undefined) {
        throw new Error('No view drawn')
      }
      return last
    },
  }
}

/**
 * @param {View} view - A view of the tabs
 * @returns {readonly (ItemId | null)[]} The tabs, in the order drawn
 */
function tabsIn(view) {
  return partsIn(partsIn(view.root)[0]).map((tab) => tab.item)
}

/**
 * @param {readonly unknown[]} effects - What the tabs made
 * @returns {readonly unknown[]} The changes to the order they made, as `[item, target, after]`
 */
function movesIn(effects) {
  return effects.flatMap((effect) => {
    if (typeof effect !== 'object' || effect === null || !('value' in effect) || effect.value !== 'order') {
      return []
    }
    /** @type {unknown} */
    const op = Reflect.get(effect, 'op')
    return typeof op === 'object' && op !== null
      ? [[Reflect.get(op, 'item'), Reflect.get(op, 'target'), Reflect.get(op, 'after')]]
      : []
  })
}

/**
 * @param {readonly unknown[]} effects - What the tabs made
 * @returns {readonly unknown[]} The tabs each change selected
 */
function chosenIn(effects) {
  /** @type {unknown[]} */
  const chosen = []
  for (const effect of effects) {
    if (
      typeof effect === 'object' &&
      effect !== null &&
      'value' in effect &&
      effect.value === 'selection' &&
      'op' in effect &&
      typeof effect.op === 'object' &&
      effect.op !== null
    ) {
      /** @type {unknown} */
      const items = Reflect.get(effect.op, 'items')
      chosen.push(Array.isArray(items) ? items[0] : null)
    }
  }
  return chosen
}

/**
 * @param {readonly unknown[]} effects - What the tabs made
 * @returns {readonly unknown[]} What they said to the shared drag
 */
function saidIn(effects) {
  return effects.flatMap((effect) =>
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'shareDrag' &&
    'input' in effect
      ? [effect.input]
      : [],
  )
}

/**
 * @param {readonly unknown[]} effects - What the tabs made
 * @returns {readonly unknown[]} The sides of moves between tablists they made, as `[op, transfer]`
 */
function sidesIn(effects) {
  return effects.flatMap((effect) =>
    typeof effect === 'object' && effect !== null && 'transfer' in effect && 'op' in effect
      ? [[effect.op, effect.transfer]]
      : [],
  )
}

/**
 * Tabs of the left tablist of a shared drag, each tab measured 50 wide
 * @param {ItemId | null} value - The tab selected
 * @returns {ReturnType<typeof started>} The run
 */
function shared(value) {
  const run = started(value, false, { container: 'left', reorderable: true })
  for (const item of PAGES) {
    run.input({ height: 30, item, part: 'tab', type: 'measured', width: 50 })
  }
  return run
}

/** The left tablist's first tab dragged, over none */
const OWN = /** @type {const} */ ({
  disabled: false,
  from: 'left',
  item: 'general',
  label: 'general',
  over: null,
  size: { height: 30, width: 50 },
})

/** A tab of the right tablist dragged, 40 wide, over none */
const FROM_RIGHT = /** @type {const} */ ({
  disabled: false,
  from: 'right',
  item: 'news',
  label: 'News',
  over: null,
  size: { height: 30, width: 40 },
})

describe('the tabs', () => {
  test('are a tablist of tabs, the one selected in the tab order, and a panel labelled by it', () => {
    const [state] = indexedTabs.init(paramsOf('privacy', false))
    const [tablist, panel] = partsIn(indexedTabs.view(state, paramsOf('privacy', false)).root)
    expect(tablist?.role).toBe('tablist')
    expect(tablist?.aria['orientation']).toBe('horizontal')
    const tabs = partsIn(tablist)
    expect(tabs.map((tab) => tab.role)).toEqual(['tab', 'tab', 'tab'])
    expect(tabs.map((tab) => tab.aria['selected'])).toEqual([false, true, false])
    expect(tabs.map((tab) => tab.tabindex)).toEqual([-1, 0, -1])
    expect(tabs[0]?.aria['controls']).toEqual({ item: null, part: 'panel' })
    expect(panel?.role).toBe('tabpanel')
    expect(panel?.aria['labelledby']).toEqual({ item: 'privacy', part: 'tab' })
    expect(panel?.content).toEqual([{ slot: 'default' }])
  })

  test('select the first tab while the app has chosen none', () => {
    const [state] = indexedTabs.init(paramsOf(null, false))
    expect(indexedTabs.value(state)).toBe('general')
  })

  test('Right and Left move focus and select, wrapping at the ends; Home and End go to the ends', () => {
    const run = started('general', false)
    run.key('ArrowLeft')
    expect(run.view().focus).toEqual({ item: 'about', part: 'tab' })
    run.key('ArrowRight')
    run.key('ArrowRight')
    run.key('End')
    run.key('Home')
    run.key('ArrowDown')
    expect(chosenIn(run.effects)).toEqual(['about', 'general', 'privacy', 'about', 'general'])
  })

  test('a tablist down the page moves with Down and Up', () => {
    const run = started('general', true)
    run.key('ArrowDown')
    run.key('ArrowRight')
    expect(chosenIn(run.effects)).toEqual(['privacy'])
    expect(partsIn(run.view().root)[0]?.aria['orientation']).toBe('vertical')
  })

  test('a press on a tab selects it; one on the tab selected tells the app nothing', () => {
    const run = started('general', false)
    run.press('general')
    run.press('about')
    expect(chosenIn(run.effects)).toEqual(['about'])
  })

  test('written right to left, a tablist across the page turns Left and Right round', () => {
    const run = started('general', false, { direction: 'rtl' })
    run.key('ArrowLeft')
    run.key('ArrowLeft')
    run.key('ArrowRight')
    expect(chosenIn(run.effects)).toEqual(['privacy', 'about', 'privacy'])
    const down = started('general', true, { direction: 'rtl' })
    down.key('ArrowDown')
    expect(chosenIn(down.effects)).toEqual(['privacy'])
  })

  test('with manual activation, moves only move focus; Enter, Space and a press select', () => {
    const run = started('general', false, { manual: true })
    run.key('ArrowRight')
    run.key('End')
    expect(run.view().focus).toEqual({ item: 'about', part: 'tab' })
    expect(chosenIn(run.effects)).toEqual([])
    run.key('Enter')
    run.key('Home')
    run.key(' ')
    run.press('privacy')
    expect(chosenIn(run.effects)).toEqual(['about', 'general', 'privacy'])
  })

  test('Enter and Space with automatic activation select nothing new', () => {
    const run = started('general', false)
    run.key('Enter')
    run.key(' ')
    expect(run.effects).toEqual([])
  })

  test('where tabs can be removed, Delete asks the app, moving to the tab after (before, for the last)', () => {
    const run = started('privacy', false, { removable: true })
    run.key('Delete')
    expect(run.view().focus).toEqual({ item: 'about', part: 'tab' })
    expect(run.effects.at(-1)).toEqual({ item: 'privacy', type: 'remove' })
    run.key('Delete')
    expect(run.view().focus).toEqual({ item: 'privacy', part: 'tab' })
    expect(run.effects.at(-1)).toEqual({ item: 'about', type: 'remove' })
    const kept = started('privacy', false)
    kept.key('Delete')
    expect(kept.effects).toEqual([])
  })

  test('where tabs can be removed, each holds a close control hidden from assistive technology, its icon textless', () => {
    const view = started('general', false, { removable: true }).view()
    const [close] = partsIn(partsIn(partsIn(view.root)[0])[1])
    expect(close).toMatchObject({ aria: { hidden: true }, id: 'close', item: 'privacy' })
    expect(partsIn(close)).toEqual([expect.objectContaining({ content: [], id: 'close-icon', item: 'privacy' })])
    expect(partsIn(partsIn(partsIn(started('general', false).view().root)[0])[1])).toEqual([])
    const drawn = started('general', false, { closeContent: true, removable: true }).view()
    const [own] = partsIn(partsIn(partsIn(drawn.root)[0])[1])
    expect(own?.content).toEqual([{ collection: 'closes', item: 'privacy' }])
  })

  test('a press on a close control asks to remove its tab, leaving focus and the selection where they are', () => {
    const run = started('general', false, { removable: true })
    run.press('privacy', 'close')
    expect(run.effects).toEqual([{ item: 'privacy', type: 'remove' }])
    expect(run.view().focus).toEqual({ item: 'general', part: 'tab' })
  })

  test('closing the tab selected while another is active selects the one after it (before it, for the last)', () => {
    const run = started('general', false, { manual: true, removable: true })
    run.key('ArrowRight')
    run.press('general', 'close')
    expect(chosenIn(run.effects)).toEqual(['privacy'])
    expect(run.effects.at(-1)).toEqual({ item: 'general', type: 'remove' })
    expect(run.view().focus).toEqual({ item: 'privacy', part: 'tab' })
  })

  test('where tabs can be reordered, Ctrl+Shift with Page Down and Up moves the tab active, held until settled', () => {
    const run = started('privacy', false, { reorderable: true })
    run.key('PageDown', true)
    expect(tabsIn(run.view())).toEqual(['general', 'about', 'privacy'])
    expect(run.view().focus).toEqual({ item: 'privacy', part: 'tab' })
    expect(run.effects.at(-1)).toEqual({
      message: 'moved',
      type: 'announce',
      values: { after: true, item: 'privacy', target: 'about' },
    })
    run.key('PageDown', true)
    run.key('PageUp', true)
    run.key('PageUp', true)
    expect(movesIn(run.effects)).toEqual([
      ['privacy', 'about', true],
      ['privacy', 'about', false],
      ['privacy', 'general', false],
    ])
    expect(tabsIn(run.view())).toEqual(['privacy', 'general', 'about'])
    expect(chosenIn(run.effects)).toEqual([])
    run.input({ id: 3, type: 'rejected', value: 'order' })
    expect(tabsIn(run.view())).toEqual(['general', 'privacy', 'about'])
  })

  test('Ctrl+Shift with Home and End moves the tab active to an end', () => {
    const run = started('privacy', false, { reorderable: true })
    run.key('End', true)
    expect(tabsIn(run.view())).toEqual(['general', 'about', 'privacy'])
    run.key('Home', true)
    expect(tabsIn(run.view())).toEqual(['privacy', 'general', 'about'])
    run.key('Home', true)
    expect(movesIn(run.effects)).toEqual([
      ['privacy', 'about', true],
      ['privacy', 'general', false],
    ])
  })

  test('reordering keys name places in the order, the same down the page and right to left', () => {
    const down = started('general', true, { reorderable: true })
    down.key('PageDown', true)
    const rtl = started('general', false, { direction: 'rtl', reorderable: true })
    rtl.key('PageDown', true)
    rtl.key('PageUp', true)
    expect([movesIn(down.effects), movesIn(rtl.effects)]).toEqual([
      [['general', 'privacy', true]],
      [
        ['general', 'privacy', true],
        ['general', 'privacy', false],
      ],
    ])
  })

  test('where tabs cannot be reordered, Ctrl+Shift with Page Down, Page Up, Home and End does nothing', () => {
    const run = started('privacy', false)
    for (const pressed of ['PageDown', 'PageUp', 'Home', 'End']) {
      run.key(pressed, true)
    }
    expect(run.effects).toEqual([])
  })

  test('the tab selected while the app has chosen none stays the same tab as tabs are reordered', () => {
    const run = started(null, false, { reorderable: true })
    run.key('End', true)
    expect(tabsIn(run.view())).toEqual(['privacy', 'about', 'general'])
    expect(partsIn(run.view().root)[1]?.aria['labelledby']).toEqual({ item: 'general', part: 'tab' })
    expect(chosenIn(run.effects)).toEqual([])
  })

  test('a tab measured and dragged follows the pointer, landing past each tab whose middle it passes, which moves aside', () => {
    const run = started('general', false, { reorderable: true })
    for (const [item, width] of /** @type {const} */ ([
      ['general', 100],
      ['privacy', 60],
      ['about', 80],
    ])) {
      run.input({ height: 30, item, part: 'tab', type: 'measured', width })
    }
    /** @type {() => readonly unknown[]} */
    const shifts = () => partsIn(partsIn(run.view().root)[0]).map((tab) => tab.geometry?.translate?.x ?? 0)
    run.point('down', 'general', 'tab', { x: 10, y: 5 })
    run.point('move', 'general', 'tab', { x: 12, y: 5 })
    expect(shifts()).toEqual([0, 0, 0])
    run.point('move', 'general', 'tab', { x: 30, y: 5 })
    expect(shifts()).toEqual([20, 0, 0])
    run.point('move', 'privacy', 'tab', { x: 80, y: 5 })
    expect(shifts()).toEqual([70, -100, 0])
    expect(partsIn(partsIn(run.view().root)[0]).map((tab) => tab.states['over'])).toEqual([false, true, false])
    run.point('up', 'privacy', 'tab', { x: 80, y: 5 })
    expect(movesIn(run.effects)).toEqual([['general', 'privacy', true]])
    expect(shifts()).toEqual([0, 0, 0])
    const rtl = started('about', false, { direction: 'rtl', reorderable: true })
    for (const item of PAGES) {
      rtl.input({ height: 30, item, part: 'tab', type: 'measured', width: 50 })
    }
    rtl.point('down', 'about', 'tab', { x: 0, y: 0 })
    rtl.point('move', 'about', 'tab', { x: 80, y: 0 })
    rtl.point('up', 'about', 'tab', { x: 80, y: 0 })
    expect(movesIn(rtl.effects)).toEqual([['about', 'general', false]])
  })

  test('a tab dragged onto another takes its place, its release selecting nothing', () => {
    const run = started('general', false, { reorderable: true })
    run.point('down', 'general')
    run.point('move', 'privacy')
    run.point('move', 'about')
    const [tablist] = partsIn(run.view().root)
    expect(tablist?.states['dragging']).toBe(true)
    expect(partsIn(tablist).map((tab) => [tab.states['dragged'], tab.states['over']])).toEqual([
      [true, false],
      [false, false],
      [false, true],
    ])
    run.point('up', 'about')
    expect(tabsIn(run.view())).toEqual(['privacy', 'about', 'general'])
    expect(run.effects.slice(0, 2)).toEqual([
      { pointer: 1, type: 'setPointerCapture' },
      { pointer: 1, type: 'suppressActivation' },
    ])
    run.point('down', 'about')
    run.point('move', 'privacy')
    run.point('up', 'privacy')
    expect(movesIn(run.effects)).toEqual([
      ['general', 'about', true],
      ['about', 'privacy', false],
    ])
    expect(chosenIn(run.effects)).toEqual([])
  })

  test('a drag back onto its own tab, out of the tablist, or canceled moves nothing', () => {
    const run = started('general', false, { reorderable: true })
    run.point('down', 'general')
    run.point('move', 'about')
    run.point('move', 'general')
    run.point('up', 'general')
    run.point('down', 'general')
    run.point('move', 'about')
    run.point('move', null, null)
    run.point('up', null, null)
    run.point('down', 'general')
    run.point('move', 'about')
    run.point('cancel', 'about')
    expect(movesIn(run.effects)).toEqual([])
    run.press('about')
    expect(chosenIn(run.effects)).toEqual(['about'])
    const fixed = started('general', false)
    fixed.point('down', 'general')
    fixed.point('move', 'about')
    fixed.point('up', 'about')
    expect(movesIn(fixed.effects)).toEqual([])
  })

  test('the Neighbor wraps at the ends, and from no tab stops at an edge', () => {
    const indexed = indexItems(PAGES)
    expect(tabsNeighbor(indexed, 'about', 1)).toBe('general')
    expect(tabsNeighbor(indexed, 'general', -1)).toBe('about')
    expect(tabsNeighbor(indexed, null, 1)).toBe('general')
    expect(tabsNeighbor(indexed, null, -1)).toBe('about')
    expect(tabsNeighbor(indexItems([]), null, 1)).toBe(null)
  })

  test('the Neighbor counts a disabled tab as any other, wrapping', () => {
    const indexed = indexOptions([
      { disabled: true, id: 'a', label: 'a' },
      { disabled: false, id: 'b', label: 'b' },
      { disabled: true, id: 'c', label: 'c' },
    ])
    expect(tabsNeighbor(indexed, 'b', 1)).toBe('c')
    expect(tabsNeighbor(indexed, 'c', 1)).toBe('a')
    expect(tabsNeighbor(indexed, 'a', -1)).toBe('c')
    expect(tabsNeighbor(indexed, null, 1)).toBe('a')
    expect(tabsNeighbor(indexOptions([{ disabled: true, id: 'a', label: 'a' }]), null, 1)).toBe('a')
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf('general', false, { container: 'left', removable: true, reorderable: true })
    const commands = /** @type {const} */ ([
      'next',
      'previous',
      'first',
      'last',
      'activate',
      'pick',
      'remove',
      'moveNext',
      'movePrevious',
      'moveFirst',
      'moveLast',
      'moveNextGroup',
      'movePreviousGroup',
    ])
    checkPure(
      indexedTabs,
      () => indexedTabs.init(params),
      (draw) => {
        const inputs = /** @type {readonly TabsInput<IndexedItems>[]} */ ([
          { command: pick(draw, commands), item: pick(draw, [null, ...PAGES]), now: 0, text: '', type: 'command' },
          { part: pick(draw, [null, { item: 'about', part: 'tab' }]), type: 'focused' },
          { items: PAGES.filter(() => below(draw, 3) === 0).slice(0, 1), type: 'selected' },
          {
            params: paramsOf('general', false, { manual: below(draw, 2) === 0, reorderable: below(draw, 2) === 0 }),
            type: 'params',
          },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: pick(draw, /** @type {const} */ (['selection', 'order'])),
          },
          {
            alt: false,
            button: 0,
            ctrl: false,
            item: pick(draw, [null, ...PAGES]),
            kind: 'mouse',
            meta: false,
            now: 0,
            part: pick(draw, [null, 'tab', 'close']),
            phase: pick(draw, /** @type {const} */ (['down', 'move', 'up', 'cancel'])),
            pointer: 1,
            shift: false,
            type: 'pointer',
            x: below(draw, 200),
            y: below(draw, 60),
          },
          {
            session: pick(draw, [
              null,
              FROM_RIGHT,
              { ...FROM_RIGHT, over: { after: below(draw, 2) === 0, container: 'left', target: 'about' } },
            ]),
            type: 'session',
          },
          {
            box: { height: 30, width: 50, x: 50, y: 0 },
            item: pick(draw, [null, ...PAGES]),
            part: pick(draw, [null, 'tab', 'tablist']),
            type: 'dragPointer',
            x: below(draw, 200),
            y: below(draw, 60),
          },
          {
            transfer: {
              after: below(draw, 2) === 0,
              disabled: false,
              focus: below(draw, 2) === 0,
              from: pick(draw, ['left', 'right']),
              id: 1 + below(draw, 4),
              item: pick(draw, ['news', ...PAGES]),
              label: 'News',
              target: pick(draw, [null, ...PAGES]),
              to: pick(draw, ['left', 'right']),
              type: 'transfer',
            },
            type: 'transferred',
          },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: indexedTabs.active(state),
        value: indexedTabs.value(state),
        view: indexedTabs.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})

describe('the tabs in a drag shared with other tablists', () => {
  test('a tab dragged says it began, with its label and size, then where it would land, and out of the tablist follows the pointer', () => {
    const run = shared('general')
    const tabs = () => partsIn(partsIn(run.view().root)[0])
    run.point('down', 'general', 'tab', { x: 10, y: 5 })
    run.point('move', 'general', 'tab', { x: 12, y: 5 })
    expect(saidIn(run.effects)).toEqual([])
    run.point('move', 'privacy', 'tab', { x: 70, y: 5 })
    expect(saidIn(run.effects)).toEqual([
      {
        container: 'left',
        disabled: false,
        item: 'general',
        label: 'general',
        size: { height: 30, width: 50 },
        type: 'start',
      },
      { after: true, container: 'left', target: 'privacy', type: 'over' },
    ])
    run.input({ session: OWN, type: 'session' })
    run.point('move', 'general', 'tab', { x: 90, y: 80 })
    const said = saidIn(run.effects).length
    run.input({ box: null, item: null, part: null, type: 'dragPointer', x: 90, y: 80 })
    run.input({ box: null, item: null, part: null, type: 'dragPointer', x: 92, y: 80 })
    expect(saidIn(run.effects).slice(said)).toEqual([{ container: 'left', type: 'out' }])
    expect(tabs().map((tab) => tab.geometry?.translate ?? null)).toEqual([
      { x: 80, y: 75 },
      { x: -50, y: 0 },
      { x: -50, y: 0 },
    ])
    run.point('up', 'general', 'tab', { x: 90, y: 80 })
    expect(saidIn(run.effects).at(-1)).toEqual({ container: 'left', type: 'drop' })
    expect(run.effects).toContainEqual({ pointer: 1, type: 'suppressActivation' })
    expect(movesIn(run.effects)).toEqual([])
    expect(tabsIn(run.view())).toEqual(PAGES)
  })

  test('a drag dropped back in its own tablist reorders it, and says it was let go', () => {
    const run = shared('general')
    run.point('down', 'general', 'tab', { x: 10, y: 5 })
    run.point('move', 'general', 'tab', { x: 10, y: 80 })
    run.input({ session: OWN, type: 'session' })
    run.input({ box: null, item: null, part: null, type: 'dragPointer', x: 10, y: 80 })
    run.point('move', 'general', 'tab', { x: 120, y: 5 })
    run.input({ box: null, item: 'about', part: 'tab', type: 'dragPointer', x: 120, y: 5 })
    run.point('up', 'general', 'tab', { x: 120, y: 5 })
    expect(saidIn(run.effects)).toMatchObject([
      { type: 'start' },
      { type: 'over' },
      { type: 'out' },
      { after: true, target: 'about', type: 'over' },
      { type: 'drop' },
    ])
    expect(movesIn(run.effects)).toEqual([['general', 'about', true]])
  })

  test('a drag called off says so', () => {
    const run = shared('general')
    run.point('down', 'general', 'tab', { x: 10, y: 5 })
    run.point('move', null, null, { x: 10, y: 80 })
    run.point('cancel', null, null, { x: 10, y: 80 })
    expect(saidIn(run.effects).at(-1)).toEqual({ container: 'left', type: 'end' })
    expect(movesIn(run.effects)).toEqual([])
  })

  test('a tab from another tablist over them: the tab under the pointer and the side of its middle say where it would land, and the tabs from there move aside', () => {
    const run = shared('general')
    /** @type {(over: Readonly<{ after: boolean, target: ItemId | null }> | null) => void} */
    const told = (over) => {
      run.input({
        session: { ...FROM_RIGHT, over: over === null ? null : { ...over, container: 'left' } },
        type: 'session',
      })
    }
    told(null)
    const box = { height: 30, width: 50, x: 50, y: 0 }
    run.input({ box, item: 'privacy', part: 'tab', type: 'dragPointer', x: 60, y: 5 })
    told({ after: false, target: 'privacy' })
    const [tablist] = partsIn(run.view().root)
    expect(tablist?.states['receiving']).toBe(true)
    expect(partsIn(tablist).map((tab) => [tab.geometry?.translate?.x ?? 0, tab.states['over']])).toEqual([
      [0, false],
      [40, true],
      [40, false],
    ])
    run.input({ box, item: 'privacy', part: 'tab', type: 'dragPointer', x: 62, y: 5 })
    run.input({ box, item: 'privacy', part: 'tab', type: 'dragPointer', x: 90, y: 5 })
    told({ after: true, target: 'privacy' })
    expect(partsIn(partsIn(run.view().root)[0]).map((tab) => tab.geometry?.translate?.x ?? 0)).toEqual([0, 0, 40])
    run.input({ box: null, item: null, part: 'tablist', type: 'dragPointer', x: 400, y: 5 })
    told({ after: true, target: 'about' })
    run.input({ box: null, item: null, part: null, type: 'dragPointer', x: 400, y: 80 })
    expect(saidIn(run.effects)).toEqual([
      { after: false, container: 'left', target: 'privacy', type: 'over' },
      { after: true, container: 'left', target: 'privacy', type: 'over' },
      { after: true, container: 'left', target: 'about', type: 'over' },
      { container: 'left', type: 'out' },
    ])
    told(null)
    run.input({ box: null, item: null, part: null, type: 'dragPointer', x: 400, y: 90 })
    expect(saidIn(run.effects)).toHaveLength(4)
    const after = partsIn(run.view().root)
    expect(after[0]?.states['receiving']).toBe(false)
    expect(partsIn(after[0]).map((tab) => tab.geometry)).toEqual([null, null, null])
  })

  test('over a tablist running right to left, the side of the middle is turned round; down the page, it is the height', () => {
    const rtl = started('general', false, { container: 'left', direction: 'rtl', reorderable: true })
    rtl.input({ session: FROM_RIGHT, type: 'session' })
    rtl.input({
      box: { height: 30, width: 50, x: 50, y: 0 },
      item: 'privacy',
      part: 'tab',
      type: 'dragPointer',
      x: 60,
      y: 5,
    })
    const down = started('general', true, { container: 'left', reorderable: true })
    down.input({ session: FROM_RIGHT, type: 'session' })
    down.input({
      box: { height: 30, width: 50, x: 0, y: 30 },
      item: 'privacy',
      part: 'tab',
      type: 'dragPointer',
      x: 45,
      y: 35,
    })
    expect([...saidIn(rtl.effects), ...saidIn(down.effects)]).toEqual([
      { after: true, container: 'left', target: 'privacy', type: 'over' },
      { after: false, container: 'left', target: 'privacy', type: 'over' },
    ])
  })

  test('a tablist a drag began in, with no drag of its own under way, takes nothing from the pointer', () => {
    const run = shared('general')
    run.input({ session: { ...FROM_RIGHT, from: 'left' }, type: 'session' })
    run.input({ box: null, item: null, part: 'tablist', type: 'dragPointer', x: 400, y: 5 })
    expect(saidIn(run.effects)).toEqual([])
  })

  test('a tab moved out goes as a side of the move, the selection moving off it; one moved in comes as one, selected', () => {
    const run = shared('privacy')
    const move = /** @type {const} */ ({
      after: true,
      disabled: false,
      focus: false,
      id: 7,
      label: 'Privacy',
      type: 'transfer',
    })
    run.input({ transfer: { ...move, from: 'left', item: 'privacy', target: 'x', to: 'right' }, type: 'transferred' })
    expect(sidesIn(run.effects)).toEqual([[{ item: 'privacy', type: 'leave' }, 7]])
    expect(tabsIn(run.view())).toEqual(['general', 'about'])
    expect(chosenIn(run.effects)).toEqual(['about'])
    run.input({
      transfer: { ...move, from: 'right', id: 8, item: 'news', label: 'News', target: 'general', to: 'left' },
      type: 'transferred',
    })
    expect(sidesIn(run.effects).at(-1)).toEqual([
      { after: true, disabled: false, item: 'news', label: 'News', target: 'general', type: 'enter' },
      8,
    ])
    expect(tabsIn(run.view())).toEqual(['general', 'news', 'about'])
    expect(chosenIn(run.effects).at(-1)).toBe('news')
    run.input({
      transfer: { ...move, from: 'right', id: 9, item: 'x', target: null, to: 'middle' },
      type: 'transferred',
    })
    expect(sidesIn(run.effects)).toHaveLength(2)
  })

  test('a tab moved in by a key takes focus, and one moved out by one takes it out of the tablist', () => {
    const run = shared('general')
    const move = /** @type {const} */ ({ after: true, disabled: false, focus: true, label: 'News', type: 'transfer' })
    run.input({
      transfer: { ...move, from: 'right', id: 1, item: 'news', target: null, to: 'left' },
      type: 'transferred',
    })
    expect(run.view().focus).toEqual({ item: 'news', part: 'tab' })
    run.input({
      transfer: { ...move, from: 'left', id: 2, item: 'news', target: null, to: 'right' },
      type: 'transferred',
    })
    expect(run.view().focus).toBeNull()
  })

  test('moving to the next group or the one before says so of the tab focused; out of a shared drag they do nothing', () => {
    const run = shared('general')
    run.input({ command: 'moveNextGroup', item: null, now: 0, text: '', type: 'command' })
    run.input({ command: 'movePreviousGroup', item: null, now: 0, text: '', type: 'command' })
    expect(saidIn(run.effects)).toEqual([
      { container: 'left', disabled: false, item: 'general', label: 'general', type: 'send', way: 1 },
      { container: 'left', disabled: false, item: 'general', label: 'general', type: 'send', way: -1 },
    ])
    for (const more of [
      { container: null, reorderable: true },
      { container: 'left', reorderable: false },
    ]) {
      const alone = started('general', false, more)
      alone.input({ command: 'moveNextGroup', item: null, now: 0, text: '', type: 'command' })
      alone.point('down', 'general', 'tab', { x: 10, y: 5 })
      alone.point('move', null, null, { x: 10, y: 80 })
      expect(saidIn(alone.effects)).toEqual([])
    }
  })
})
