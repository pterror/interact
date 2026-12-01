/**
 * Where a drop at a point lands in a container whose items go anywhere (a freeform canvas): at the point, in the
 * container's own coordinates (its Frame), by the container. `innermostGap` picks, for a point, the container under it
 * that holds the others (a canvas inside a canvas), and asks that container's Gap.
 */
export type Point = Readonly<{
    x: number;
    y: number;
}>;
export type Pressed<K> = Readonly<{
    key: K;
    from: Point;
}>;
export type PointLanding<K> = Readonly<{
    target: K;
    point: Point;
}>;
/**
 * Lands at the point
 * @template K
 * @param {Readonly<{ frame: Readonly<{ toLocal: (point: Point) => Point }>, target: K,
 *   snap?: (point: Point) => Point }>} options - The container's coordinates; its key; and where a point snaps to (a
 *   grid; default: where it is)
 * @returns {(point: Point) => PointLanding<K>} The Gap
 */
declare function pointGap<K>({ frame, snap, target }: Readonly<{
    frame: Readonly<{
        toLocal: (point: Point) => Point;
    }>;
    target: K;
    snap?: (point: Point) => Point;
}>): (point: Point) => PointLanding<K>;
/**
 * Asks the Gap of the innermost container under the point
 * @template K
 * @template L
 * @param {Readonly<{ containerOf: (target: EventTarget | null) => K | undefined,
 *   gapIn: (container: K) => ((point: Point, drag: Pressed<K>) => L | undefined) | undefined }>} options - The
 *   innermost container an element is in (none outside every one); and a container's Gap
 * @returns {(point: Point, drag: Pressed<K>) => L | undefined} The Gap: none away from every container. The dragged
 *   item is passed over only if it takes no pointer hits while dragged (`pointer-events: none`, the app's)
 */
declare function innermostGap<K, L>({ containerOf, gapIn }: Readonly<{
    containerOf: (target: EventTarget | null) => K | undefined;
    gapIn: (container: K) => ((point: Point, drag: Pressed<K>) => L | undefined) | undefined;
}>): (point: Point, drag: Pressed<K>) => L | undefined;
export { innermostGap, pointGap };
