import { describe, expect, test } from 'bun:test'

import { collapse } from './collapse.js'
import { keySet } from './key-set.js'
import { observable } from './observable.js'

describe('keySet', () => {
  test('tells each key added or deleted', () => {
    /** @type {ReturnType<typeof keySet<string>>} */
    const keys = keySet()
    /** @type {(readonly string[] | undefined)[]} */
    const heard = []
    keys.watch((changed) => {
      heard.push(changed)
    })
    keys.add('a')
    keys.add('a')
    keys.delete('b')
    keys.delete('a')
    expect([keys.has('a'), heard]).toEqual([false, [['a'], ['a']]])
  })
})

/**
 * Regions over keys with "/" between levels
 * @returns {Readonly<{ active: ReturnType<typeof observable<string | undefined>>, closed: ReturnType<typeof keySet<string>>,
 *   regions: ReturnType<typeof collapse<string>> }>} Them
 */
function setup() {
  /** @type {typeof observable<string | undefined>} */
  const keyObservable = observable
  const active = keyObservable('a/b/c')
  /** @type {ReturnType<typeof keySet<string>>} */
  const closed = keySet()
  const regions = collapse({
    active,
    closed,
    inside: (key, region) => Promise.resolve(key.startsWith(`${region}/`)),
  })
  return { active, closed, regions }
}

describe('collapse', () => {
  test("moves the active key to a closing region's head", async () => {
    const { active, closed, regions } = setup()
    await regions.close('a/b')
    expect([active.get(), closed.has('a/b')]).toEqual(['a/b', true])
    regions.open('a/b')
    expect(closed.has('a/b')).toBe(false)
  })

  test('leaves an active key outside the region alone', async () => {
    const { active, closed, regions } = setup()
    await regions.close('x')
    expect([active.get(), closed.has('x')]).toEqual(['a/b/c', true])
  })
})
