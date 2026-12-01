import { afterAll, afterEach, beforeAll, describe, expect, mock, test } from 'bun:test'

import { bindingParts, bound, keybinds } from '@pterror/interact-keybinds'
import { kbd } from '@pterror/interact-keybinds/test-keys'
import { observable } from '@pterror/interact-list'

import { cheatsheet } from './cheatsheet.js'
import { fakePopovers } from './test-popover.js'

/**
 * A layout whose Slash key types "-"
 * @returns {ReadonlyMap<string, string> | undefined} The layout
 */
function dashOnSlash() {
  return new Map([['Slash', '-']])
}

/** @type {(() => void)[]} */
const cleanups = []

/** @type {() => void} */
let unfake = () => undefined

beforeAll(() => {
  unfake = fakePopovers()
})

afterAll(() => {
  unfake()
})

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

const SCHEMA = {
  internal: { hidden: true, keys: ['x'], label: 'Internal' },
  look: { axes: ['mouse:x', '-pad:ry'], category: 'View', label: 'Look' },
  quit: { keys: ['ctrl+q'], label: 'Quit' },
  save: { category: 'File', keys: ['ctrl+s', 'g s'], label: 'Save', mouse: ['ctrl+click:up'] },
  unbound: { label: 'Unbound' },
}

/**
 * A cheatsheet in the page, of a schema laid over with overrides, shown in a layout
 * @param {Readonly<{
 *   schema?: Readonly<Record<string, import('@pterror/interact-keybinds/bound').Rebindable &
 *     Readonly<{ label: string, category?: string, hidden?: boolean }>>>,
 *   overrides?: Readonly<{ get: () => Readonly<Record<string, import('@pterror/interact-keybinds/bound').Rebindable>>,
 *     watch: (listener: () => void) => () => void }>,
 *   layout?: Readonly<{ get: () => ReadonlyMap<string, string> | undefined, watch: (listener: () => void) => () => void }>,
 *   isActive?: (id: string) => boolean,
 * }>} [options] - The schema, the overrides, the layout, and which ids apply
 * @returns {Readonly<{ element: HTMLElement, open: ReturnType<typeof cheatsheet>['open'] }>} Its element, and whether
 *   it is open
 */
function sheet({ isActive, layout = observable(undefined), overrides = observable({}), schema = SCHEMA } = {}) {
  const element = document.createElement('div')
  document.body.append(element)
  const made = cheatsheet({
    describe: {
      get() {
        const keys = layout.get()
        return (/** @type {Parameters<typeof bindingParts>[0]} */ entry) => bindingParts(entry, keys)
      },
      watch: layout.watch,
    },
    element,
    entries: { get: () => bound(schema, overrides.get()), watch: overrides.watch },
    ...(isActive === undefined ? {} : { isActive }),
  })
  cleanups.push(made.stop, () => {
    element.remove()
  })
  return { element, open: made.open }
}

/**
 * What a cheatsheet shows: each group's header, and each row's label and bindings' parts
 * @param {Element} element - The cheatsheet
 * @returns {readonly (readonly unknown[])[]} Each group, its header first
 */
function shown(element) {
  return [...element.querySelectorAll('[role=group]')].map((group) => [
    group.querySelector(`#${group.getAttribute('aria-labelledby') ?? ''}`)?.textContent,
    ...[...group.children]
      .slice(1)
      .map((row) => [
        row.firstElementChild?.textContent,
        ...[...(row.lastElementChild?.children ?? [])].map((binding) =>
          [...binding.children].map((part) => part.textContent),
        ),
      ]),
  ])
}

describe('cheatsheet', () => {
  test('closes on Escape or a press outside', () => {
    const { open } = sheet()
    open.set(true)
    document.dispatchEvent(kbd('keydown', { key: 'Escape' }))
    expect(open.get()).toBe(false)
    open.set(true)
    document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }))
    expect(open.get()).toBe(false)
  })

  test('opens as a focused centred popover', async () => {
    const outside = mock(() => undefined)
    cleanups.push(keybinds([{ keys: ['ctrl+k'], run: outside }], { target: document }))
    const { element, open } = sheet()
    open.set(true)
    await Bun.sleep(0)
    const { left, top, translate } = element.style
    expect([element.popover, left, top, translate, document.activeElement]).toEqual([
      'manual',
      `${String(window.innerWidth / 2)}px`,
      `${String(window.innerHeight / 2)}px`,
      '-50% -50%',
      element,
    ])
    element.dispatchEvent(kbd('keydown', { code: 'KeyK', ctrlKey: true, key: 'k' }))
    expect(outside).not.toHaveBeenCalled()
  })

  test('shows bound visible ids under category headers', () => {
    const { element, open } = sheet()
    expect(element.children).toHaveLength(0)
    open.set(true)
    expect(shown(element)).toEqual([
      ['View', ['Look', ['Mouse ↔'], ['Right stick ↕', 'Inverted']]],
      ['Other', ['Quit', ['Ctrl', 'Q']]],
      ['File', ['Save', ['Ctrl', 'S'], ['G', 'then', 'S'], ['Ctrl', 'Click', 'Release']]],
    ])
  })

  test('marks inactive ids as of opening', () => {
    let ready = false
    const { element, open } = sheet({ isActive: (id) => id !== 'save' || ready })
    open.set(true)
    const disabled = () =>
      [...element.querySelectorAll('[aria-disabled=true]')].map((row) => row.firstElementChild?.textContent)
    expect(disabled()).toEqual(['Save'])
    ready = true
    open.set(false)
    open.set(true)
    expect(disabled()).toEqual([])
  })

  test('updates with overrides and the layout', () => {
    const overrides = observable({})
    const layout = observable(dashOnSlash())
    const { element, open } = sheet({ layout, overrides, schema: { find: { keys: ['slash'], label: 'Find' } } })
    open.set(true)
    expect(shown(element)).toEqual([['Other', ['Find', ['-']]]])
    overrides.set({ find: { keys: ['ctrl+f'], mouse: ['back'] } })
    expect(shown(element)).toEqual([['Other', ['Find', ['Ctrl', 'F'], ['Back']]]])
    overrides.set({ find: { keys: ['slash'] } })
    layout.set(undefined)
    expect(shown(element)).toEqual([['Other', ['Find', ['/']]]])
  })
})
