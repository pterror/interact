/**
 * A listbox's commands, which take effect in the order they are given, whenever answers come: a command that isn't
 * ready (the widget's `ready` says, from the answers it reads) waits, and every command after it waits behind it. Once
 * a step is done, the commands waiting take effect, in order, as long as the first is ready.
 */

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { Result } from './routes.js' */

/**
 * A command, with what the input that made it says: the option it hit (`null`: none), the text it types (`''`: none),
 * and when
 * @template K
 * @typedef {Readonly<{ type: 'command', command: K, item: ItemId | null, text: string, now: number }>} CommandInput
 */

/**
 * Where the commands waiting hand on: whether a command is ready, and the widget's way of giving it effect
 * @template I, S, Q, E
 * @typedef {Readonly<{
 *   ready(state: S, input: Q): boolean,
 *   commanded(w: CommandsWiring<I, S, Q, E>, impl: I, state: S, input: Q): Result<S, E>,
 * }>} CommandsWiring
 */

/**
 * Gives the commands waiting effect, in order, as long as the first is ready
 * @template I, Q, E
 * @template {Readonly<{ waiting: readonly Q[] }>} S
 * @param {CommandsWiring<I, S, Q, E>} w - The widget's wiring
 * @param {I} impl - The implementations
 * @param {S} state - The state
 * @param {readonly E[]} out - Effects so far
 * @returns {Result<S, E>} The state after
 */
function drain(w, impl, state, out) {
  const [first] = state.waiting
  if (first === undefined || !w.ready({ ...state, waiting: [] }, first)) {
    return [state, out]
  }
  const [next, made] = w.commanded(w, impl, { ...state, waiting: state.waiting.slice(1) }, first)
  return drain(w, impl, next, [...out, ...made])
}

export { drain }
