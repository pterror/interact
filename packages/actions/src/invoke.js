/**
 * Running an action with what it needs. An action names the arguments it needs; one triggered without them all (move,
 * chosen from a palette or a marking menu, has no destination yet) gets each one it lacks from `ask`, in order. How
 * an argument is got is the app's, by the action and by how it was triggered: a destination is the drop when moved by
 * dragging, the next place clicked after a marking menu, a picker after the palette. Asking and running are one piece
 * of pending work: cancelling it (Escape) or a failed or refused ask stops it, and nothing runs. The action sees the
 * same signal while it runs, so a long one can be called off too.
 */

/**
 * An argument an action needs: its name, and anything else the app's asks read
 * @typedef {Readonly<{ name: string }>} Param
 */

/**
 * What an ask is told: the action, the arguments it has so far, how it was triggered, and the signal that stops it
 * @template {Param} P
 * @typedef {Readonly<{ action: Action<P>, given: Readonly<Record<string, unknown>>, trigger: unknown,
 *   signal: AbortSignal }>} Asking
 */

/**
 * Getting one argument: its value later (refused if the person called it off), or none when this ask doesn't get this
 * argument for this trigger
 * @template {Param} P
 * @typedef {(param: P, asking: Asking<P>) => PromiseLike<unknown> | undefined} Ask
 */

/**
 * An action: its id, the arguments it needs, and what it does with them, how it was triggered and the signal that
 * stops it
 * @template {Param} P
 * @typedef {Readonly<{
 *   id: string,
 *   needs?: readonly P[],
 *   run: (args: Readonly<Record<string, unknown>>, context: Readonly<{ trigger: unknown, signal: AbortSignal }>) => unknown,
 * }>} Action
 */

/**
 * Starting a piece of pending work (pending()'s `start`)
 * @typedef {() => Readonly<{ signal: AbortSignal, done: () => void }>} Start
 */

/**
 * What came of invoking an action: it ran, with what it gave back; or it didn't (cancelled, refused, or an argument
 * nothing asks for)
 * @typedef {Readonly<{ ran: true, result: unknown }> | Readonly<{ ran: false }>} Outcome
 */

/** @type {Outcome} */
const NOT_RUN = { ran: false }

/**
 * Invokes actions, asking for what they lack
 * @template {Param} P
 * @param {Readonly<{ ask: Ask<P>, start: Start }>} options - Getting an argument; and starting pending work, which
 *   cancelling stops (pending()'s `start`)
 * @returns {(action: Action<P>, how: Readonly<{ given?: Readonly<Record<string, unknown>>, trigger: unknown }>) =>
 *   Promise<Outcome>} Invoking an action with the arguments given and how it was triggered: once it has run, or
 *   hasn't
 */
function invoke({ ask, start }) {
  return async (action, { given = {}, trigger }) => {
    const work = start()
    const { signal } = work
    /** @type {PromiseWithResolvers<never>} */
    const stopped = Promise.withResolvers()
    signal.addEventListener('abort', () => {
      stopped.reject(signal.reason)
    })
    void stopped.promise.catch(() => undefined)
    try {
      /** @type {Record<string, unknown>} */
      const args = { ...given }
      for (const param of action.needs ?? []) {
        if (!(param.name in args)) {
          const asked = ask(param, { action, given: { ...args }, signal, trigger })
          if (asked === undefined) {
            return NOT_RUN
          }
          // oxlint-disable-next-line no-await-in-loop -- each ask sees the arguments got before it
          args[param.name] = await Promise.race([asked, stopped.promise])
        }
      }
      const result = await action.run(args, { signal, trigger })
      return { ran: true, result }
    } catch {
      return NOT_RUN
    } finally {
      work.done()
    }
  }
}

/**
 * Asks in turn: the first ask that gets an argument for this trigger gets it
 * @template {Param} P
 * @param {readonly Ask<P>[]} asks - The asks, first first
 * @returns {Ask<P>} One ask
 */
function firstAsk(asks) {
  return (param, asking) => {
    for (const each of asks) {
      const asked = each(param, asking)
      if (asked !== undefined) {
        return asked
      }
    }
    return undefined
  }
}

export { firstAsk, invoke }
