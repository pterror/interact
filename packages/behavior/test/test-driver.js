/**
 * Runs a module in a test: keeps its state, hands it inputs, and keeps the questions it has out, which the test answers
 * when it chooses.
 */

/**
 * @template S, I, E
 * @typedef {Readonly<{ step: (state: S, input: I) => readonly [S, readonly E[]] }>} Stepping
 */

/**
 * @template S, I, E
 * @param {Stepping<S, I, E>} module - The module
 * @param {readonly [S, readonly E[]]} first - What its `init` gave
 * @returns {Readonly<{
 *   state: () => S,
 *   send: (input: I) => readonly E[],
 *   effects: readonly E[],
 *   questions: () => readonly E[],
 * }>} The run: its state now, sending an input (its effects), every effect so far, and the questions not yet answered
 *   in full, failed, ended or canceled
 */
function drive(module, first) {
  let [state] = first
  /** @type {E[]} */
  const effects = [...first[1]]
  /** @type {Map<number, E>} */
  const out = new Map()
  /** @param {readonly E[]} made - Effects made */
  const track = (made) => {
    for (const effect of made) {
      if (isRecord(effect) && 'question' in effect && typeof effect['id'] === 'number') {
        out.set(effect['id'], effect)
      }
      if (isRecord(effect) && typeof effect['cancel'] === 'number') {
        out.delete(effect['cancel'])
      }
    }
  }
  track(first[1])
  return {
    effects,
    questions: () => [...out.values()],
    send(input) {
      if (isRecord(input)) {
        const settled =
          'answer' in input && input['more'] !== true ? input['answer'] : (input['failed'] ?? input['ended'])
        if (typeof settled === 'number') {
          out.delete(settled)
        }
      }
      const [next, made] = module.step(state, input)
      state = next
      effects.push(...made)
      track(made)
      return made
    },
    state: () => state,
  }
}

/**
 * @param {unknown} value - A value
 * @returns {value is Readonly<Record<string, unknown>>} Whether it is a record
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export { drive }
