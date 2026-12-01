/**
 * What a person means by each input in each context, as evidence: each time a scheme's meaning of an input runs, the
 * person's reaction counts for it (they carry on) or against it (Escape, undo). Recent evidence outweighs old: a
 * record's weight halves after `halfLife` more records in the same context. Where it is kept is the app's: a store it
 * reads and writes whole (plain data, so it can be saved anywhere).
 */

/**
 * One scheme's meaning of one input in one context: its weight, as of the context's clock then
 * @typedef {Readonly<{ weight: number, at: number }>} Kept
 */

/**
 * Every context's evidence: its clock (how many records it has), and each scheme's records, by input
 * @typedef {Readonly<Record<string, Readonly<{ clock: number,
 *   schemes: Readonly<Record<string, Readonly<Record<string, Kept>>>> }>>>} EvidenceState
 */

/** Records in a context after which an old one weighs half **(P)** */
const HALF_LIFE = 100

/**
 * Keeps evidence
 * @param {Readonly<{ state: Readonly<{ get: () => EvidenceState, set: (state: EvidenceState) => void }>,
 *   halfLife?: number }>} options - Where it is kept (the app's; it starts as `{}`); and after how many records in a
 *   context an old one weighs half (default 100)
 * @returns {Readonly<{
 *   of: (scheme: string, input: string, context: string) => number,
 *   scheme: (scheme: string, context: string) => number,
 *   record: (scheme: string, input: string, context: string, weight: number) => void,
 * }>} The evidence for a scheme's meaning of an input in a context now (positive for, negative against); the evidence
 *   for a scheme over every input in a context; and recording evidence (1 for, -1 against)
 */
function schemeEvidence({ halfLife = HALF_LIFE, state }) {
  /**
   * @param {EvidenceState[string] | undefined} context - A context's evidence
   * @param {Kept | undefined} kept - A record
   * @returns {number} Its weight now
   */
  const now = (context, kept) =>
    context === undefined || kept === undefined ? 0 : kept.weight * 2 ** ((kept.at - context.clock) / halfLife)
  return {
    of(scheme, input, context) {
      const kept = state.get()[context]
      return now(kept, kept?.schemes[scheme]?.[input])
    },
    record(scheme, input, context, weight) {
      const all = state.get()
      const kept = all[context]
      const clock = (kept?.clock ?? 0) + 1
      const inputs = kept?.schemes[scheme]
      const before = now(kept, inputs?.[input]) * 2 ** (-1 / halfLife)
      state.set({
        ...all,
        [context]: {
          clock,
          schemes: { ...kept?.schemes, [scheme]: { ...inputs, [input]: { at: clock, weight: before + weight } } },
        },
      })
    },
    scheme(scheme, context) {
      const kept = state.get()[context]
      return Object.values(kept?.schemes[scheme] ?? {}).reduce((sum, each) => sum + now(kept, each), 0)
    },
  }
}

export { schemeEvidence }
