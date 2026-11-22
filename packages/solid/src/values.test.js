import { describe, expect, test } from 'bun:test'

import { observable } from '@pterror/interact-list'
import { createMemo, createRoot, createSignal } from 'solid-js'

import { adapter, batch, flush, fromObservable, toObservable, toRenderedKeys, toSet, toValue } from '#test-solid'

/** @import { Signal } from 'solid-js' */

describe('toObservable', () => {
  test('tells a listener each change, as the write happens, and only when the value is another one', () => {
    const [count, setCount] = createSignal(1)
    const parity = toObservable(() => count() % 2)
    /** @type {number[]} */
    const heard = []
    const stop = parity.watch(() => {
      heard.push(parity.get())
    })
    setCount(3)
    flush()
    expect(heard).toEqual([])
    setCount(4)
    flush()
    expect(heard).toEqual([0])
    batch(() => {
      setCount(5)
      setCount(6)
      expect(heard).toEqual([0])
    })
    flush()
    expect(heard).toEqual([0])
    setCount(7)
    flush()
    expect(heard).toEqual([0, 1])
    stop()
    setCount(8)
    flush()
    expect(heard).toEqual([0, 1])
  })

  test('is read without being tracked by the computation that reads it, nor by what its listener reads', () => {
    const [shown, setShown] = createSignal('a')
    const [other, setOther] = createSignal(0)
    const value = toObservable(shown)
    let runs = 0
    let listened = 0
    createRoot(() => {
      adapter.renderEffect(
        () => {
          runs += 1
          return value.get()
        },
        () => {
          // Only whether the computation reruns is checked
        },
        false,
      )
    })
    value.watch(() => {
      listened += 1
      other()
    })
    setShown('b')
    flush()
    setOther(1)
    flush()
    expect([runs, listened]).toEqual([1, 1])
  })

  test('stops telling its listeners when the owner it was made in goes, for a watcher that never stops', () => {
    const [count, setCount] = createSignal(1)
    /** @type {number[]} */
    const heard = []
    const dispose = createRoot((disposeRoot) => {
      const value = toObservable(count)
      value.watch(() => {
        heard.push(value.get())
      })
      return disposeRoot
    })
    setCount(2)
    flush()
    dispose()
    setCount(3)
    flush()
    expect(heard).toEqual([2])
  })

  test('gives a memo of keys as RenderedKeys', () => {
    const [keys, setKeys] = createSignal(['a', 'b'])
    const rendered = toRenderedKeys(createRoot(() => createMemo(keys)))
    /** @type {(readonly string[])[]} */
    const heard = []
    rendered.watch(() => {
      heard.push(rendered.keys())
    })
    setKeys(['b'])
    flush()
    expect(heard).toEqual([['b']])
  })
})

describe('toValue and toSet', () => {
  test('read a signal untracked, and store a function as a value rather than calling it', () => {
    /** @type {Signal<(() => string) | undefined>} */
    const [action, setAction] = createSignal()
    const value = toValue(action)
    const set = toSet(setAction)
    let runs = 0
    createRoot(() => {
      adapter.renderEffect(
        () => {
          runs += 1
          return value()
        },
        () => {
          // Only whether the computation reruns is checked
        },
        false,
      )
    })
    set(() => 'second')
    flush()
    expect(value()?.()).toBe('second')
    expect(runs).toBe(1)
  })
})

describe('fromObservable', () => {
  test('follows an Observable, reruns only for another value, and stops listening with its owner', () => {
    const active = observable('a')
    let listening = 0
    const counted = {
      get: active.get,
      watch: (/** @type {() => void} */ listener) => {
        listening += 1
        const stop = active.watch(listener)
        return () => {
          listening -= 1
          stop()
        }
      },
    }
    /** @type {string[]} */
    const seen = []
    const dispose = createRoot((disposeRoot) => {
      const value = fromObservable(counted)
      adapter.renderEffect(
        value,
        (shown) => {
          seen.push(shown)
        },
        false,
      )
      return disposeRoot
    })
    active.set('b')
    flush()
    active.set('b')
    flush()
    expect(seen).toEqual(['a', 'b'])
    expect(listening).toBe(1)
    dispose()
    expect(listening).toBe(0)
    active.set('c')
    flush()
    expect(seen).toEqual(['a', 'b'])
  })
})
