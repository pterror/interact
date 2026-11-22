/**
 * Room made where a drag would land: the items between the dragged item's place and where it would land drawn moved
 * one place, by their `translate`, towards the place it leaves, sliding there. Dropped or cancelled, they stay drawn
 * where they are until the drag ends, then slide from there to where they are laid out: nowhere, if the reorder put
 * them where they were drawn; back, if it was refused or the drag cancelled. It sets the `translate` of items other
 * than the dragged one, and no other style.
 *
 * One place is the distance from the dragged item's start to the next item's (to the previous item's end from its
 * own end, for the last), measured where they are laid out when the drag begins, and again when the dragged item's
 * rank changes under it.
 */
export type Dragging<K> = Readonly<{
    key: K;
    target: K;
    after: boolean;
}>;
export type Motion<K> = Readonly<{
    key: K;
    phase: 'moving' | 'dropped' | 'cancelled' | 'ended';
}>;
export type DisplaceOptions<K> = Readonly<{
    axis: 'x' | 'y';
    rank: Readonly<{
        rank: (key: K) => number | undefined;
    }>;
    duration: number;
}>;
export type Displace<K> = Readonly<{
    apply: (key: K, element: Element) => void;
    watch: (listener: (keys?: readonly K[]) => void) => () => void;
    destroy: (key: K, element: Element) => void;
    onDrag: (at: Dragging<K> | undefined, motion: Motion<K>) => void;
    has: (key: K) => boolean;
}>;
/**
 * Where a drag would land, as drag shows it
 * @template K
 * @typedef {Readonly<{ key: K, target: K, after: boolean }>} Dragging
 */
/**
 * A drag's key and how it stands, as drag shows it
 * @template K
 * @typedef {Readonly<{ key: K, phase: 'moving' | 'dropped' | 'cancelled' | 'ended' }>} Motion
 */
/**
 * @template K
 * @typedef {Readonly<{
 *   axis: 'x' | 'y',
 *   rank: Readonly<{ rank: (key: K) => number | undefined }>,
 *   duration: number,
 * }>} DisplaceOptions
 */
/**
 * The facet; showing it a drag (drag's `onDrag`); and whether it draws a key's `translate` now
 * @template K
 * @typedef {Readonly<{
 *   apply: (key: K, element: Element) => void,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void,
 *   destroy: (key: K, element: Element) => void,
 *   onDrag: (at: Dragging<K> | undefined, motion: Motion<K>) => void,
 *   has: (key: K) => boolean,
 * }>} Displace
 */
/**
 * Moves aside the items a drag would pass
 * @template K
 * @param {DisplaceOptions<K>} options - Which way the items run, across (`x`) or down (`y`); each key's rank, at
 *   once; and how long, in ms, items slide (0: they jump)
 * @returns {Displace<K>} The facet, showing it a drag, and whether it draws a key: while the key is moved aside, or
 *   held through a drop, or sliding
 */
declare function displace<K>({ axis, duration, rank }: DisplaceOptions<K>): Displace<K>;
export { displace };
