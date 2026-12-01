/**
 * A command's row, as a facet: its label, then each binding as a span of `<kbd>`s, one per display part.
 * Header rows are left as they were made.
 */
export type Header = Readonly<{
    category: string;
}>;
export type Entry = Readonly<{
    label: string;
}>;
export type CommandRowOptions<E extends Entry> = Readonly<{
    entryOf: (id: string) => E | undefined;
    decorate?: (entry: E, element: Element) => void;
    parts: (entry: E) => readonly (readonly string[])[];
    watch: (listener: () => void) => () => void;
}>;
/**
 * Fills rows, then calls decorate(entry, element) when supplied so the app can set classes or attributes
 * @template {Entry} E
 * @param {CommandRowOptions<E>} options - An id's entry; its bindings as display parts; and hearing either change
 * @returns {Readonly<{ apply: (key: string | Header, element: Element) => void,
 *   watch: (listener: () => void) => () => void }>} The facet
 */
declare function commandRow<E extends Entry>({ decorate, entryOf, parts, watch }: CommandRowOptions<E>): Readonly<{
    apply: (key: string | Header, element: Element) => void;
    watch: (listener: () => void) => () => void;
}>;
export { commandRow };
