import { describe, expect, test } from 'bun:test'

import { debounce } from './debounce.js'
import { observable } from './observable.js'

const DELAY = 10
const LONGER = 40

describe('debounce', () => {
  test('hands on the value once it settles', async () => {
    const typed = observable('')
    /** @type {string[]} */
    const handed = []
    const debounced = debounce({
      delay: DELAY,
      set: (value) => {
        handed.push(value)
      },
      value: typed,
    })
    typed.set('I')
    typed.set('Il')
    typed.set('Ils')
    expect([handed, debounced.pending()]).toEqual([[], true])
    await Bun.sleep(LONGER)
    expect([handed, debounced.pending()]).toEqual([['Ils'], false])
    debounced.stop()
  })

  test('settles a waiting change on flush or stop', async () => {
    const typed = observable('')
    /** @type {string[]} */
    const handed = []
    const debounced = debounce({
      delay: DELAY,
      set: (value) => {
        handed.push(value)
      },
      value: typed,
    })
    debounced.flush()
    typed.set('Ilse')
    debounced.flush()
    expect([handed, debounced.pending()]).toEqual([['Ilse'], false])
    await Bun.sleep(LONGER)
    expect(handed).toEqual(['Ilse'])
    typed.set('Ilse V')
    debounced.stop()
    typed.set('Ilse Va')
    await Bun.sleep(LONGER)
    expect([handed, debounced.pending()]).toEqual([['Ilse'], false])
  })
})
