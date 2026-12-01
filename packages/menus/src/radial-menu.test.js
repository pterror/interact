import { afterAll, afterEach, beforeAll, describe, expect, mock, test } from 'bun:test'

import { keybinds } from '@pterror/interact-keybinds'
import { kbd } from '@pterror/interact-keybinds/test-keys'

import { radialMenu } from './radial-menu.js'
import { fakePopovers } from './test-popover.js'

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

/**
 * An open radial menu in the page, with items that note when they run
 * @param {readonly (Readonly<{ id: string, when?: () => boolean }> | undefined)[]} specs - The slots: the items'
 *   names, and when they apply
 * @param {Readonly<{ pointer: number }>} [during] - The press it is opened during
 * @returns {Readonly<{ element: HTMLElement, menu: ReturnType<typeof radialMenu>, ran: readonly string[] }>} Its
 *   element, the menu, and what ran
 */
function opened(specs, during) {
  /** @type {string[]} */
  const ran = []
  const element = document.createElement('div')
  document.body.append(element)
  const items = specs.map((spec) =>
    spec === undefined
      ? undefined
      : {
          label: spec.id.toUpperCase(),
          run: () => {
            ran.push(spec.id)
          },
          ...(spec.when === undefined ? {} : { when: spec.when }),
        },
  )
  const menu = radialMenu({ element, items: () => items })
  cleanups.push(menu.stop, keybinds(menu.keys, { target: element }), () => {
    element.remove()
  })
  menu.openAt({ x: 100, y: 100 }, during)
  return { element, menu, ran }
}

/**
 * A key going down where focus is, as the menu has it
 * @param {Element} element - The menu
 * @param {string} key - The key
 * @param {KeyboardEventInit} [init] - More of the event
 * @returns {KeyboardEvent} The event
 */
function press(element, key, init = {}) {
  const event = kbd('keydown', { code: key, key, ...init })
  element.dispatchEvent(event)
  return event
}

/**
 * The labels of the slots shown, and which is active
 * @param {Element} element - The menu
 * @returns {readonly (string | undefined)[]} The labels, then the active one's
 */
function slots(element) {
  return [
    ...[...element.querySelectorAll('[role=menuitem]')].map((slot) => slot.textContent),
    element.querySelector('[data-active]')?.textContent ?? undefined,
  ]
}

describe('radialMenu', () => {
  test('opens as a centred popover with eight slots', () => {
    const { element, menu } = opened(Array.from({ length: 10 }, (_unused, index) => ({ id: `c${String(index)}` })))
    expect(slots(element)).toEqual(['C0', 'C1', 'C2', 'C3', 'C4', 'C5', 'C6', 'C7', undefined])
    expect([element.matches(':popover-open[role=menu]'), element.popover]).toEqual([true, 'manual'])
    const { height, left, top, translate, width } = element.style
    expect([left, top, translate, width, height]).toEqual(['100px', '100px', '-50% -50%', '264px', '264px'])
    const first = element.querySelector('[role=menuitem]')
    expect(first instanceof HTMLElement ? [first.style.left, first.style.top] : []).toEqual(['100px', '0px'])
    menu.close()
    expect([element.children.length, element.matches(':popover-open')]).toEqual([0, false])
  })

  test('runs the arrow-chosen slot on Enter after closing', () => {
    const { element, menu, ran } = opened([{ id: 'up' }, { id: 'next' }, { id: 'right' }])
    press(element, 'ArrowRight')
    expect(slots(element).at(-1)).toBe('RIGHT')
    expect(element.getAttribute('aria-activedescendant')).toBe(element.querySelector('[data-active]')?.id ?? '')
    press(element, 'ArrowDown')
    expect(slots(element).at(-1)).toBe('RIGHT')
    let closed = false
    menu.open.watch(() => {
      closed = !menu.open.get() && ran.length === 0
    })
    press(element, 'Enter')
    expect([ran, closed, menu.open.get()]).toEqual([['right'], true, false])
  })

  test('cycles slots with Tab and Shift+Tab', async () => {
    const { element } = opened([{ id: 'a' }, { id: 'b' }])
    press(element, 'Tab')
    await Bun.sleep(0)
    expect(slots(element).at(-1)).toBe('A')
    press(element, 'Tab', { shiftKey: true })
    await Bun.sleep(0)
    expect(slots(element).at(-1)).toBe('B')
  })

  test('runs a clicked slot unless inactive', () => {
    const { element, ran } = opened([{ id: 'yes' }, { id: 'no', when: () => false }])
    expect([...element.querySelectorAll('[aria-disabled=true]')].map((slot) => slot.textContent)).toEqual(['NO'])
    for (const slot of [...element.querySelectorAll('[role=menuitem]')].toReversed()) {
      slot.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    }
    expect(ran).toEqual(['yes'])
  })

  test('holds focus until Escape then gives it back', async () => {
    const outside = mock(() => undefined)
    const stop = keybinds([{ keys: ['Enter', 'Escape'], run: outside }], { target: document })
    cleanups.push(stop)
    const button = document.createElement('button')
    document.body.append(button)
    cleanups.push(() => {
      button.remove()
    })
    button.focus()
    const { element, menu } = opened([{ id: 'one' }])
    await Bun.sleep(0)
    expect(document.activeElement).toBe(element)
    press(element, 'Enter')
    press(element, 'Escape')
    expect([menu.open.get(), outside.mock.calls.length, document.activeElement]).toEqual([false, 0, button])
  })

  test('leaves an empty slot empty, each item in its own slot', () => {
    const { element } = opened([{ id: 'up' }, undefined, { id: 'right' }])
    const right = [...element.querySelectorAll('[role=menuitem]')].find((slot) => slot.textContent === 'RIGHT')
    expect(slots(element)).toEqual(['UP', 'RIGHT', undefined])
    expect(right instanceof HTMLElement ? [right.style.left, right.style.top] : []).toEqual(['200px', '100px'])
  })

  test('runs the item a stroke points at when the press ends', () => {
    const { element, menu, ran } = opened([{ id: 'up' }, undefined, { id: 'right' }], { pointer: 7 })
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 108, clientY: 100, pointerId: 7 }))
    expect(slots(element).at(-1)).toBeUndefined()
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 160, clientY: 95, pointerId: 7 }))
    expect(slots(element).at(-1)).toBe('RIGHT')
    document.dispatchEvent(new PointerEvent('pointerup', { clientX: 160, clientY: 95, pointerId: 7 }))
    expect([ran, menu.open.get()]).toEqual([['right'], false])
  })

  test('stays open when the press ends near the point', () => {
    const { menu, ran } = opened([{ id: 'up' }], { pointer: 7 })
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 104, clientY: 100, pointerId: 7 }))
    document.dispatchEvent(new PointerEvent('pointerup', { clientX: 104, clientY: 100, pointerId: 7 }))
    expect([ran, menu.open.get()]).toEqual([[], true])
  })

  test('closes when a stroke points at an empty slot', () => {
    const { menu, ran } = opened([{ id: 'up' }], { pointer: 7 })
    document.dispatchEvent(new PointerEvent('pointermove', { clientX: 100, clientY: 160, pointerId: 7 }))
    document.dispatchEvent(new PointerEvent('pointerup', { clientX: 100, clientY: 160, pointerId: 7 }))
    expect([ran, menu.open.get()]).toEqual([[], false])
  })

  test('shows slots that answer late, and drops an answer that comes after closing', async () => {
    const element = document.createElement('div')
    document.body.append(element)
    /** @typedef {readonly Readonly<{ label: string, run: () => void }>[]} Slots */
    /** @type {((slots: Slots) => void)[]} */
    const answers = []
    const menu = radialMenu({
      element,
      items() {
        /** @type {PromiseWithResolvers<Slots>} */
        const answer = Promise.withResolvers()
        answers.push(answer.resolve)
        return answer.promise
      },
    })
    cleanups.push(menu.stop, () => {
      element.remove()
    })
    menu.openAt({ x: 100, y: 100 })
    answers[0]?.([{ label: 'LATE', run: () => undefined }])
    await Bun.sleep(0)
    expect(slots(element)).toEqual(['LATE', undefined])
    menu.close()
    menu.openAt({ x: 100, y: 100 })
    menu.close()
    answers[1]?.([{ label: 'GONE', run: () => undefined }])
    await Bun.sleep(0)
    expect(slots(element)).toEqual([undefined])
  })

  test('lets the app add to each slot', () => {
    const element = document.createElement('div')
    document.body.append(element)
    /** @type {readonly Readonly<{ id: string, label: string, run: () => void }>[]} */
    const items = [{ id: 'copy', label: 'Copy', run: () => undefined }]
    const menu = radialMenu({
      decorate: (item, slot) => {
        slot.setAttribute('title', item.id)
      },
      element,
      items: () => items,
    })
    cleanups.push(menu.stop, () => {
      element.remove()
    })
    menu.openAt({ x: 100, y: 100 })
    expect(element.querySelector('[role=menuitem]')?.getAttribute('title')).toBe('copy')
  })
})
