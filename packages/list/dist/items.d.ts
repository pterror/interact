/**
 * Every drawn item, across every render this facet is given to: the innermost item an event target is in, when
 * lists are drawn inside each other's items; and every item whose box meets a rectangle, nested ones too (a box
 * drawn by the pointer).
 */
export type Items<K> = Readonly<{
    apply: (key: K, element: Element) => void;
    destroy: (key: K, element: Element) => void;
    watch: () => () => void;
    itemOf: (target: EventTarget | null) => Readonly<{
        key: K;
        element: Element;
    }> | undefined;
    inRect: (rect: Readonly<{
        left: number;
        top: number;
        right: number;
        bottom: number;
    }>) => K[];
}>;
/**
 * @template K
 * @typedef {Readonly<{
 *   apply: (key: K, element: Element) => void,
 *   destroy: (key: K, element: Element) => void,
 *   watch: () => () => void,
 *   itemOf: (target: EventTarget | null) => Readonly<{ key: K, element: Element }> | undefined,
 *   inRect: (rect: Readonly<{ left: number, top: number, right: number, bottom: number }>) => K[],
 * }>} Items
 */
/**
 * Notes items as render draws them
 * @template K
 * @returns {Items<K>} The facet; the innermost item an event target is in; and the items whose box, in the viewport,
 *   meets a rectangle in the viewport, in the order they were drawn
 */
declare function items<K>(): Items<K>;
export { items };
