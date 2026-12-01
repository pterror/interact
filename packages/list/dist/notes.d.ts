/**
 * Feedback where an action happened: a short note shown against the element or point the action was about (a thing
 * moved, a file saved, a copy made), never in a corner away from it. Each note is its own `role=status` element, so a
 * screen reader announces it politely, in a manual popover placed against its anchor and kept inside the window, as
 * popover() places one; it goes after `duration`, or when hidden. Unstyled: each note is a `data-note` element in the
 * container, its content the app's; the only inline style is its place.
 */
export type Anchor = Readonly<{
    getBoundingClientRect: () => Readonly<{
        left: number;
        top: number;
        right: number;
        bottom: number;
    }>;
}>;
/**
 * Shows notes
 * @param {Readonly<{ container: Element, duration?: number }>} options - Where the notes' elements go; and how long, in
 *   ms, a note stays (default 2000; 0 or less: until hidden)
 * @returns {Readonly<{ show: (anchor: Anchor, content: string | Node, options?: Readonly<{ duration?: number }>) =>
 *   () => void, stop: () => void }>} Showing a note against an anchor, for `duration` ms unless given otherwise, which
 *   gives hiding it; and stopping, which hides every note
 */
declare function notes({ container, duration }: Readonly<{
    container: Element;
    duration?: number;
}>): Readonly<{
    show: (anchor: Anchor, content: string | Node, options?: Readonly<{
        duration?: number;
    }>) => () => void;
    stop: () => void;
}>;
export { notes };
