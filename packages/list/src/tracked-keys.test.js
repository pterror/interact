import { describe, expect, test } from 'bun:test'

import { trackedKeys } from './tracked-keys.js'

describe('trackedKeys', () => {
  test('moves a held key to the side it names', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const next = tracking.track('b', 'next')
    const previous = tracking.track('b', 'previous')
    const none = tracking.track('b', 'none')
    const last = tracking.track('d', 'next')
    /** @type {(readonly string[])[]} */
    const heard = []
    next.watch((keys) => {
      heard.push(keys)
    })
    tracking.remove([
      { key: 'b', next: 'c', previous: 'a' },
      { key: 'd', next: undefined, previous: 'c' },
    ])
    expect([next.get(), previous.get(), none.get(), last.get()]).toEqual(['c', 'a', undefined, 'c'])
    expect(heard).toEqual([['b', 'c']])
  })

  test('passes over neighbours removed together', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const next = tracking.track('b', 'next')
    const previous = tracking.track('c', 'previous')
    tracking.remove([
      { key: 'c', next: 'd', previous: 'b' },
      { key: 'b', next: 'c', previous: 'a' },
    ])
    expect([next.get(), previous.get()]).toEqual(['d', 'a'])
  })

  test('goes to none when all neighbours are removed', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const tracked = tracking.track('a', 'next')
    tracking.remove([
      { key: 'a', next: 'b', previous: undefined },
      { key: 'b', next: 'a', previous: 'a' },
    ])
    expect(tracked.get()).toBeUndefined()
  })

  test('moves every hold before any is heard', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const first = tracking.track('a', 'next')
    const second = tracking.track('a', 'previous')
    /** @type {(string | undefined)[]} */
    const seen = []
    first.watch(() => {
      seen.push(first.get(), second.get())
    })
    tracking.remove([{ key: 'a', next: 'b', previous: 'z' }])
    expect(seen).toEqual(['b', 'z'])
  })

  test('refuses a key removed earlier', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const tracked = tracking.track('a', 'none')
    tracking.remove([{ key: 'b', next: 'c', previous: 'a' }])
    tracked.set('b')
    expect(tracked.get()).toBe('a')
    expect(tracking.track('b', 'next').get()).toBeUndefined()
    tracked.set('c')
    expect([tracked.get(), tracked.has('c')]).toEqual(['c', true])
    tracked.set(undefined)
    expect(tracked.get()).toBeUndefined()
  })

  test('holds a removed key once it is added again', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const tracked = tracking.track('a', 'none')
    tracking.remove([{ key: 'b', next: 'c', previous: 'a' }])
    tracked.set('b')
    expect(tracked.get()).toBe('a')
    tracking.add(['b'])
    tracked.set('b')
    expect(tracked.get()).toBe('b')
    expect(tracking.track('b', 'next').get()).toBe('b')
  })
})
