/**
 * How much a person uses each action, by context, with recent use outweighing old: each use's weight halves after
 * `halfLife` more uses in the same context. Contexts are opaque keys the app chooses, asked about as a chain from the
 * most specific (a thing) to the most general (its type, then everywhere); a use is counted in each. A score is the
 * most specific context's share of use, drawn toward the next context's by how little the specific one has seen
 * (shrinkage), so a thing used twice isn't judged by two uses, and its own habits take over as they build up. Where it
 * is kept is the app's: a store it reads and writes whole.
 */

/**
 * One action's use in one context: its weight, as of the context's clock then
 * @typedef {Readonly<{ weight: number, at: number }>} Use
 */

/**
 * Every context's uses: its clock (how many uses it has counted), and each action's use
 * @typedef {Readonly<Record<string, Readonly<{ clock: number, uses: Readonly<Record<string, Use>> }>>>} UsageState
 */

/**
 * @typedef {Readonly<{ get: () => UsageState, set: (state: UsageState) => void }>} UsageStore
 */

/** Uses in a context after which an old use weighs half **(P)** */
const HALF_LIFE = 50
/** How many uses a context's own count weighs as against the next context's estimate **(P)** */
const STRENGTH = 2

/**
 * Counts uses
 * @param {Readonly<{ state: UsageStore, halfLife?: number, strength?: number }>} options - Where uses are kept (the
 *   app's; it starts as `{}`); after how many uses in a context an old use weighs half (default 50); and how many uses
 *   a context must see before its own count outweighs the next context's (default 2)
 * @returns {Readonly<{
 *   use: (contexts: readonly string[], id: string, weight?: number) => void,
 *   score: (contexts: readonly string[], id: string) => number,
 * }>} Counting a use in each context (by default a weight of 1; more for an app's prior, such as slots set by hand);
 *   and an action's score in the first context of a chain, between 0 and 1
 */
function usage({ halfLife = HALF_LIFE, state, strength = STRENGTH }) {
  /**
   * @param {UsageState[string] | undefined} context - A context's uses
   * @param {string} id - An action
   * @returns {number} Its weight now
   */
  const weightIn = (context, id) => {
    const use = context?.uses[id]
    return use === undefined || context === undefined ? 0 : use.weight * 2 ** ((use.at - context.clock) / halfLife)
  }
  /**
   * @param {UsageState[string] | undefined} context - A context's uses
   * @returns {number} Every action's weight now
   */
  const totalIn = (context) =>
    context === undefined ? 0 : Object.keys(context.uses).reduce((sum, id) => sum + weightIn(context, id), 0)
  return {
    score(contexts, id) {
      const all = state.get()
      let estimate = 0
      for (const key of contexts.toReversed()) {
        const context = all[key]
        estimate = (weightIn(context, id) + strength * estimate) / (totalIn(context) + strength)
      }
      return estimate
    },
    use(contexts, id, weight = 1) {
      /** @type {Record<string, UsageState[string]>} */
      const next = { ...state.get() }
      for (const key of new Set(contexts)) {
        const context = next[key]
        const clock = (context?.clock ?? 0) + 1
        next[key] = {
          clock,
          uses: {
            ...context?.uses,
            [id]: { at: clock, weight: weightIn(context, id) * 2 ** (-1 / halfLife) + weight },
          },
        }
      }
      state.set(next)
    },
  }
}

export { usage }
