/**
 * A ready-made marking menu, wired from small pieces: items in slots evenly around a point, each slot kept, so each
 * direction becomes muscle memory. A slot may be empty. Opened during a press (`openAt(point, { pointer })`), it is a
 * marking menu: moving the pointer away from the point makes the item in that direction active, and letting go runs
 * it, so a quick stroke chooses an item without waiting to see it; let go near the point, it stays open. Otherwise,
 * or after that: resting the pointer on an item makes it active and a click runs it, `toward(slot)` makes the filled
 * slot nearest a direction active (the arrows), `by(±1)` goes round (Tab and Shift+Tab), and `choose()` runs the
 * active item (Enter and Space). An item whose `when` doesn't hold is `aria-disabled` and doesn't run; the active item
 * is `data-active`. Running an item closes the menu first, giving focus back where it was.
 *
 * Its items are asked for each time it opens, as slots, and may answer at once or later; an answer still coming when
 * it closes is dropped. While open it is a manual popover (`role=menu`) centred on the point, that has focus; Escape
 * or a press outside closes it. It reads no key: `keys` are its moves as bindings, which the app binds on `element`
 * (with keybinds) or replaces. Unstyled, in the light DOM: the only inline style is geometry, the popover's place, the
 * element's size (the box that holds the slots) and each slot's place in it from the layout. An app that wants one
 * piece otherwise wires the rest itself: radialStep(), with list's radial, render, place, mark, ids,
 * activeDescendant, move, pick, hoverIntent, popover, focusWhen, focusReturn and dismiss.
 */
export type Item = Readonly<{
    label: string;
    run: () => unknown;
    when?: () => boolean;
}>;
export type Point = Readonly<{
    x: number;
    y: number;
}>;
export type Layout = Readonly<{
    place: (rank: number) => Readonly<{
        x: number;
        y: number;
        width: number;
        height: number;
    }>;
    watch: (listener: () => void) => () => void;
    extent: number;
    slots: number;
    slotAt: (dx: number, dy: number) => number;
}>;
export type Slots<I extends Item> = readonly (I | undefined)[] | PromiseLike<readonly (I | undefined)[]>;
export type Binding = Readonly<{
    id: string;
    keys: readonly string[];
    run: (event: Event) => void;
}>;
export type RadialMenuOptions<I extends Item> = Readonly<{
    element: HTMLElement;
    items: (signal: AbortSignal) => Slots<I>;
    layout?: Layout;
    hoverDelay?: number;
    decorate?: (item: I, slot: Element) => void;
    deadzone?: number;
}>;
/**
 * Builds a marking menu in an element
 * @template {Item} I
 * @param {RadialMenuOptions<I>} options - Its element; its items, as slots, asked for each time it opens (those past
 *   the layout's slots aren't shown); where the slots go (default list's radial()); what the app adds to an item's slot once it is made (its id as an
 *   attribute, an icon); how long the pointer rests on an
 *   item to make it active, as for hoverIntent(); and how far, in px, a stroke goes before its direction chooses
 *   (default 16)
 * @returns {Readonly<{ openAt: (point?: Point, press?: Readonly<{ pointer: number }>) => void, close: () => void,
 *   open: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 *   toward: (slot: number) => void, by: (n: number) => void, choose: () => void, keys: readonly Binding[],
 *   stop: () => void }>} Opening it around a point (default the viewport's centre), during a press of the given
 *   pointer or not, afresh if it is open; closing it; whether it is open; making the item nearest a slot active; going
 *   round; running the active item; its keys (the arrows, Tab, Shift+Tab, Enter, Space); and stopping
 */
declare function radialMenu<I extends Item>({ deadzone, decorate, element, hoverDelay, items, layout }: RadialMenuOptions<I>): Readonly<{
    openAt: (point?: Point, press?: Readonly<{
        pointer: number;
    }>) => void;
    close: () => void;
    open: Readonly<{
        get: () => boolean;
        watch: (listener: () => void) => () => void;
    }>;
    toward: (slot: number) => void;
    by: (n: number) => void;
    choose: () => void;
    keys: readonly Binding[];
    stop: () => void;
}>;
export { radialMenu };
