/**
 * Which action is in which slot of a marking menu, set by hand at first and then adapted to use. A slot's direction
 * is what a person learns, so slots change seldom and one at a time: an action takes a slot only from the one there
 * that is used least, and only once it is used `ratio` times as much (hysteresis, not a count of uses), and the
 * actions that stay keep their slots. Actions set by hand start with `prior` uses' weight, which fades as real use
 * builds up. An action placed in a slot by the person stays there until released. An action in a slot that doesn't
 * apply now leaves its slot empty rather than lending it, so a direction never means something else for a moment.
 *
 * Slots are kept per context, the first of the chain the app asks with: a type's slots for every thing of that type
 * (one layout to learn), or a thing's own. Scores come from usage() over the whole chain, so a thing's own habits
 * build on its type's.
 */

/**
 * One context's slots: the action in each slot, by slot number, and the actions the person placed by hand
 * @typedef {Readonly<{ ids: Readonly<Record<string, string>>, placed: readonly string[] }>} Slots
 */

/**
 * @typedef {Readonly<{ get: () => Readonly<Record<string, Slots>>, set: (state: Readonly<Record<string, Slots>>) =>
 *   void }>} SlotsStore
 */

/**
 * Scoring and counting uses, as usage() gives them
 * @typedef {Readonly<{
 *   score: (contexts: readonly string[], id: string) => number,
 *   use: (contexts: readonly string[], id: string, weight?: number) => void,
 * }>} Usage
 */

/** How many times as much an action is used before it takes another's slot **(P)** */
const RATIO = 2
/** How many uses' weight an action set by hand starts with **(P)** */
const PRIOR = 5

/**
 * A slot array's actions by slot
 * @param {readonly (string | undefined)[]} slots - A slot array
 * @returns {Record<string, string>} Them
 */
function asRecord(slots) {
  /** @type {Record<string, string>} */
  const ids = {}
  for (const [slot, id] of slots.entries()) {
    if (id !== undefined) {
      ids[String(slot)] = id
    }
  }
  return ids
}

/**
 * Keeps slots
 * @param {Readonly<{ count: number, usage: Usage, state: SlotsStore, ratio?: number, prior?: number }>} options -
 *   How many slots; scoring uses (usage()); where slots are kept (the app's; it starts as `{}`); how many times as much
 *   an action is used before it takes another's slot (default 2); and how many uses' weight one set by hand starts
 *   with (default 5)
 * @returns {Readonly<{
 *   arrange: (contexts: readonly string[], available: readonly string[], initial: () => readonly (string |
 *     undefined)[]) => readonly (string | undefined)[],
 *   place: (context: string, id: string, slot: number) => void,
 *   release: (context: string, id: string) => void,
 * }>} The slots for a chain of contexts, given the actions that apply now and the slots set by hand for a context
 *   seen the first time (empty slots for actions that don't apply); the person placing an action in a slot (the one
 *   there takes its old slot); and letting a placed action adapt again
 */
function adaptiveSlots({ count, prior = PRIOR, ratio = RATIO, state, usage }) {
  /**
   * @param {Readonly<Record<string, string>>} ids - Actions by slot
   * @returns {(string | undefined)[]} Them, as a slot array
   */
  const asArray = (ids) => Array.from({ length: count }, (_unused, slot) => ids[String(slot)])
  /**
   * @param {string} context - The context
   * @param {Slots} slots - Its slots
   * @returns {void}
   */
  const write = (context, slots) => {
    state.set({ ...state.get(), [context]: slots })
  }
  return {
    arrange(contexts, available, initial) {
      const [context] = contexts
      if (context === undefined) {
        return asArray({})
      }
      let kept = state.get()[context]
      if (kept === undefined) {
        const first = initial().slice(0, count)
        for (const id of first) {
          if (id !== undefined) {
            usage.use([context], id, prior)
          }
        }
        kept = { ids: asRecord(first), placed: [] }
      }
      const slots = asArray(kept.ids)
      const placed = new Set(kept.placed)
      /** @type {(id: string) => number} */
      const score = (id) => usage.score(contexts, id)
      const offered = new Set(available)
      const waiting = available.filter((id) => !slots.includes(id)).toSorted((a, b) => score(b) - score(a))
      for (const [slot, id] of slots.entries()) {
        if (id === undefined && waiting.length > 0) {
          slots[slot] = waiting.shift()
        }
      }
      for (const best of waiting) {
        /** @type {number | undefined} */
        let weakest = undefined
        for (const [slot, id] of slots.entries()) {
          if (
            id !== undefined &&
            !placed.has(id) &&
            (weakest === undefined || score(id) < score(slots[weakest] ?? ''))
          ) {
            weakest = slot
          }
        }
        if (weakest === undefined || score(best) <= ratio * score(slots[weakest] ?? '')) {
          break
        }
        slots[weakest] = best
      }
      const ids = asRecord(slots)
      if (state.get()[context] === undefined || JSON.stringify(ids) !== JSON.stringify(kept.ids)) {
        write(context, { ids, placed: kept.placed })
      }
      return slots.map((id) => (id !== undefined && offered.has(id) ? id : undefined))
    },
    place(context, id, slot) {
      const kept = state.get()[context] ?? { ids: {}, placed: [] }
      const slots = asArray(kept.ids)
      const from = slots.indexOf(id)
      const there = slots[slot]
      if (from !== -1) {
        slots[from] = there
      }
      slots[slot] = id
      write(context, { ids: asRecord(slots), placed: [...new Set([...kept.placed, id])] })
    },
    release(context, id) {
      const kept = state.get()[context]
      if (kept !== undefined) {
        write(context, { ids: kept.ids, placed: kept.placed.filter((each) => each !== id) })
      }
    },
  }
}

export { adaptiveSlots }
