import { describe, expect, mock, test } from 'bun:test'

import { recording } from './recording.js'

const PAUSE = 20
const LONGER = 40

/**
 * A recording of string slots, noting what it records
 * @param {Partial<Parameters<typeof recording<string>>[0]>} [options] - More options
 * @returns {Readonly<{ done: ReturnType<typeof mock<(slot: string, binding: string) => void>>,
 *   rec: ReturnType<typeof recording<string>> }>} The recording, and what it recorded
 */
function recorded(options = {}) {
  const done = mock((/** @type {string} */ _slot, /** @type {string} */ _binding) => undefined)
  return { done, rec: recording({ done, pause: PAUSE, ...options }) }
}

describe('recording', () => {
  test('records one press into the started slot', () => {
    const { done, rec } = recorded()
    rec.receive('k')
    rec.start('save')
    expect(rec.get()).toEqual({ slot: 'save', suffix: '' })
    rec.receive('ctrl+s')
    expect([done.mock.calls, rec.get()]).toEqual([[['save', 'ctrl+s']], undefined])
  })

  test('applies the captured suffix to the binding', () => {
    const { done, rec } = recorded()
    rec.start('a')
    rec.capture(':hold')
    rec.receive('k')
    rec.start('b')
    rec.capture(':up')
    rec.receive('k:up')
    rec.start('c')
    rec.capture(':tap')
    rec.capture(':tap')
    rec.receive('k')
    expect(done.mock.calls).toEqual([
      ['a', 'k:hold'],
      ['b', 'k:up'],
      ['c', 'k'],
    ])
  })

  test('skips bindings that cannot take the suffix', () => {
    const { done, rec } = recorded({ takesSuffix: (_slot, binding) => !binding.startsWith('scroll') })
    rec.start('a')
    rec.capture(':hold')
    rec.receive('scrollup')
    rec.receive('middle')
    expect(done.mock.calls).toEqual([['a', 'middle:hold']])
  })

  test('records steps until finished', () => {
    const { done, rec } = recorded()
    rec.start('a')
    rec.capture(':up')
    rec.toggleSteps()
    expect(rec.get()).toEqual({ slot: 'a', steps: [], suffix: '' })
    rec.finish()
    rec.receive('g')
    rec.receive('i')
    expect(rec.get()).toEqual({ slot: 'a', steps: ['g', 'i'], suffix: '' })
    rec.finish()
    expect(done.mock.calls).toEqual([['a', 'g i']])
    rec.start('b')
    rec.toggleSteps()
    rec.capture(':hold')
    expect(rec.get()).toEqual({ slot: 'b', suffix: ':hold' })
  })

  test('finishes steps after a pause unless stopped', async () => {
    const { done, rec } = recorded()
    rec.start('a')
    rec.toggleSteps()
    rec.receive('g')
    await Bun.sleep(LONGER)
    rec.start('b')
    rec.toggleSteps()
    rec.receive('h')
    rec.stop()
    await Bun.sleep(LONGER)
    expect(done.mock.calls).toEqual([['a', 'g']])
  })

  test('notifies watchers at each change', () => {
    const { rec } = recorded()
    const listener = mock(() => undefined)
    const stop = rec.watch(listener)
    rec.start('a')
    rec.capture(':tap')
    stop()
    rec.stop()
    expect(listener).toHaveBeenCalledTimes(2)
  })
})
