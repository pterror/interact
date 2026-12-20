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
 *   key: (pressed: string, alt?: boolean) => void,
 *   press: (item: ItemId, part?: string) => void,
 *   point: (phase: 'down' | 'move' | 'up' | 'cancel', item: ItemId | null, part?: string | null) => void,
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
  /** @type {(pressed: string, alt?: boolean) => void} */
  const key = (pressed, alt = false) => {
    const base = {
      alt,
      code: pressed === ' ' ? 'Space' : pressed,
      ctrl: false,
      key: pressed,
      meta: false,
      now: 0,
      repeat: false,
      shift: false,
    }
    run.input({ ...base, type: 'keyDown' })
    run.input({ ...base, type: 'keyUp' })
  }
  /** @type {(phase: 'down' | 'move' | 'up' | 'cancel', item: ItemId | null, part?: string | null) => void} */
  const point = (phase, item, part = 'tab') => {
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
      x: 0,
      y: 0,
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

  test('where tabs can be removed, each holds a close control hidden from assistive technology', () => {
    const view = started('general', false, { removable: true }).view()
    const [close] = partsIn(partsIn(partsIn(view.root)[0])[1])
    expect(close).toMatchObject({ aria: { hidden: true }, content: [{ text: '×' }], id: 'close', item: 'privacy' })
    expect(partsIn(partsIn(partsIn(started('general', false).view().root)[0])[1])).toEqual([])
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

  test('where tabs can be reordered, Alt with Right and Left moves the tab active, held until the app settles', () => {
    const run = started('privacy', false, { reorderable: true })
    run.key('ArrowRight', true)
    expect(tabsIn(run.view())).toEqual(['general', 'about', 'privacy'])
    expect(run.view().focus).toEqual({ item: 'privacy', part: 'tab' })
    expect(run.effects.at(-1)).toEqual({
      message: 'moved',
      type: 'announce',
      values: { after: true, item: 'privacy', target: 'about' },
    })
    run.key('ArrowRight', true)
    run.key('ArrowLeft', true)
    run.key('ArrowLeft', true)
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

  test('Alt with Home and End moves the tab active to an end', () => {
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

  test('reordering follows the tablist: Alt with Down and Up down the page, Left and Right turned round in rtl', () => {
    const down = started('general', true, { reorderable: true })
    down.key('ArrowDown', true)
    down.key('ArrowRight', true)
    expect(movesIn(down.effects)).toEqual([['general', 'privacy', true]])
    const rtl = started('general', false, { direction: 'rtl', reorderable: true })
    rtl.key('ArrowLeft', true)
    rtl.key('ArrowRight', true)
    expect(movesIn(rtl.effects)).toEqual([
      ['general', 'privacy', true],
      ['general', 'privacy', false],
    ])
  })

  test('where tabs cannot be reordered, Alt with the arrows, Home and End does nothing', () => {
    const run = started('privacy', false)
    for (const pressed of ['ArrowRight', 'ArrowLeft', 'Home', 'End']) {
      run.key(pressed, true)
    }
    expect(run.effects).toEqual([])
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
    expect(run.effects[0]).toEqual({ pointer: 1, type: 'suppressActivation' })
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
    const params = paramsOf('general', false, { removable: true, reorderable: true })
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
            x: 0,
            y: 0,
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
