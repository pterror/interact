/**
 * Places each element where the layout puts its position, so no element moves another. A position is whatever the
 * layout places by: a rank (rows, cards, radial), or the key itself (freeform, dock: `rank: (key) => key`). A list counted from its bottom (rank
 * 0 lowest, as a chat is) places from the container's bottom edge.
 */
export type Rect = Readonly<{
    x: number;
    y: number;
    width?: number;
    height?: number;
}>;
export type PlaceOptions<K, R = number> = Readonly<{
    rank: Readonly<{
        rank: (key: K) => R | undefined;
        watchRanks: (listener: () => void) => () => void;
    }>;
    layout: Readonly<{
        place: (rank: R) => Rect;
        watch: (listener: () => void) => () => void;
    }>;
    edge?: 'top' | 'bottom';
    unsized?: 'stretch' | 'content';
}>;
/**
 * Where an item goes, in pixels: `y` from the container's edge the list is counted from to the item's edge on that
 * side; no width means as wide as `unsized` says, no height as tall as its content
 * @typedef {Readonly<{ x: number, y: number, width?: number, height?: number }>} Rect
 */
/**
 * @template K
 * @template [R=number]
 * @typedef {Readonly<{
 *   rank: Readonly<{ rank: (key: K) => R | undefined, watchRanks: (listener: () => void) => () => void }>,
 *   layout: Readonly<{ place: (rank: R) => Rect, watch: (listener: () => void) => () => void }>,
 *   edge?: 'top' | 'bottom',
 *   unsized?: 'stretch' | 'content',
 * }>} PlaceOptions
 */
/**
 * Places elements by position. The container is their containing block
 * @template K
 * @template [R=number]
 * @param {PlaceOptions<K, R>} options - Each drawn key's position (its rank, or the key), the layout, and the edge the list is counted from (`top`
 *   by default; `bottom`, the layout's `y` read up from the container's bottom); and what a place with no width means:
 *   as wide as the container (`stretch`, the default, a list's rows) or as its content (`content`, a freeform canvas)
 * @returns {Readonly<{ apply: (key: K, element: Element) => void,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void }>} The facet
 */
declare function place<K, R = number>({ edge, layout, rank, unsized }: PlaceOptions<K, R>): Readonly<{
    apply: (key: K, element: Element) => void;
    watch: (listener: (keys?: readonly K[]) => void) => () => void;
}>;
export { place };
