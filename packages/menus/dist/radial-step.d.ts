/**
 * Moving through a radial menu's slots, some of which may be empty: round the filled slots, as a Step (Tab and
 * Shift+Tab), and toward a direction (an arrow, a stroke), to the filled slot nearest it.
 */
/**
 * Steps over the slots
 * @template K
 * @param {() => readonly (K | undefined)[]} slots - The slots now, from the top on clockwise, an empty one undefined;
 *   their count is the circle's
 * @returns {Readonly<{ step: (from: K | undefined, by: number) => Promise<K | undefined>,
 *   toward: (slot: number) => K | undefined }>} The Step: `step(none, 1)` is the first filled slot, `step(none, -1)` the
 *   last, `step(k, n)` the filled slot `n` on round from `k`; and the filled slot nearest a slot, clockwise first at
 *   each distance
 */
declare function radialStep<K>(slots: () => readonly (K | undefined)[]): Readonly<{
    step: (from: K | undefined, by: number) => Promise<K | undefined>;
    toward: (slot: number) => K | undefined;
}>;
export { radialStep };
