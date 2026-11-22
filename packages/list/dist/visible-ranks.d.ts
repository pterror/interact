/**
 * The ranks in view: from the pixels in view, a layout and how many items there are.
 */
export type Observable<T> = Readonly<{
    get: () => T;
    watch: (listener: () => void) => () => void;
}>;
export type Ranks = Readonly<{
    from: number;
    to: number;
}>;
export type VisibleRanksOptions = Readonly<{
    visible: Observable<Readonly<{
        start: number;
        end: number;
    }>>;
    layout: Readonly<{
        ranksIn: (start: number, end: number, count: number) => Ranks;
        watch: (listener: () => void) => () => void;
    }>;
    count: Observable<number>;
}>;
/**
 * @template T
 * @typedef {Readonly<{ get: () => T, watch: (listener: () => void) => () => void }>} Observable
 */
/**
 * @typedef {Readonly<{ from: number, to: number }>} Ranks
 */
/**
 * @typedef {Readonly<{
 *   visible: Observable<Readonly<{ start: number, end: number }>>,
 *   layout: Readonly<{ ranksIn: (start: number, end: number, count: number) => Ranks,
 *     watch: (listener: () => void) => () => void }>,
 *   count: Observable<number>,
 * }>} VisibleRanksOptions
 */
/**
 * Follows the ranks in view
 * @param {VisibleRanksOptions} options - What is in view, the layout, and the count
 * @returns {Observable<Ranks>} The ranks from `from` up to `to`
 */
declare function visibleRanks({ count, layout, visible }: VisibleRanksOptions): Observable<Ranks>;
export { visibleRanks };
