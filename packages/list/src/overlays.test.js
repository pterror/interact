import { afterEach, describe, expect, test } from 'bun:test'

import { dismiss } from './dismiss.js'
import { focusWhen } from './focus-when.js'
import { hoverIntent } from './hover-intent.js'
import { observable } from './observable.js'
import { popover } from './popover.js'

const DELAY = 10
const LONGER = 40

/** @type {(() => void)[]} */
const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

/**
 * An element in the page, taken out after the test
 * @param {string} [tag] - Its tag (default div)
 * @returns {HTMLElement} The element
 */
function put(tag = 'div') {
  const element = document.createElement(tag)
  document.body.append(element)
  cleanups.push(() => {
    element.remove()
  })
  return element
}

/**
 * An element that can be shown as a popover, as browsers have it and happy-dom doesn't, noting each show and hide
 * @returns {Readonly<{ element: HTMLElement, shown: () => readonly string[] }>} It, and its shows and hides
 */
function popoverElement() {
  const element = put()
  /** @type {string[]} */
  const shown = []
  let open = false
  Object.assign(element, {
    hidePopover() {
      open = false
      shown.push('hide')
    },
    matches(/** @type {string} */ selector) {
      return selector === ':popover-open' ? open : false
    },
    showPopover() {
      open = true
      shown.push('show')
    },
  })
  return { element, shown: () => shown }
}

describe('popover', () => {
  test('shows its element while open, as a manual popover placed against its anchor', () => {
    const { element, shown } = popoverElement()
    const anchor = put('button')
    const open = observable(false)
    const stop = popover({ anchor, element, open, side: 'right' })
    expect([element.popover, shown()]).toEqual(['manual', []])
    open.set(true)
    expect([shown(), element.style.inset, element.style.left, element.style.top]).toEqual([
      ['show'],
      'auto',
      '0px',
      '0px',
    ])
    open.set(false)
    expect(shown()).toEqual(['show', 'hide'])
    open.set(true)
    stop()
    expect(shown()).toEqual(['show', 'hide', 'show', 'hide'])
    open.set(false)
    open.set(true)
    expect(shown()).toHaveLength(4)
  })

  test('centres its element on a point, or on any box', () => {
    const { element } = popoverElement()
    const at = { x: 120, y: 80 }
    const point = {
      getBoundingClientRect: () => ({ bottom: at.y, left: at.x, right: at.x, top: at.y }),
    }
    cleanups.push(popover({ anchor: point, element, open: observable(true), side: 'center' }))
    expect([element.style.left, element.style.top, element.style.translate]).toEqual(['120px', '80px', '-50% -50%'])
    const other = popoverElement().element
    const box = { getBoundingClientRect: () => ({ bottom: 300, left: 0, right: 400, top: 100 }) }
    cleanups.push(popover({ anchor: box, element: other, open: observable(true), side: 'center' }))
    expect([other.style.left, other.style.top]).toEqual(['200px', '200px'])
  })
})

describe('focusWhen', () => {
  test('focuses its element when the boolean becomes true, once the change has been heard everywhere', async () => {
    const element = put('button')
    const other = put('button')
    const when = observable(false)
    cleanups.push(focusWhen({ element, when }))
    other.focus()
    when.set(true)
    expect(document.activeElement).toBe(other)
    await Promise.resolve()
    expect(document.activeElement).toBe(element)
    other.focus()
    when.set(false)
    when.set(true)
    when.set(false)
    await Promise.resolve()
    expect(document.activeElement).toBe(other)
  })
})

describe('dismiss', () => {
  test('closes on a press outside its elements, and on an Escape nothing else took', () => {
    const button = put('button')
    const menu = put()
    const inner = put()
    menu.append(inner)
    const elsewhere = put()
    const open = observable(true)
    cleanups.push(dismiss({ elements: [button, menu], setOpen: open.set }))
    inner.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true }))
    button.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true }))
    expect(open.get()).toBe(true)
    elsewhere.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true }))
    expect(open.get()).toBe(false)
    open.set(true)
    const taken = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' })
    inner.addEventListener(
      'keydown',
      (event) => {
        event.preventDefault()
      },
      { once: true },
    )
    inner.dispatchEvent(taken)
    expect(open.get()).toBe(true)
    inner.dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Escape' }))
    expect(open.get()).toBe(false)
  })
})

describe('hoverIntent', () => {
  test('hands on the key the pointer rests on, not those it passes over', async () => {
    const menu = put()
    const items = ['Cut', 'Copy', 'Share'].map((key) => {
      const item = put()
      item.dataset['key'] = key
      menu.append(item)
      return item
    })
    /** @type {string[]} */
    const hovered = []
    cleanups.push(
      hoverIntent({
        element: menu,
        itemOf: (target) => {
          const key = target instanceof HTMLElement ? target.dataset['key'] : undefined
          return key === undefined ? undefined : { key }
        },
        delay: DELAY,
        onHover: (key) => {
          hovered.push(key)
        },
      }),
    )
    for (const item of items) {
      item.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }))
    }
    await Bun.sleep(LONGER)
    expect(hovered).toEqual(['Share'])
    items[0]?.dispatchEvent(new PointerEvent('pointermove', { bubbles: true }))
    menu.dispatchEvent(new PointerEvent('pointerleave'))
    await Bun.sleep(LONGER)
    expect(hovered).toEqual(['Share'])
  })
})
