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
export type Slots = Readonly<{
    ids: Readonly<Record<string, string>>;
    placed: readonly string[];
}>;
export type SlotsStore = Readonly<{
    get: () => Readonly<Record<string, Slots>>;
    set: (state: Readonly<Record<string, Slots>>) => void;
}>;
export type Usage = Readonly<{
    score: (contexts: readonly string[], id: string) => number;
    use: (contexts: readonly string[], id: string, weight?: number) => void;
}>;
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
declare function adaptiveSlots({ count, prior, ratio, state, usage }: Readonly<{
    count: number;
    usage: Usage;
    state: SlotsStore;
    ratio?: number;
    prior?: number;
}>): Readonly<{
    arrange: (contexts: readonly string[], available: readonly string[], initial: () => readonly (string | undefined)[]) => readonly (string | undefined)[];
    place: (context: string, id: string, slot: number) => void;
    release: (context: string, id: string) => void;
}>;
export { adaptiveSlots };
