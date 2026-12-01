/**
 * A layout docking items to the sides of a container, in order: each takes its extent along its side from what the
 * items before it left, and an item docked to `fill` takes what is left (a dock of panels, a window manager's struts).
 * It is a Place by key, for place() with each key as its own position.
 */
export type Side = 'left' | 'right' | 'top' | 'bottom' | 'fill';
export type Rect = Readonly<{
    x: number;
    y: number;
    width: number;
    height: number;
}>;
export type DockOptions<K> = Readonly<{
    keys: () => readonly K[];
    size: () => Readonly<{
        width: number;
        height: number;
    }>;
    sideOf: (key: K) => Side;
    extentOf: (key: K) => number;
    watch: (listener: () => void) => () => void;
}>;
/** @typedef {'left' | 'right' | 'top' | 'bottom' | 'fill'} Side */
/**
 * @typedef {Readonly<{ x: number, y: number, width: number, height: number }>} Rect
 */
/**
 * @template K
 * @typedef {Readonly<{
 *   keys: () => readonly K[],
 *   size: () => Readonly<{ width: number, height: number }>,
 *   sideOf: (key: K) => Side,
 *   extentOf: (key: K) => number,
 *   watch: (listener: () => void) => () => void,
 * }>} DockOptions
 */
/**
 * Docks items
 * @template K
 * @param {DockOptions<K>} options - The items, in docking order; the container's size; each item's side, and its
 *   extent across that side in px (ignored for `fill`); and hearing any of these change
 * @returns {Readonly<{ place: (key: K) => Rect, watch: (listener: () => void) => () => void }>} The Place: an item
 *   docked nowhere, or past the space, is empty at the corner it would have had
 */
declare function dock<K>({ extentOf, keys, sideOf, size, watch }: DockOptions<K>): Readonly<{
    place: (key: K) => Rect;
    watch: (listener: () => void) => () => void;
}>;
export { dock };
