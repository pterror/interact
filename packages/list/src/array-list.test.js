import { describe, expect, test } from 'bun:test'

import { arrayList } from './array-list.js'

describe('arrayList', () => {
  test('gives its keys and tells watchers when they change', () => {
    const list = arrayList(['a', 'b'])
    let heard = 0
    list.watch(() => {
      heard += 1
    })
    list.set(['b', 'c'])
    expect(list.keys()).toEqual(['b', 'c'])
    expect(heard).toBe(1)
  })

  test('holds only keys it has', () => {
    const list = arrayList(['a', 'b'])
    expect(list.track('z', 'next').get()).toBeUndefined()
    const tracked = list.track('a', 'next')
    tracked.set('z')
    expect(tracked.get()).toBe('a')
    tracked.set('b')
    expect(tracked.has('b')).toBe(true)
    tracked.set(undefined)
    expect(tracked.get()).toBeUndefined()
  })

  test('tells a held key change with the key it left and the key it arrived at', () => {
    const list = arrayList(['a', 'b'])
    const tracked = list.track('a', 'next')
    /** @type {(readonly string[])[]} */
    const heard = []
    tracked.watch((keys) => {
      heard.push(keys)
    })
    tracked.set('b')
    tracked.set('b')
    tracked.set(undefined)
    expect(heard).toEqual([['a', 'b'], ['b']])
  })

  test('moves a held key whose item is removed, before anyone hears of the edit', () => {
    const list = arrayList(['a', 'b', 'c', 'd'])
    const next = list.track('b', 'next')
    const previous = list.track('c', 'previous')
    const none = list.track('b', 'none')
    /** @type {(string | undefined)[]} */
    const seen = []
    list.watch(() => {
      seen.push(next.get(), previous.get(), none.get())
    })
    list.set(['a', 'd'])
    expect(seen).toEqual(['d', 'a', undefined])
  })

  test('moves a held key the other way at the ends, and to none when the list empties', () => {
    const list = arrayList(['a', 'b', 'c'])
    const last = list.track('c', 'next')
    const first = list.track('a', 'previous')
    list.set(['b'])
    expect([last.get(), first.get()]).toEqual(['b', 'b'])
    list.set([])
    expect([last.get(), first.get()]).toEqual([undefined, undefined])
  })
})
