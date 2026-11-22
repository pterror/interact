import { describe, expect, test } from 'bun:test'

import { trackedKeys } from './tracked-keys.js'

describe('trackedKeys', () => {
  test('moves a held key whose item is removed to the side it names, and to the other at an end', () => {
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

  test('passes over neighbours removed in the same edit, whatever order they are reported in', () => {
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

  test('goes to none when every neighbour is removed, even when the removals name each other in a loop', () => {
    /** @type {import('./tracked-keys.js').TrackedKeys<string>} */
    const tracking = trackedKeys()
    const tracked = tracking.track('a', 'next')
    tracking.remove([
      { key: 'a', next: 'b', previous: undefined },
      { key: 'b', next: 'a', previous: 'a' },
    ])
    expect(tracked.get()).toBeUndefined()
  })

  test('has every hold moved before any of them is heard', () => {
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

  test('never holds a key removed earlier, as a late answer might set', () => {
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

  test('holds a removed key again once the list has it again, as arrayList does', () => {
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
