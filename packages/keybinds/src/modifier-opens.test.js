import { afterEach, describe, expect, test } from 'bun:test'

import { modifierOpens } from './modifier-opens.js'
import { kbd } from './test-keys.js'

const HOLD = 10
const LONGER = 30

/** @type {(() => void)[]} */
const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

/**
 * Something opened by a modifier on a fresh element
 * @param {string} [modifier] - The modifier (default Control)
 * @returns {Readonly<{ isOpen: () => boolean, setOpen: (open: boolean) => void, target: HTMLElement }>} Whether it is
 *   open, closing it otherwise, and where the modifier is pressed
 */
function opener(modifier = 'Control') {
  const target = document.createElement('div')
  document.body.append(target)
  let open = false
  /** @type {Set<() => void>} */
  const listeners = new Set()
  /** @type {(next: boolean) => void} */
  const setOpen = (next) => {
    open = next
    for (const listener of listeners) {
      listener()
    }
  }
  const stop = modifierOpens({
    delay: HOLD,
    modifier,
    open: {
      get: () => open,
      watch(listener) {
        listeners.add(listener)
        return () => {
          listeners.delete(listener)
        }
      },
    },
    setOpen,
    target,
  })
  cleanups.push(stop, () => {
    target.remove()
  })
  return { isOpen: () => open, setOpen, target }
}

/**
 * A key event on a target
 * @param {EventTarget} target - Where
 * @param {string} type - "keydown" or "keyup"
 * @param {string} name - The key
 * @param {KeyboardEventInit} [init] - More of the event
 * @returns {void}
 */
function key(target, type, name, init = {}) {
  target.dispatchEvent(kbd(type, { key: name, ...init }))
}

/**
 * Taps a modifier: down and up again
 * @param {EventTarget} target - Where
 * @param {string} modifier - The modifier
 * @returns {void}
 */
function tap(target, modifier) {
  key(target, 'keydown', modifier)
  key(target, 'keyup', modifier)
}

describe('modifierOpens', () => {
  test('opens while its modifier is held long enough', async () => {
    const { isOpen, target } = opener('Alt')
    key(target, 'keydown', 'Control')
    await Bun.sleep(LONGER)
    expect(isOpen()).toBe(false)
    key(target, 'keyup', 'Control')
    key(target, 'keydown', 'Alt')
    await Bun.sleep(LONGER)
    expect(isOpen()).toBe(true)
    key(target, 'keyup', 'Alt')
    expect(isOpen()).toBe(false)
  })

  test('closes when another key is pressed', async () => {
    const { isOpen, target } = opener()
    key(target, 'keydown', 'Control')
    await Bun.sleep(LONGER)
    expect(isOpen()).toBe(true)
    key(target, 'keydown', 'k', { ctrlKey: true })
    expect(isOpen()).toBe(false)
    key(target, 'keyup', 'Control')
  })

  test('toggles open on a double tap, until closed otherwise', () => {
    const { isOpen, setOpen, target } = opener()
    tap(target, 'Control')
    expect(isOpen()).toBe(false)
    tap(target, 'Control')
    expect(isOpen()).toBe(true)
    tap(target, 'Control')
    tap(target, 'Control')
    expect(isOpen()).toBe(false)
    tap(target, 'Control')
    tap(target, 'Control')
    setOpen(false)
    tap(target, 'Control')
    tap(target, 'Control')
    expect(isOpen()).toBe(true)
  })
})
