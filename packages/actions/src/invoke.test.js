import { describe, expect, test } from 'bun:test'

import { firstAsk, invoke } from './invoke.js'
import { pending } from './pending.js'

/**
 * A move that needs a destination, noting what it ran with
 * @returns {Readonly<{ action: import('./invoke.js').Action<Readonly<{ name: string }>>, ran: unknown[] }>} The action,
 *   and the arguments of each run
 */
function moveAction() {
  /** @type {unknown[]} */
  const ran = []
  return {
    action: {
      id: 'move',
      needs: [{ name: 'what' }, { name: 'to' }],
      run(args) {
        ran.push(args)
        return 'moved'
      },
    },
    ran,
  }
}

describe('invoke', () => {
  test('runs at once with every argument given', async () => {
    const work = pending()
    const { action, ran } = moveAction()
    const outcome = await invoke({ ask: () => undefined, start: work.start })(action, {
      given: { to: 'b', what: 'a' },
      trigger: 'drag',
    })
    expect([outcome, ran, work.active.get()]).toEqual([{ ran: true, result: 'moved' }, [{ to: 'b', what: 'a' }], false])
  })

  test('asks for what is missing, by trigger, seeing what came before', async () => {
    const work = pending()
    const { action, ran } = moveAction()
    /** @type {unknown[]} */
    const asked = []
    const ask = firstAsk([
      (param, { trigger }) =>
        trigger === 'palette' ? undefined : Promise.resolve(`${param.name} by ${String(trigger)}`),
      (param, { given }) => {
        asked.push(given)
        return Promise.resolve(`${param.name} picked`)
      },
    ])
    const running = invoke({ ask, start: work.start })(action, { given: { what: 'a' }, trigger: 'palette' })
    expect(work.active.get()).toBe(true)
    await running
    await invoke({ ask, start: work.start })(action, { trigger: 'menu' })
    expect([ran, asked, work.active.get()]).toEqual([
      [
        { to: 'to picked', what: 'a' },
        { to: 'to by menu', what: 'what by menu' },
      ],
      [{ what: 'a' }],
      false,
    ])
  })

  test('runs nothing when cancelled, refused, or nothing asks', async () => {
    const work = pending()
    const { action, ran } = moveAction()
    const never = invoke({ ask: () => Promise.withResolvers().promise, start: work.start })(action, { trigger: 'menu' })
    expect(work.cancel()).toBe(true)
    const refused = invoke({ ask: () => Promise.reject(new Error('off')), start: work.start })(action, {
      trigger: 'menu',
    })
    const unasked = invoke({ ask: () => undefined, start: work.start })(action, { trigger: 'menu' })
    expect([await never, await refused, await unasked, ran, work.cancel()]).toEqual([
      { ran: false },
      { ran: false },
      { ran: false },
      [],
      false,
    ])
  })

  test('gives the action the signal that cancelling stops', async () => {
    const work = pending()
    /** @type {AbortSignal[]} */
    const signals = []
    const running = invoke({ ask: () => undefined, start: work.start })(
      {
        id: 'long',
        async run(_args, { signal }) {
          signals.push(signal)
          await Bun.sleep(5)
        },
      },
      { trigger: 'key' },
    )
    work.cancel()
    await running
    expect(signals.map((signal) => signal.aborted)).toEqual([true])
  })
})
