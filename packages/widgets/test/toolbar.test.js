import { describe, expect, test } from 'bun:test'

import { indexItems, indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedToolbar } from '../src/indexed-toolbar.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { toolbarBindings, toolbarSyntax } from '../src/toolbar-bindings.js'
import { toolbarNeighbor } from '../src/toolbar-neighbor.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ToolbarInput, ToolbarParams } from '../src/toolbar.js' */

const TOOLS = ['bold', 'italic', 'cut', 'copy']

/**
 * @param {Partial<ToolbarParams<IndexedItems>>} more - What differs from a left-to-right toolbar of the tools, bold and
 *   italic toggling, nothing pressed
 * @returns {ToolbarParams<IndexedItems>} The toolbar
 */
function paramsOf(more = {}) {
  return {
    collection: indexItems(TOOLS),
    count: TOOLS.length,
    direction: 'ltr',
    label: 'Format',
    pressed: [],
    toggles: ['bold', 'italic'],
    vertical: false,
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
 * A toolbar run with its bindings, focus on its first button
 * @param {Partial<ToolbarParams<IndexedItems>>} more - What differs
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string) => void,
 *   down: (pressed: string) => void,
 *   press: (item: ItemId) => void,
 *   focus: (item: ItemId | null) => void,
 *   send: (input: ToolbarInput<IndexedItems>) => void,
 * }>} The run
 */
function started(more = {}) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...toolbarSyntax, mac: false },
    tables: [toolbarBindings],
  })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params: paramsOf(more),
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: indexedToolbar,
  })
  /** @type {(item: ItemId | null) => void} */
  const focus = (item) => {
    run.input({ part: item === null ? null : { item, part: 'item' }, type: 'focused' })
  }
  focus('bold')
  /** @type {(pressed: string, type: 'keyDown' | 'keyUp') => void} */
  const send = (pressed, type) => {
    const code = pressed === ' ' ? 'Space' : pressed
    run.input({ alt: false, code, ctrl: false, key: pressed, meta: false, now: 0, repeat: false, shift: false, type })
  }
  /** @type {(item: ItemId) => void} */
  const press = (item) => {
    const base = { alt: false, button: 0, ctrl: false, item, kind: 'mouse', meta: false, now: 0, part: 'item' }
    run.input({ ...base, phase: 'down', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
    run.input({ ...base, phase: 'up', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
  }
  return {
    down: (pressed) => {
      send(pressed, 'keyDown')
    },
    effects,
    focus,
    key: (pressed) => {
      send(pressed, 'keyDown')
      send(pressed, 'keyUp')
    },
    press,
    send: run.send,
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
 * @param {View} view - The toolbar's view
 * @returns {ItemId | null} The button with focus
 */
function focusedIn(view) {
  return view.focus?.item ?? null
}

describe('the toolbar', () => {
  test('is a toolbar of buttons, named and oriented, the first in the tab order and the rest not', () => {
    const [state] = indexedToolbar.init(paramsOf())
    const { focus, root } = indexedToolbar.view(state, paramsOf())
    expect(root.role).toBe('toolbar')
    expect(root.aria).toEqual({ label: 'Format', orientation: 'horizontal' })
    const buttons = partsIn(root)
    expect(buttons.map((button) => button.role)).toEqual(['button', 'button', 'button', 'button'])
    expect(buttons.map((button) => button.tabindex)).toEqual([0, -1, -1, -1])
    expect(buttons.map((button) => button.content)).toEqual(TOOLS.map((item) => [{ collection: 'items', item }]))
    expect(focus).toBe(null)
  })

  test('toggle buttons say whether they are pressed; plain buttons carry no aria-pressed', () => {
    const params = paramsOf({ pressed: ['italic'] })
    const [state] = indexedToolbar.init(params)
    const buttons = partsIn(indexedToolbar.view(state, params).root)
    expect(buttons.map((button) => button.aria['pressed'])).toEqual([false, true, null, null])
    expect(buttons.map((button) => button.states['pressed'])).toEqual([false, true, false, false])
  })

  test('Right and Left move focus, wrapping at the ends, the button with focus the one in the tab order', () => {
    const run = started()
    run.key('ArrowRight')
    expect(focusedIn(run.view())).toBe('italic')
    expect(partsIn(run.view().root).map((button) => button.tabindex)).toEqual([-1, 0, -1, -1])
    run.key('ArrowLeft')
    run.key('ArrowLeft')
    expect(focusedIn(run.view())).toBe('copy')
    run.key('ArrowRight')
    expect(focusedIn(run.view())).toBe('bold')
  })

  test('Home and End go to the first and the last button', () => {
    const run = started()
    run.key('End')
    expect(focusedIn(run.view())).toBe('copy')
    run.key('Home')
    expect(focusedIn(run.view())).toBe('bold')
  })

  test('a toolbar down the page moves with Down and Up, and says it runs vertically', () => {
    const run = started({ vertical: true })
    expect(run.view().root.aria['orientation']).toBe('vertical')
    run.key('ArrowRight')
    expect(focusedIn(run.view())).toBe('bold')
    run.key('ArrowDown')
    expect(focusedIn(run.view())).toBe('italic')
    run.key('ArrowUp')
    expect(focusedIn(run.view())).toBe('bold')
  })

  test('written right to left, a toolbar across the page turns Left and Right round', () => {
    const run = started({ direction: 'rtl' })
    run.key('ArrowLeft')
    expect(focusedIn(run.view())).toBe('italic')
    run.key('ArrowRight')
    expect(focusedIn(run.view())).toBe('bold')
  })

  test('Enter and Space flip a toggle button, told to the app, and press a plain one, the `press` event', () => {
    const run = started()
    run.key('Enter')
    expect(partsIn(run.view().root)[0]?.aria['pressed']).toBe(true)
    run.key(' ')
    expect(partsIn(run.view().root)[0]?.aria['pressed']).toBe(false)
    run.key('End')
    run.key(' ')
    expect(run.effects).toEqual([
      { id: 1, op: { items: ['bold'], type: 'add' }, type: 'change', value: 'selection' },
      { id: 2, op: { items: ['bold'], type: 'remove' }, type: 'change', value: 'selection' },
      { item: 'copy', type: 'press' },
    ])
  })

  test('Space presses as it comes up, not as it goes down', () => {
    const run = started()
    run.key('End')
    run.down(' ')
    expect(run.effects).toEqual([])
  })

  test('a change the app refuses is undone; the app’s own value shows', () => {
    const run = started()
    run.key('Enter')
    run.send({ id: 1, type: 'rejected', value: 'selection' })
    expect(partsIn(run.view().root)[0]?.aria['pressed']).toBe(false)
    run.send({ items: ['italic'], type: 'selected' })
    expect(partsIn(run.view().root)[1]?.aria['pressed']).toBe(true)
  })

  test('a press on a button makes it active and presses it', () => {
    const run = started()
    run.press('cut')
    expect(focusedIn(run.view())).toBe('cut')
    expect(run.effects).toEqual([{ item: 'cut', type: 'press' }])
  })

  test('focus moved onto a button by the platform makes it the one in the tab order', () => {
    const run = started()
    run.focus('copy')
    expect(focusedIn(run.view())).toBe('copy')
    run.focus(null)
    expect(run.view().focus).toBe(null)
    expect(partsIn(run.view().root).map((button) => button.tabindex)).toEqual([-1, -1, -1, 0])
  })

  test('a disabled button is moved to like the rest, says so, and presses do nothing', () => {
    const collection = indexOptions(TOOLS.map((id) => ({ disabled: id === 'italic', id, label: id })))
    const run = started({ collection })
    run.key('ArrowRight')
    expect(focusedIn(run.view())).toBe('italic')
    const italic = partsIn(run.view().root)[1]
    expect([italic?.aria['disabled'], italic?.states['disabled']]).toEqual([true, true])
    run.key('Enter')
    run.press('italic')
    expect(run.effects).toEqual([])
  })

  test('the Neighbor wraps at the ends, goes round on a long move, and from no button stops at an edge', () => {
    const indexed = indexItems(TOOLS)
    expect(toolbarNeighbor(indexed, 'copy', 1)).toBe('bold')
    expect(toolbarNeighbor(indexed, 'bold', -1)).toBe('copy')
    expect(toolbarNeighbor(indexed, 'italic', 6)).toBe('copy')
    expect(toolbarNeighbor(indexed, null, 1)).toBe('bold')
    expect(toolbarNeighbor(indexed, null, -1)).toBe('copy')
    expect(toolbarNeighbor(indexed, null, 9)).toBe('copy')
    expect(toolbarNeighbor(indexItems([]), null, 1)).toBe(null)
  })

  test('C2: step, view and readers are pure', () => {
    checkPure(
      indexedToolbar,
      () => indexedToolbar.init(paramsOf()),
      (draw) => {
        const commands = /** @type {const} */ (['next', 'previous', 'first', 'last', 'press', 'pick', 'arm'])
        const inputs = /** @type {readonly ToolbarInput<IndexedItems>[]} */ ([
          { command: pick(draw, commands), item: pick(draw, [null, ...TOOLS]), now: 0, text: '', type: 'command' },
          { part: pick(draw, [null, { item: pick(draw, TOOLS), part: 'item' }]), type: 'focused' },
          { items: TOOLS.filter(() => below(draw, 3) === 0), type: 'selected' },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'selection',
          },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: indexedToolbar.active(state),
        pressed: indexedToolbar.pressed(state),
        view: indexedToolbar.view(state, paramsOf()),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
