/**
 * The property test of C2: a module's `step` is a pure function of its state and input, and its readers of their
 * arguments. Random runs reach states; at each one, `step` is called twice on deep copies of the same state and input
 * and must give deep-equal results, and each reader is called twice on deep-equal states and must agree.
 */

import { expect } from 'bun:test'

import { random } from './test-random.js'

/**
 * @template S, I
 * @typedef {Readonly<{
 *   step: (state: S, input: I) => readonly [S, readonly unknown[]],
 * }>} Pure
 */

/**
 * @template S, I
 * @param {Pure<S, I>} module - The module
 * @param {() => readonly [S, readonly unknown[]]} init - Its first state, as `init` gives it
 * @param {(draw: () => number, state: S) => I} randomInput - A random input in a state
 * @param {(state: S) => unknown} read - Every reader's answer in a state (one record of them)
 * @param {Readonly<{ runs: number, inputs: number }>} size - How many runs, and inputs per run
 * @returns {void}
 */
function checkPure(module, init, randomInput, read, size) {
  for (const seed of Array.from({ length: size.runs }, (_, at) => at + 1)) {
    const draw = random(seed)
    let [state] = init()
    for (let made = 0; made < size.inputs; made += 1) {
      const input = randomInput(draw, state)
      const one = module.step(structuredClone(state), structuredClone(input))
      const two = module.step(structuredClone(state), structuredClone(input))
      expect(two).toEqual(one)
      expect(read(structuredClone(state))).toEqual(read(state))
      ;[state] = module.step(state, input)
    }
  }
}

export { checkPure }
