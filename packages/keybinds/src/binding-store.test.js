/**
 * @import { Overrides } from './binding-store.js'
 */

import { describe, expect, mock, test } from 'bun:test'

import { bindingStore } from './binding-store.js'

/**
 * Overrides kept in memory, which can also change from elsewhere
 * @param {Overrides} [initial] - The overrides to start with
 * @returns {Readonly<{ change: (overrides: Overrides) => void, storage: Parameters<typeof bindingStore>[0] }>} The
 *   storage, and changing it from elsewhere
 */
function memoryStorage(initial = {}) {
  let held = initial
  /** @type {Set<(overrides: Overrides) => void>} */
  const listeners = new Set()
  /**
   * Keeps overrides, and tells whoever follows
   * @param {Overrides} overrides - The overrides
   * @returns {void}
   */
  const change = (overrides) => {
    held = overrides
    for (const listener of listeners) {
      listener(overrides)
    }
  }
  return {
    change,
    storage: {
      load: () => held,
      save: change,
      subscribe(listener) {
        listeners.add(listener)
        return () => {
          listeners.delete(listener)
        }
      },
    },
  }
}

describe('bindingStore', () => {
  test('loads from storage and saves what is set', () => {
    const { storage } = memoryStorage({ save: { keys: ['ctrl+s'] } })
    const store = bindingStore(storage)
    expect(store.get()).toEqual({ save: { keys: ['ctrl+s'] } })
    store.set({ open: { keys: ['ctrl+o'] } })
    expect([store.get(), storage.load()]).toEqual([{ open: { keys: ['ctrl+o'] } }, { open: { keys: ['ctrl+o'] } }])
  })

  test('notifies watchers once per change', () => {
    const { change, storage } = memoryStorage()
    const store = bindingStore(storage)
    const listener = mock(() => undefined)
    store.watch(listener)
    change({ save: { keys: ['ctrl+shift+s'] } })
    expect(store.get()).toEqual({ save: { keys: ['ctrl+shift+s'] } })
    store.set({ open: { keys: ['ctrl+o'] } })
    expect(listener).toHaveBeenCalledTimes(2)
  })

  test('keeps release bindings as written', () => {
    const store = bindingStore(memoryStorage().storage)
    store.set({ close: { mouse: ['back:up'] } })
    expect(store.get()).toEqual({ close: { mouse: ['back:up'] } })
  })

  test('keeps working without storage updates', () => {
    const { change, storage } = memoryStorage()
    const store = bindingStore(storage)
    store.stop()
    change({ save: { keys: ['ctrl+shift+s'] } })
    expect(store.get()).toEqual({})
    const plain = bindingStore({ load: () => ({}), save: () => undefined })
    plain.set({ a: { keys: ['a'] } })
    expect(plain.get()).toEqual({ a: { keys: ['a'] } })
  })
})
