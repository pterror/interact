import { describe, expect, test } from 'bun:test'

import { indexOptions } from '@pterror/interact-behavior/indexed-items'
import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'

import { checkPure } from '../../behavior/test/test-purity.js'
import { below, pick } from '../../behavior/test/test-random.js'
import { indexedMenu } from '../src/indexed-menu.js'
import { menuSyntax } from '../src/menu-bindings.js'
import { menuButtonTables } from '../src/menu-button-bindings.js'
import { menuNeighbor } from '../src/menu-neighbor.js'
import { menuParams } from '../src/menu-parts.js'
import { menubarTables } from '../src/menubar-bindings.js'
import { runWithBindings } from '../src/run-with-bindings.js'

/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { IndexedMenu } from '../src/indexed-menu.js' */
/** @import { MenuInput } from '../src/menu.js' */
/** @import { MenuProps } from '../src/menu-parts.js' */

/** A menu button's menu: plain items (one disabled), a separator, checkbox items, a group of radio items, a submenu */
const ACTIONS = /** @type {const} @satisfies {MenuProps} */ ({
  defaultItems: ['cut', 'copy', 'paste', 'line', 'bold', 'italic', 'left', 'center', 'more'],
  disabledItems: ['copy'],
  groupLabels: { align: 'Alignment' },
  itemGroups: { center: 'align', left: 'align' },
  itemKinds: { bold: 'checkbox', center: 'radio', italic: 'checkbox', left: 'radio', line: 'separator' },
  itemLabels: {
    bold: 'Bold',
    center: 'Center',
    copy: 'Copy',
    cut: 'Cut',
    italic: 'Italic',
    left: 'Left',
    more: 'More',
    paste: 'Paste',
    'zoom-in': 'Zoom in',
    'zoom-out': 'Zoom out',
  },
  label: 'Actions',
  submenus: { more: ['zoom-in', 'zoom-out'] },
})

/** A menubar: two items with submenus, one nested, and one item acting itself */
const BAR = /** @type {const} @satisfies {MenuProps} */ ({
  defaultItems: ['file', 'edit', 'help'],
  itemLabels: { a: 'Alpha', b: 'Beta', edit: 'Edit', file: 'File', help: 'Help', new: 'New', open: 'Open' },
  label: 'Main',
  submenus: { edit: ['undo', 'redo'], file: ['new', 'open', 'recent'], recent: ['a', 'b'] },
})

/**
 * @param {Part} holder - A part
 * @returns {readonly Part[]} Every part under it, in order
 */
function partsUnder(holder) {
  return holder.content.flatMap((content) => ('part' in content ? [content.part, ...partsUnder(content.part)] : []))
}

/**
 * @param {View} view - A view
 * @param {string} id - A part's id
 * @param {ItemId | null} item - Its item
 * @returns {Part | null} The part, if it is drawn
 */
function partIn(view, id, item) {
  return [view.root, ...partsUnder(view.root)].find((one) => one.id === id && one.item === item) ?? null
}

/**
 * @param {View} view - A view
 * @returns {readonly Part[]} The menus shown, outermost first
 */
function menusIn(view) {
  return partsUnder(view.root).filter((one) => one.role === 'menu' && !one.hidden)
}

/**
 * @param {Part} holder - A menu or the menubar
 * @returns {readonly ItemId[]} Its items, separators too
 */
function itemsIn(holder) {
  return partsUnder(holder).flatMap((one) => (one.id === 'item' && one.item !== null ? [one.item] : []))
}

/**
 * Menus run with their bindings
 * @param {MenuProps} props - The props
 * @param {boolean} bar - Whether they are a menubar
 * @returns {Readonly<{
 *   view: () => View,
 *   effects: unknown[],
 *   key: (pressed: string) => void,
 *   press: (part: string | null, item: ItemId | null) => void,
 *   focus: (at: Ref | null) => void,
 *   send: (input: MenuInput<IndexedMenu>) => void,
 *   focused: () => ItemId | string | null,
 * }>} The run
 */
function started(props, bar) {
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const effects = []
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...menuSyntax, mac: false },
    tables: bar ? menubarTables : menuButtonTables,
  })
  const run = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      effects.push(effect)
    },
    implementations: {},
    now: () => 0,
    params: menuParams(props, bar),
    schedule: () => () => {},
    view: (view) => {
      views.push(view)
    },
    widget: indexedMenu,
  })
  /** @type {() => View} */
  const view = () => {
    const last = views.at(-1)
    if (last === undefined) {
      throw new Error('No view drawn')
    }
    return last
  }
  /** @type {(at: Ref | null) => void} */
  const focus = (at) => {
    run.input({ part: at, type: 'focused' })
  }
  /** @type {(pressed: string, type: 'keyDown' | 'keyUp') => void} */
  const send = (pressed, type) => {
    const code = pressed === ' ' ? 'Space' : pressed.length === 1 ? `Key${pressed.toUpperCase()}` : pressed
    run.input({ alt: false, code, ctrl: false, key: pressed, meta: false, now: 0, repeat: false, shift: false, type })
  }
  return {
    effects,
    focus,
    // Where the platform would have focus once the view is drawn: what the view gives it to, reported back
    focused: () => {
      const at = view().focus
      focus(at)
      return at === null ? null : (at.item ?? at.part)
    },
    key: (pressed) => {
      send(pressed, 'keyDown')
      const at = view().focus
      focus(at)
      send(pressed, 'keyUp')
    },
    press: (part, item) => {
      const base = { alt: false, button: 0, ctrl: false, item, kind: 'mouse', meta: false, now: 0, part }
      run.input({ ...base, phase: 'down', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
      if (part !== null) {
        focus({ item, part })
      }
      run.input({ ...base, phase: 'up', pointer: 1, shift: false, type: 'pointer', x: 0, y: 0 })
    },
    send: run.send,
    view,
  }
}

/** @type {Ref} */
const TRIGGER = { item: null, part: 'trigger' }

/**
 * A menu button with focus on its button
 * @param {MenuProps} props - The props
 * @returns {ReturnType<typeof started>} The run
 */
function onButton(props = ACTIONS) {
  const run = started(props, false)
  run.focus(TRIGGER)
  return run
}

describe('the menu button', () => {
  test('is a button with aria-haspopup menu, aria-expanded and aria-controls; its menu is labelled by it', () => {
    const params = menuParams(ACTIONS, false)
    const [state] = indexedMenu.init(params)
    const view = indexedMenu.view(state, params)
    const trigger = partIn(view, 'trigger', null)
    expect(trigger?.role).toBe('button')
    expect(trigger?.aria).toEqual({
      controls: { item: null, part: 'menu' },
      expanded: false,
      haspopup: 'menu',
      label: 'Actions',
    })
    const shown = partIn(view, 'menu', null)
    expect(shown?.role).toBe('menu')
    expect(shown?.hidden).toBe(true)
    expect(shown?.aria).toEqual({ labelledby: TRIGGER })
    expect(shown?.popup).toEqual({ anchor: TRIGGER, fallbacks: ['block-start'], modal: false, side: 'block-end' })
  })

  test('Enter, Space and Down open the menu with focus on its first item; Up on its last', () => {
    for (const pressed of ['Enter', ' ', 'ArrowDown']) {
      const run = onButton()
      run.key(pressed)
      expect(partIn(run.view(), 'trigger', null)?.aria['expanded']).toBe(true)
      expect(menusIn(run.view())).toHaveLength(1)
      expect(run.focused()).toBe('cut')
    }
    const run = onButton()
    run.key('ArrowUp')
    expect(run.focused()).toBe('more')
  })

  test('a press on the button opens the menu, and another closes it', () => {
    const run = onButton()
    run.press('trigger', null)
    expect(menusIn(run.view())).toHaveLength(1)
    run.press('trigger', null)
    expect(menusIn(run.view())).toHaveLength(0)
  })

  test('a button whose menu has no items opens none, by key or press', () => {
    for (const pressed of ['Enter', ' ', 'ArrowDown', 'ArrowUp']) {
      const run = onButton({ ...ACTIONS, defaultItems: [] })
      run.key(pressed)
      expect([menusIn(run.view()), partIn(run.view(), 'trigger', null)?.aria['expanded']]).toEqual([[], false])
    }
    const run = onButton({ ...ACTIONS, defaultItems: [] })
    run.press('trigger', null)
    expect([menusIn(run.view()), run.view().focus]).toEqual([[], TRIGGER])
  })

  test('the items have their roles and states: checkbox and radio items aria-checked, a submenu’s item aria-haspopup', () => {
    const run = onButton({ ...ACTIONS, defaultChecked: ['italic', 'left'] })
    run.key('Enter')
    const [shown] = menusIn(run.view())
    const parts = partsUnder(shown ?? run.view().root).filter((one) => one.id === 'item')
    expect(parts.map((one) => one.role)).toEqual([
      'menuitem',
      'menuitem',
      'menuitem',
      'separator',
      'menuitemcheckbox',
      'menuitemcheckbox',
      'menuitemradio',
      'menuitemradio',
      'menuitem',
    ])
    expect(parts.map((one) => one.aria['checked'] ?? null)).toEqual([
      null,
      null,
      null,
      null,
      false,
      true,
      true,
      false,
      null,
    ])
    expect(partIn(run.view(), 'item', 'copy')?.aria['disabled']).toBe(true)
    expect(partIn(run.view(), 'item', 'more')?.aria).toMatchObject({ expanded: false, haspopup: 'menu' })
    expect(parts.filter((one) => one.role !== 'separator').every((one) => one.tabindex === -1)).toBe(true)
  })

  test('a group’s items are drawn in a group part named by its label', () => {
    const run = onButton()
    run.key('Enter')
    const group = partIn(run.view(), 'group', 'align')
    expect(group?.role).toBe('group')
    expect(group?.aria).toEqual({ label: 'Alignment' })
    expect(itemsIn(group ?? run.view().root)).toEqual(['left', 'center'])
  })

  test('Down and Up move focus, wrapping, passing over the separator and not over a disabled item; Home and End', () => {
    const run = onButton()
    run.key('Enter')
    /** @type {(ItemId | string | null)[]} */
    const seen = []
    for (const pressed of ['ArrowDown', 'ArrowDown', 'ArrowDown', 'ArrowUp', 'ArrowUp', 'ArrowUp', 'End', 'Home']) {
      run.key(pressed)
      seen.push(run.focused())
    }
    expect(seen).toEqual(['copy', 'paste', 'bold', 'paste', 'copy', 'cut', 'more', 'cut'])
    run.key('ArrowUp')
    expect(run.focused()).toBe('more')
    run.key('ArrowDown')
    expect(run.focused()).toBe('cut')
  })

  test('typing a character moves focus to the next item whose label starts with it, the same one again to the one after', () => {
    const run = onButton()
    run.key('Enter')
    run.key('p')
    expect(run.focused()).toBe('paste')
    const again = onButton()
    again.key('Enter')
    again.key('c')
    expect(again.focused()).toBe('copy')
    again.key('c')
    expect(again.focused()).toBe('center')
  })

  test('Enter on an item tells its action and closes the menu, focus back on the button', () => {
    const run = onButton()
    run.key('Enter')
    run.key('Enter')
    expect(run.effects).toEqual([{ item: 'cut', type: 'action' }])
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('trigger')
  })

  test('a disabled item takes focus and does nothing', () => {
    const run = onButton()
    run.key('Enter')
    run.key('ArrowDown')
    expect(run.focused()).toBe('copy')
    run.key('Enter')
    run.key(' ')
    expect(run.effects).toEqual([])
    expect(menusIn(run.view())).toHaveLength(1)
  })

  test('Space toggles a checkbox item and leaves the menu open; Enter toggles it and closes', () => {
    const run = onButton()
    run.key('Enter')
    for (const pressed of ['ArrowDown', 'ArrowDown', 'ArrowDown']) {
      run.key(pressed)
    }
    run.key(' ')
    expect(run.effects).toEqual([{ id: 1, op: { items: ['bold'], type: 'add' }, type: 'change', value: 'checked' }])
    expect(partIn(run.view(), 'item', 'bold')?.aria['checked']).toBe(true)
    expect(menusIn(run.view())).toHaveLength(1)
    run.key(' ')
    expect(partIn(run.view(), 'item', 'bold')?.aria['checked']).toBe(false)
    run.key('Enter')
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('trigger')
  })

  test('checking a radio item unchecks the rest of its group, and Space on one checked does nothing', () => {
    const run = onButton({ ...ACTIONS, defaultChecked: ['bold', 'left'] })
    run.key('Enter')
    run.key('End')
    run.key('ArrowUp')
    expect(run.focused()).toBe('center')
    run.key(' ')
    expect(partIn(run.view(), 'item', 'center')?.aria['checked']).toBe(true)
    expect(partIn(run.view(), 'item', 'left')?.aria['checked']).toBe(false)
    expect(partIn(run.view(), 'item', 'bold')?.aria['checked']).toBe(true)
    run.key(' ')
    expect(run.effects).toHaveLength(1)
  })

  test('the app refusing a change puts the item back as it was', () => {
    const run = onButton()
    run.key('Enter')
    for (const pressed of ['ArrowDown', 'ArrowDown', 'ArrowDown']) {
      run.key(pressed)
    }
    run.key(' ')
    run.send({ id: 1, type: 'rejected', value: 'checked' })
    expect(partIn(run.view(), 'item', 'bold')?.aria['checked']).toBe(false)
  })

  test('Right and Enter open a submenu against its item with focus on its first item; Left and Escape close it', () => {
    const run = onButton()
    run.key('Enter')
    run.key('End')
    run.key('ArrowRight')
    expect(menusIn(run.view())).toHaveLength(2)
    const sub = partIn(run.view(), 'menu', 'more')
    expect(sub?.aria).toEqual({ labelledby: { item: 'more', part: 'item' } })
    expect(sub?.popup).toEqual({
      anchor: { item: 'more', part: 'item' },
      fallbacks: ['inline-start'],
      modal: false,
      side: 'inline-end',
    })
    expect(partIn(run.view(), 'item', 'more')?.aria['expanded']).toBe(true)
    expect(run.focused()).toBe('zoom-in')
    run.key('ArrowLeft')
    expect(menusIn(run.view())).toHaveLength(1)
    expect(run.focused()).toBe('more')
    run.key('Enter')
    expect(run.focused()).toBe('zoom-in')
    run.key('Escape')
    expect(run.focused()).toBe('more')
    run.key('Escape')
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('trigger')
  })

  test('Left in the menu button’s own menu does nothing; Right on an item without a submenu does nothing', () => {
    const run = onButton()
    run.key('Enter')
    run.key('ArrowLeft')
    run.key('ArrowRight')
    expect(menusIn(run.view())).toHaveLength(1)
    expect(run.focused()).toBe('cut')
  })

  test('an item in a submenu activated closes every menu', () => {
    const run = onButton()
    run.key('Enter')
    run.key('End')
    run.key('ArrowRight')
    run.key('Enter')
    expect(run.effects).toEqual([{ item: 'zoom-in', type: 'action' }])
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('trigger')
  })

  test('right to left, Left opens a submenu and Right closes it', () => {
    const run = onButton({ ...ACTIONS, direction: 'rtl' })
    run.key('Enter')
    run.key('End')
    run.key('ArrowLeft')
    expect(run.focused()).toBe('zoom-in')
    run.key('ArrowRight')
    expect(run.focused()).toBe('more')
  })

  test('focus leaving the menus (Tab) closes them, focus where it went', () => {
    const run = onButton()
    run.key('Enter')
    run.focus(null)
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.view().focus).toBe(null)
  })

  test('a press outside closes every menu; a press on an item activates it', () => {
    const run = onButton()
    run.key('Enter')
    run.press(null, null)
    expect(menusIn(run.view())).toHaveLength(0)
    run.focus(TRIGGER)
    run.key('Enter')
    run.press('item', 'paste')
    expect(run.effects).toEqual([{ item: 'paste', type: 'action' }])
    expect(menusIn(run.view())).toHaveLength(0)
  })

  test('a press on a submenu’s item opens it, and a press on an item of an outer menu closes the submenu', () => {
    const run = onButton()
    run.key('Enter')
    run.press('item', 'more')
    expect(menusIn(run.view())).toHaveLength(2)
    run.press('item', 'more')
    expect(menusIn(run.view())).toHaveLength(1)
    run.press('item', 'more')
    run.focus({ item: 'paste', part: 'item' })
    expect(menusIn(run.view())).toHaveLength(1)
    expect(run.focused()).toBe('paste')
  })
})

describe('the menubar', () => {
  test('is a menubar of menu items, named, the first in the tab order and the rest not', () => {
    const params = menuParams(BAR, true)
    const [state] = indexedMenu.init(params)
    const view = indexedMenu.view(state, params)
    const bar = partIn(view, 'menubar', null)
    expect(bar?.role).toBe('menubar')
    expect(bar?.aria).toEqual({ label: 'Main' })
    const items = partsUnder(bar ?? view.root)
    expect(items.map((one) => [one.item, one.role, one.tabindex])).toEqual([
      ['file', 'menuitem', 0],
      ['edit', 'menuitem', -1],
      ['help', 'menuitem', -1],
    ])
    expect(items.map((one) => one.aria['haspopup'])).toEqual(['menu', 'menu', null])
    expect(menusIn(view)).toHaveLength(0)
  })

  test('Right and Left move along it, wrapping, the item with focus the one in the tab order; Home and End', () => {
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    /** @type {(ItemId | string | null)[]} */
    const seen = []
    for (const pressed of ['ArrowRight', 'ArrowRight', 'ArrowRight', 'ArrowLeft', 'End', 'Home']) {
      run.key(pressed)
      seen.push(run.focused())
    }
    expect(seen).toEqual(['edit', 'help', 'file', 'help', 'help', 'file'])
    run.key('ArrowRight')
    const bar = partIn(run.view(), 'menubar', null)
    expect(partsUnder(bar ?? run.view().root).map((one) => one.tabindex)).toEqual([-1, 0, -1])
  })

  test('Down, Enter and Space open an item’s submenu below it on its first item; Up on its last', () => {
    for (const pressed of ['ArrowDown', 'Enter', ' ']) {
      const run = started(BAR, true)
      run.focus({ item: 'file', part: 'item' })
      run.key(pressed)
      expect(run.focused()).toBe('new')
      expect(partIn(run.view(), 'item', 'file')?.aria['expanded']).toBe(true)
      expect(partIn(run.view(), 'menu', 'file')?.popup?.side).toBe('block-end')
    }
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('ArrowUp')
    expect(run.focused()).toBe('recent')
  })

  test('in a submenu, Right on an item without one goes on to the next menubar item, opening its submenu', () => {
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('ArrowDown')
    run.key('ArrowRight')
    expect(run.focused()).toBe('undo')
    expect(menusIn(run.view()).map((one) => one.item)).toEqual(['edit'])
    expect(partsUnder(partIn(run.view(), 'menubar', null) ?? run.view().root).map((one) => one.tabindex)).toEqual([
      -1, 0, -1,
    ])
    run.key('ArrowRight')
    expect(run.focused()).toBe('help')
    expect(menusIn(run.view())).toHaveLength(0)
  })

  test('in a submenu of the menubar, Left goes back to the previous menubar item, opening its submenu', () => {
    const run = started(BAR, true)
    run.focus({ item: 'edit', part: 'item' })
    run.key('ArrowDown')
    run.key('ArrowLeft')
    expect(run.focused()).toBe('new')
    expect(menusIn(run.view()).map((one) => one.item)).toEqual(['file'])
  })

  test('Right on a nested submenu’s item opens it beside its item; Left closes it back to that item', () => {
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('ArrowDown')
    run.key('End')
    run.key('ArrowRight')
    expect(run.focused()).toBe('a')
    expect(partIn(run.view(), 'menu', 'recent')?.popup?.side).toBe('inline-end')
    run.key('ArrowLeft')
    expect(run.focused()).toBe('recent')
    expect(menusIn(run.view())).toHaveLength(1)
  })

  test('Escape closes a submenu, focus on its menubar item; an item activated closes them all, focus there too', () => {
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('ArrowDown')
    run.key('Escape')
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('file')
    run.key('ArrowDown')
    run.key('ArrowDown')
    run.key('Enter')
    expect(run.effects).toEqual([{ item: 'open', type: 'action' }])
    expect(menusIn(run.view())).toHaveLength(0)
    expect(run.focused()).toBe('file')
  })

  test('Enter on a menubar item without a submenu tells its action; Escape on the menubar does nothing', () => {
    const run = started(BAR, true)
    run.focus({ item: 'help', part: 'item' })
    run.key('Enter')
    run.key('Escape')
    expect(run.effects).toEqual([{ item: 'help', type: 'action' }])
    expect(run.focused()).toBe('help')
  })

  test('typing a character on the menubar moves to the item whose label starts with it', () => {
    const run = started(BAR, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('h')
    expect(run.focused()).toBe('help')
  })

  test('right to left, Left moves on along the menubar and Right back', () => {
    const run = started({ ...BAR, direction: 'rtl' }, true)
    run.focus({ item: 'file', part: 'item' })
    run.key('ArrowLeft')
    expect(run.focused()).toBe('edit')
    run.key('ArrowRight')
    expect(run.focused()).toBe('file')
  })

  test('a press on a menubar item opens its submenu, another closes it; focus leaving closes them', () => {
    const run = started(BAR, true)
    run.press('item', 'file')
    expect(menusIn(run.view()).map((one) => one.item)).toEqual(['file'])
    run.press('item', 'file')
    expect(menusIn(run.view())).toHaveLength(0)
    run.press('item', 'edit')
    run.focus(null)
    expect(menusIn(run.view())).toHaveLength(0)
  })
})

describe('the menus', () => {
  test('the Neighbor passes over separators (marked disabled in a menu’s index), wrapping and from an edge', () => {
    const indexed = indexOptions([
      { disabled: true, id: 'a', label: '' },
      { disabled: false, id: 'b', label: 'b' },
      { disabled: true, id: 'c', label: '' },
      { disabled: false, id: 'd', label: 'd' },
      { disabled: true, id: 'e', label: '' },
    ])
    expect(menuNeighbor(indexed, 'b', 1)).toBe('d')
    expect(menuNeighbor(indexed, 'd', 1)).toBe('b')
    expect(menuNeighbor(indexed, 'b', -1)).toBe('d')
    expect(menuNeighbor(indexed, 'b', 3)).toBe('d')
    expect(menuNeighbor(indexed, 'c', 1)).toBe('d')
    expect(menuNeighbor(indexed, null, 1)).toBe('b')
    expect(menuNeighbor(indexed, null, -1)).toBe('d')
    expect(menuNeighbor(indexed, null, 5)).toBe('d')
    expect(menuNeighbor(indexOptions([{ disabled: true, id: 'a', label: '' }]), null, 1)).toBe(null)
  })

  test.each([
    ['menubar', menuParams(BAR, true)],
    ['menu button', menuParams(ACTIONS, false)],
  ])('C2: step, view and readers are pure (%s)', (_name, params) => {
    const items = [
      ...BAR.defaultItems,
      'new',
      'open',
      'recent',
      'a',
      'b',
      'undo',
      'redo',
      ...ACTIONS.defaultItems,
      'zoom-in',
    ]
    checkPure(
      indexedMenu,
      () => indexedMenu.init(params),
      (draw) => {
        const inputs = /** @type {readonly MenuInput<IndexedMenu>[]} */ ([
          {
            command: pick(
              draw,
              /** @type {const} */ ([
                'next',
                'previous',
                'first',
                'last',
                'openFirst',
                'openLast',
                'press',
                'pick',
                'activate',
                'toggle',
                'into',
                'out',
                'close',
                'type',
                'arm',
              ]),
            ),
            item: pick(draw, [null, ...items]),
            now: 0,
            text: pick(draw, ['a', 'n', 'r']),
            type: 'command',
          },
          { part: pick(draw, [null, { item: pick(draw, items), part: 'item' }, TRIGGER]), type: 'focused' },
          { item: pick(draw, [null, ...items]), part: pick(draw, [null, 'item']), phase: 'down', type: 'pointer' },
          { items: items.filter(() => below(draw, 3) === 0), type: 'selected' },
          {
            id: 1 + below(draw, 3),
            type: pick(draw, /** @type {const} */ (['confirmed', 'rejected'])),
            value: 'checked',
          },
          { type: 'stop' },
        ])
        return pick(draw, inputs)
      },
      (state) => ({
        active: indexedMenu.active(state),
        checked: indexedMenu.checked(state),
        open: indexedMenu.isOpen(state),
        path: indexedMenu.path(state),
        view: indexedMenu.view(state, params),
      }),
      { inputs: 60, runs: 20 },
    )
  })
})
