/**
 * Selecting by a box drawn with the pointer: a press on the container away from every item becomes a box once the
 * pointer moves a few pixels, and every item the box meets (`hits`, items()' `inRect`, nested items too) is handed on
 * as it changes. Releasing ends it; cancelling its pending work (`start`, pending()'s, which the app's Escape cancels)
 * or losing the press ends it with nothing selected. The box is handed on in the viewport's coordinates for the app to
 * draw (with the container's Frame, in its own); marquee draws nothing.
 */
export type Box = Readonly<{
    left: number;
    top: number;
    right: number;
    bottom: number;
}>;
export type MarqueeOptions<K> = Readonly<{
    element: Element;
    itemOf: (target: EventTarget | null) => unknown;
    hits: (box: Box) => readonly K[];
    onBox: (box: Box | undefined, keys: readonly K[], phase: 'moving' | 'ended' | 'cancelled') => void;
    start?: () => Readonly<{
        signal: AbortSignal;
        done: () => void;
    }>;
}>;
/**
 * A rectangle in the viewport
 * @typedef {Readonly<{ left: number, top: number, right: number, bottom: number }>} Box
 */
/**
 * @template K
 * @typedef {Readonly<{
 *   element: Element,
 *   itemOf: (target: EventTarget | null) => unknown,
 *   hits: (box: Box) => readonly K[],
 *   onBox: (box: Box | undefined, keys: readonly K[], phase: 'moving' | 'ended' | 'cancelled') => void,
 *   start?: () => Readonly<{ signal: AbortSignal, done: () => void }>,
 * }>} MarqueeOptions
 */
/**
 * Lets a box select
 * @template K
 * @param {MarqueeOptions<K>} options - The container; the item an element is in (a press on one is not a box); the
 *   items a box meets; hearing the box and its items as the pointer moves (`moving`), once it is let go (`ended`, the
 *   box none) or called off (`cancelled`, no items); and starting pending work for each box, which cancelling cancels
 * @returns {() => void} Stopping; a box under way is cancelled
 */
declare function marquee<K>({ element, hits, itemOf, onBox, start }: MarqueeOptions<K>): () => void;
export { marquee };
