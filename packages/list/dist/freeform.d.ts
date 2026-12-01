/**
 * A layout where each item is wherever it was put, by key, kept in memory: a freeform canvas. It is a Place by key,
 * for place() with each key as its own position (`rank: { rank: (key) => key, ... }`) and `unsized: 'content'`. An app that keeps positions
 * elsewhere (on its server) gives its own implementation of the same shape.
 */
export type Rect = Readonly<{
    x: number;
    y: number;
    width?: number;
    height?: number;
}>;
/**
 * Where an item goes, in pixels in its container; no width or height means its own size
 * @typedef {Readonly<{ x: number, y: number, width?: number, height?: number }>} Rect
 */
/**
 * Holds positions
 * @template K
 * @param {Iterable<readonly [K, Rect]>} [initial] - Each item's position to start with
 * @returns {Readonly<{
 *   place: (key: K) => Rect,
 *   watch: (listener: (keys?: readonly K[]) => void) => () => void,
 *   set: (key: K, rect: Rect) => void,
 *   moveTo: (key: K, point: Readonly<{ x: number, y: number }>) => void,
 *   moveBy: (key: K, dx: number, dy: number) => void,
 *   delete: (key: K) => void,
 * }>} The Place (an item put nowhere is at the origin); putting an item; moving it to a point or by an amount, its
 *   size kept; and forgetting it. Listeners hear the keys that moved
 */
declare function freeform<K>(initial?: Iterable<readonly [K, Rect]>): Readonly<{
    place: (key: K) => Rect;
    watch: (listener: (keys?: readonly K[]) => void) => () => void;
    set: (key: K, rect: Rect) => void;
    moveTo: (key: K, point: Readonly<{
        x: number;
        y: number;
    }>) => void;
    moveBy: (key: K, dx: number, dy: number) => void;
    delete: (key: K) => void;
}>;
export { freeform };
