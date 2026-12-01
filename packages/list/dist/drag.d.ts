/**
 * Dragging an item to another place with the pointer. A press becomes a drag once the pointer moves a few pixels;
 * where it would land is asked again whenever the pointer moves, anything scrolls under it or the drawn keys change;
 * the click that ends a drag is swallowed, so it doesn't also pick. Where it lands is whatever the Gap answers and the
 * drop takes: next to another item in a list (`{ target, after }`, which a Reorder moves to), at a point in a container
 * (`{ target, point }`), into another container; drag reads only the landing's `target`, the item or container it
 * lands by, and lands nowhere when that is the dragged item itself. A drag under way is cancelled when its pending work
 * is (`start`, pending()'s), so the app's Escape cancels it as it cancels anything pending. The dragged key is tracked while the drag lasts, so
 * a list that draws its tracked keys keeps it drawn, and the drag is cancelled if the list removes it (the tracked key
 * moves off it). A drop ends once the drop answers, whether it applied the change, refused it or failed. A press
 * lasts only while its button is held: a release anywhere ends it (dropping a drag), and a cancel, the pointer's
 * capture being lost or a move with the button up let it go (cancelling a drag).
 */
export type Landing<K> = Readonly<{
    target: K;
}>;
export type Dragging<K, L extends Landing<K>> = Readonly<L & {
    key: K;
}>;
export type Point = Readonly<{
    x: number;
    y: number;
}>;
export type Pressed<K> = Readonly<{
    key: K;
    from: Point;
}>;
export type Motion<K> = Readonly<{
    key: K;
    from: Point;
    point: Point;
    phase: 'moving' | 'dropped' | 'cancelled' | 'ended';
}>;
export type Drop<K, L extends Landing<K>> = (key: K, at: Readonly<L>) => PromiseLike<boolean> | boolean;
export type Start = () => Readonly<{
    signal: AbortSignal;
    done: () => void;
}>;
export type Press<K, L extends Landing<K>> = {
    pressed: Pressed<K>;
    pointer: number;
    moved: boolean;
    at: Dragging<K, L> | undefined;
    to: L | undefined;
    point: Point;
    work?: Readonly<{
        signal: AbortSignal;
        done: () => void;
    }> | undefined;
};
export type DragOptions<K, L extends Landing<K>> = Readonly<{
    element: Element;
    rendered: Readonly<{
        watch: (listener: () => void) => () => void;
    }>;
    dragged: Readonly<{
        get: () => K | undefined;
        set: (key: K | undefined) => void;
        watch: (listener: () => void) => () => void;
    }>;
    itemOf: (target: EventTarget | null) => Readonly<{
        key: K;
    }> | undefined;
    gap: (point: Point, drag: Pressed<K>) => L | undefined;
    drop: Drop<K, L>;
    onDrag: (drag: NoInfer<Dragging<K, L>> | undefined, motion: Motion<K>) => void;
    start?: Start;
}>;
/**
 * Where a drag would land: by an item or container (`target`), and anything else the drop reads (in a list, `after`)
 * @template K
 * @typedef {Readonly<{ target: K }>} Landing
 */
/**
 * A drag under way: what is dragged, and where it would land
 * @template K
 * @template {Landing<K>} L
 * @typedef {Readonly<L & { key: K }>} Dragging
 */
/**
 * A point in the viewport, in CSS pixels
 * @typedef {Readonly<{ x: number, y: number }>} Point
 */
/**
 * The drag a question is about: the key dragged and where the pointer was pressed. One drag asks with the same record
 * each time, and no other drag asks with it
 * @template K
 * @typedef {Readonly<{ key: K, from: Point }>} Pressed
 */
/**
 * Where the pointer is in a drag, and how the drag stands: `moving`, then `dropped` (before the drop is called) or
 * `cancelled`, then `ended`, each of the last three once. `ended` comes once the drop has answered, or once every
 * listener has heard the change that cancelled the drag, so what is drawn then is the list as it is, reordered or not
 * @template K
 * @typedef {Readonly<{ key: K, from: Point, point: Point, phase: 'moving' | 'dropped' | 'cancelled' | 'ended' }>}
 *   Motion
 */
/**
 * Moving an item where it landed. It answers `true` once the items are as the move left them and every listener to
 * them has heard, `false` if it won't move it; at once or later. A failure is taken as `false`. A list's Reorder is one:
 * `(key, { target, after }) => reorder(key, target, after)`
 * @template K
 * @template {Landing<K>} L
 * @typedef {(key: K, at: Readonly<L>) => PromiseLike<boolean> | boolean} Drop
 */
/**
 * Starting a piece of pending work, which the app may cancel (pending()'s `start`)
 * @typedef {() => Readonly<{ signal: AbortSignal, done: () => void }>} Start
 */
/**
 * A press, and the drag it may become, with its pending work once it is a drag
 * @template K
 * @template {Landing<K>} L
 * @typedef {{ pressed: Pressed<K>, pointer: number, moved: boolean, at: Dragging<K, L> | undefined, to: L | undefined,
 *   point: Point, work?: Readonly<{ signal: AbortSignal, done: () => void }> | undefined }} Press
 */
/**
 * @template K
 * @template {Landing<K>} L
 * @typedef {Readonly<{
 *   element: Element,
 *   rendered: Readonly<{ watch: (listener: () => void) => () => void }>,
 *   dragged: Readonly<{ get: () => K | undefined, set: (key: K | undefined) => void,
 *     watch: (listener: () => void) => () => void }>,
 *   itemOf: (target: EventTarget | null) => Readonly<{ key: K }> | undefined,
 *   gap: (point: Point, drag: Pressed<K>) => L | undefined,
 *   drop: Drop<K, L>,
 *   onDrag: (drag: NoInfer<Dragging<K, L>> | undefined, motion: Motion<K>) => void,
 *   start?: Start,
 * }>} DragOptions
 */
/**
 * Lets items be dragged
 * @template K
 * @template {Landing<K>} L
 * @param {DragOptions<K, L>} options - Where items are; hearing the keys drawn change; a key the list tracks (set to
 *   the dragged key, and none when the drag ends), to track the dragged key with; the item an element is in; where a
 *   drag at a point would land (none: no answer there, the last one stands; by the dragged item itself: nowhere);
 *   moving an item where it landed; showing where the drag would land (none: nowhere, or no longer moving) with where
 *   the pointer is and how the drag stands; and starting pending work for each drag, which cancelling cancels it
 *   (pending()'s `start`; left out, only the pointer cancels it)
 * @returns {() => void} Stops; a drag under way is cancelled and ended, and a drop waiting for its answer ended
 */
declare function drag<K, L extends Landing<K>>({ dragged, drop: land, element, gap, itemOf, onDrag, rendered, start }: DragOptions<K, L>): () => void;
export { drag };
