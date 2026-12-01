/**
 * How much a person uses each action, by context, with recent use outweighing old: each use's weight halves after
 * `halfLife` more uses in the same context. Contexts are opaque keys the app chooses, asked about as a chain from the
 * most specific (a thing) to the most general (its type, then everywhere); a use is counted in each. A score is the
 * most specific context's share of use, drawn toward the next context's by how little the specific one has seen
 * (shrinkage), so a thing used twice isn't judged by two uses, and its own habits take over as they build up. Where it
 * is kept is the app's: a store it reads and writes whole.
 */
export type Use = Readonly<{
    weight: number;
    at: number;
}>;
export type UsageState = Readonly<Record<string, Readonly<{
    clock: number;
    uses: Readonly<Record<string, Use>>;
}>>>;
export type UsageStore = Readonly<{
    get: () => UsageState;
    set: (state: UsageState) => void;
}>;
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
declare function usage({ halfLife, state, strength }: Readonly<{
    state: UsageStore;
    halfLife?: number;
    strength?: number;
}>): Readonly<{
    use: (contexts: readonly string[], id: string, weight?: number) => void;
    score: (contexts: readonly string[], id: string) => number;
}>;
export { usage };
