import { describe, expect, test } from 'bun:test'

import { indexItems, indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedToolbar } from '../src/indexed-toolbar.js'
import { indexedMenus } from '../src/menu-parts.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { toolbarSyntax, toolbarTables } from '../src/toolbar-bindings.js'
import { toolbarNeighbor } from '../src/toolbar-neighbor.js'

/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { IndexedMenu } from '../src/indexed-menu.js' */
/** @import { ToolbarInput, ToolbarParams } from '../src/toolbar.js' */

const TOOLS = ['bold', 'italic', 'cut', 'copy']

/** A toolbar with a disclosure button and two menu buttons, the second's menu a checkbox item and a submenu */
const MORE = ['find', 'insert', 'view']

const MENUS = indexedMenus([], {
  itemKinds: { wrap: 'checkbox' },
  itemLabels: {
    image: 'Image',
    link: 'Link',
    table: 'Table',
    wrap: 'Wrap',
    zoom: 'Zoom',
    zoomIn: 'In',
    zoomOut: 'Out',
  },
  submenus: { insert: ['image', 'link', 'table'], view: ['wrap', 'zoom'], zoom: ['zoomIn', 'zoomOut'] },
})

/**
 * @param {Partial<ToolbarParams<IndexedItems, IndexedMenu>>} more - What differs from a left-to-right toolbar of the
 *   tools, bold and italic toggling, nothing pressed
 * @returns {ToolbarParams<IndexedItems, IndexedMenu>} The toolbar
 */
function paramsOf(more = {}) {
  return {
    checked: [],
    collection: indexItems(TOOLS),
    controls: {},
    count: TOOLS.length,
    direction: 'ltr',
    disclosures: [],
    expanded: [],
    label: 'Format',
    menus: indexedMenus([], {}),
    pause: 500,
    pressed: [],
    toggles: ['bold', 'italic'],
    vertical: false,
    ...more,
  }
}

/**
 * @param {Partial<ToolbarParams<IndexedItems, IndexedMenu>>} more - What differs besides
 * @returns {Partial<ToolbarParams<IndexedItems, IndexedMenu>>} The tools with a disclosure button `find`, controlling
 *   the element `find-panel`, and the menu buttons `insert` and `view`
 */
function withMore(more = {}) {
  const tools = [...TOOLS, ...MORE]
  return {
    collection: indexItems(tools),
    controls: { find: 'find-panel' },
    count: tools.length,
    disclosures: ['find'],
    menus: MENUS,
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
 * @param {Partial<ToolbarParams<IndexedItems, IndexedMenu>>} more - What differs
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string) => void,
 *   down: (pressed: string) => void,
 *   press: (item: ItemId) => void,
 *   click: (part: string | null, item: ItemId | null) => void,
 *   focus: (item: ItemId | null) => void,
 *   send: (input: ToolbarInput<IndexedItems, IndexedMenu>) => void,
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
    tables: toolbarTables,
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
  /** @type {(part: string | null, item: ItemId | null) => void} */
  const click = (at, item) => {
    const base = { alt: false, button: 0, ctrl: false, item, kind: 'mouse', meta: false, now: 0, part: at }
    run.input({ ...base, phase: 'down', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
    run.input({ ...base, phase: 'up', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
  }
  /** @type {(item: ItemId) => void} */
  const press = (item) => {
    click('item', item)
  }
  return {
    click,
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
 * @param {Readonly<{ view: () => View }>} run - A toolbar run
 * @returns {ItemId | null} The menu button whose menu is drawn, if one is
 */
function indexedToolbarShown(run) {
  const shown = partsIn(run.view().root).find((one) => one.role === 'menu' && !one.hidden)
  return shown?.popup?.anchor?.item ?? null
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

  test('a disclosure button names what it controls and says whether it shows it; a press flips it, told to the app', () => {
    const run = started(withMore())
    run.key('End')
    run.key('ArrowLeft')
    run.key('ArrowLeft')
    expect(focusedIn(run.view())).toBe('find')
    /** @type {() => Part | undefined} */
    const find = () => partsIn(run.view().root).find((one) => one.item === 'find')
    expect(find()?.aria).toMatchObject({ controls: 'find-panel', expanded: false, haspopup: null, pressed: null })
    run.key('Enter')
    expect([find()?.aria['expanded'], find()?.states['expanded']]).toEqual([true, true])
    run.key(' ')
    expect(find()?.aria['expanded']).toBe(false)
    expect(run.effects).toEqual([
      { id: 1, op: { items: ['find'], type: 'add' }, type: 'change', value: 'expanded' },
      { id: 2, op: { items: ['find'], type: 'remove' }, type: 'change', value: 'expanded' },
    ])
  })

  test('a disclosure change the app refuses is undone; the app’s own value shows', () => {
    const run = started(withMore())
    run.press('find')
    run.send({ id: 1, type: 'rejected', value: 'expanded' })
    const find = () => partsIn(run.view().root).find((one) => one.item === 'find')
    expect(find()?.aria['expanded']).toBe(false)
    run.send({ items: ['find'], type: 'expanded' })
    expect(find()?.aria['expanded']).toBe(true)
    run.send({ id: 9, type: 'confirmed', value: 'expanded' })
    expect(find()?.aria['expanded']).toBe(true)
  })

  test('a menu button says it has a menu; Enter opens it on its first item, against the button, and Escape closes it', () => {
    const run = started(withMore())
    run.key('End')
    run.key('ArrowLeft')
    /** @type {() => readonly Part[]} */
    const parts = () => partsIn(run.view().root)
    const insert = () => parts().find((one) => one.item === 'insert')
    expect(insert()?.aria).toMatchObject({ controls: null, expanded: false, haspopup: 'menu', pressed: null })
    expect(run.view().root.states['on-menu']).toBe(true)
    run.key('Enter')
    const shown = parts().find((one) => one.role === 'menu')
    expect(shown?.popup?.anchor).toEqual({ item: 'insert', part: 'item' })
    expect(partsIn(shown).map((one) => [one.id, one.role, one.item])).toEqual([
      ['menus-item', 'menuitem', 'image'],
      ['menus-item', 'menuitem', 'link'],
      ['menus-item', 'menuitem', 'table'],
    ])
    expect(insert()?.aria).toMatchObject({ controls: { item: null, part: 'menus-menu' }, expanded: true })
    expect(run.view().focus).toEqual({ item: 'image', part: 'menus-item' })
    run.key('ArrowDown')
    expect(run.view().focus).toEqual({ item: 'link', part: 'menus-item' })
    run.key('ArrowUp')
    run.key('ArrowUp')
    expect(run.view().focus).toEqual({ item: 'table', part: 'menus-item' })
    run.key('Escape')
    expect(parts().some((one) => one.role === 'menu' && !one.hidden)).toBe(false)
    expect(run.view().focus).toEqual({ item: 'insert', part: 'item' })
    expect(insert()?.aria['expanded']).toBe(false)
  })

  test('across the page, Down and Up on a menu button open its menu on its first and its last item', () => {
    const run = started(withMore())
    run.key('End')
    run.key('ArrowLeft')
    run.key('ArrowDown')
    expect(run.view().focus).toEqual({ item: 'image', part: 'menus-item' })
    run.key('Escape')
    run.key('ArrowUp')
    expect(run.view().focus).toEqual({ item: 'table', part: 'menus-item' })
  })

  test('down the page, Down and Up move past a menu button, and Space opens it', () => {
    const run = started(withMore({ vertical: true }))
    run.key('End')
    run.key('ArrowUp')
    expect(focusedIn(run.view())).toBe('insert')
    expect(run.view().root.states['on-menu']).toBe(true)
    run.key('ArrowDown')
    expect(focusedIn(run.view())).toBe('view')
    run.key(' ')
    expect(run.view().focus).toEqual({ item: 'wrap', part: 'menus-item' })
  })

  test('an item activated is the `action` event and closes the menu; a checkbox item toggles, told as `checked`', () => {
    const run = started(withMore())
    run.key('End')
    run.key('Enter')
    run.key(' ')
    expect(run.effects).toEqual([{ id: 1, op: { items: ['wrap'], type: 'add' }, type: 'change', value: 'checked' }])
    // Space toggles as it goes down, and its coming up presses no button: the menu stays open
    expect([run.view().focus, partsIn(run.view().root).some((one) => one.role === 'menu' && !one.hidden)]).toEqual([
      { item: 'wrap', part: 'menus-item' },
      true,
    ])
    const wrap = () =>
      partsIn(partsIn(run.view().root).find((one) => one.role === 'menu')).find((one) => one.item === 'wrap')
    expect(wrap()?.aria['checked']).toBe(true)
    run.send({ id: 1, type: 'rejected', value: 'checked' })
    expect(wrap()?.aria['checked']).toBe(false)
    run.send({ items: ['wrap'], type: 'checked' })
    expect(wrap()?.aria['checked']).toBe(true)
    run.key('Escape')
    run.key('ArrowLeft')
    run.key('Enter')
    run.key('ArrowDown')
    run.key('Enter')
    expect(run.effects.at(-1)).toEqual({ item: 'link', type: 'action' })
    expect(partsIn(run.view().root).some((one) => one.role === 'menu' && !one.hidden)).toBe(false)
    expect(run.view().focus).toEqual({ item: 'insert', part: 'item' })
  })

  test('Right opens a submenu of the menu, Left closes it, and typing moves to the item it starts', () => {
    const run = started(withMore())
    run.key('End')
    run.key('Enter')
    run.key('z')
    expect(run.view().focus).toEqual({ item: 'zoom', part: 'menus-item' })
    run.key('ArrowRight')
    expect(run.view().focus).toEqual({ item: 'zoomIn', part: 'menus-item' })
    expect(partsIn(run.view().root).filter((one) => one.role === 'menu')).toHaveLength(2)
    run.key('ArrowLeft')
    expect(run.view().focus).toEqual({ item: 'zoom', part: 'menus-item' })
  })

  test('a press on a menu button opens its menu and another closes it; a press on another menu button opens that one', () => {
    const run = started(withMore())
    run.press('insert')
    expect(indexedToolbarShown(run)).toBe('insert')
    run.click('menus-item', 'table')
    expect(run.effects).toEqual([{ item: 'table', type: 'action' }])
    run.press('insert')
    run.press('insert')
    expect(indexedToolbarShown(run)).toBe(null)
    run.press('insert')
    run.press('view')
    expect(indexedToolbarShown(run)).toBe('view')
    expect(run.view().focus).toEqual({ item: 'wrap', part: 'menus-item' })
  })

  test('a press outside, or focus leaving, closes the menu', () => {
    const run = started(withMore())
    run.press('insert')
    run.click(null, null)
    expect(indexedToolbarShown(run)).toBe(null)
    run.press('insert')
    run.focus(null)
    expect(indexedToolbarShown(run)).toBe(null)
  })

  test('a menu item may share a button’s identity: each is its own part, drawn from its own collection', () => {
    const menus = indexedMenus([], { submenus: { insert: ['bold', 'link'] } })
    const run = started(withMore({ menus }))
    run.press('insert')
    /** @type {() => readonly Part[]} */
    const parts = () => partsIn(run.view().root)
    const shown = parts().find((one) => one.role === 'menu')
    const [held] = partsIn(shown)
    expect(held).toMatchObject({ content: [{ collection: 'menus-items', item: 'bold' }], id: 'menus-item' })
    expect(parts().find((one) => one.item === 'bold')).toMatchObject({
      content: [{ collection: 'items', item: 'bold' }],
      id: 'item',
    })
    expect(run.view().focus).toEqual({ item: 'bold', part: 'menus-item' })
    run.focus('bold')
    expect(indexedToolbarShown(run)).toBe(null)
    expect(focusedIn(run.view())).toBe('bold')
    run.press('insert')
    run.click('menus-item', 'bold')
    expect(run.effects).toEqual([{ item: 'bold', type: 'action' }])
    expect(parts().find((one) => one.id === 'item' && one.item === 'bold')?.aria['pressed']).toBe(false)
  })

  test('C2: step, view and readers are pure', () => {
    const params = paramsOf(withMore())
    const tools = [...TOOLS, ...MORE]
    const items = ['image', 'link', 'table', 'wrap', 'zoom', 'zoomIn', 'zoomOut']
    checkPure(
      indexedToolbar,
      () => indexedToolbar.init(params),
      (draw) => {
        const commands = /** @type {const} */ ([
          'next',
          'previous',
          'first',
          'last',
          'press',
          'pick',
          'arm',
          'openFirst',
          'openLast',
          'menuNext',
          'menuPrevious',
          'menuActivate',
          'menuToggle',
          'menuInto',
          'menuOut',
          'menuClose',
          'menuPick',
          'menuType',
        ])
        const parts = [null, { item: pick(draw, tools), part: 'item' }, { item: pick(draw, items), part: 'menus-item' }]
        const values = /** @type {const} */ (['selection', 'expanded', 'checked'])
        const inputs = /** @type {readonly ToolbarInput<IndexedItems, IndexedMenu>[]} */ ([
          {
            command: pick(draw, commands),
            item: pick(draw, [null, ...tools, ...items]),
            now: 0,
            text: pick(draw, ['i', 'l', 'z']),
            type: 'command',
          },
          { part: pick(draw, parts), type: 'focused' },
          { items: tools.filter(() => below(draw, 3) === 0), type: 'selected' },
          { items: tools.filter(() => below(draw, 3) === 0), type: 'expanded' },
          { items: items.filter(() => below(draw, 3) === 0), type: 'checked' },
          {
            id: 1 + below(draw, 4),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: pick(draw, values),
          },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: indexedToolbar.active(state),
        checked: indexedToolbar.checked(state),
        expanded: indexedToolbar.expanded(state),
        menuShown: indexedToolbar.menuShown(state),
        pressed: indexedToolbar.pressed(state),
        view: indexedToolbar.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
