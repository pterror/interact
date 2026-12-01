import { describe, expect, mock, test } from 'bun:test'

import { pending } from './pending.js'

describe('pending', () => {
  test('cancels the latest first, and says when nothing is left', () => {
    const work = pending()
    const heard = mock(() => undefined)
    work.active.watch(heard)
    const first = work.start()
    const second = work.start()
    expect([work.active.get(), heard.mock.calls.length]).toEqual([true, 1])
    expect(work.cancel()).toBe(true)
    expect([first.signal.aborted, second.signal.aborted]).toEqual([false, true])
    first.done()
    expect([work.active.get(), work.cancel(), heard.mock.calls.length]).toEqual([false, false, 2])
  })

  test('forgets work once done, so cancelling skips it', () => {
    const work = pending()
    const first = work.start()
    const second = work.start()
    second.done()
    work.cancel()
    expect([first.signal.aborted, second.signal.aborted]).toEqual([true, false])
  })
})
