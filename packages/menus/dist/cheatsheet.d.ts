/**
 * A ready-made cheatsheet, wired from small pieces: every command that has a binding, grouped by category under a
 * header row, those that don't apply now marked `aria-disabled`, closed by Escape or a press outside. It reads no key:
 * the app opens it from a command it binds (Ctrl+/), or from a modifier held on its own (keybinds' modifierOpens()).
 * While open it is a manual popover centred on the viewport, that has focus (given back as it closes). Unstyled, in
 * the light DOM: each group is a `role=group` labelled by its header; the only inline style is the popover's place.
 * An app that wants one piece otherwise wires the rest itself: cheatsheetKeys() (which ids), commandRow() (a row's
 * contents), with list's categoryHeaders, render, groupMount, mark, popover, focusWhen, focusReturn and dismiss.
 */
import type { StringsOption } from './strings.js';
export type Entry = Readonly<{
    label: string;
    category?: string;
    hidden?: boolean;
}>;
export type Observable<T> = Readonly<{
    get: () => T;
    watch: (listener: () => void) => () => void;
}>;
export type CheatsheetOptions<E extends Entry> = Readonly<{
    element: HTMLElement;
    entries: Observable<Readonly<Record<string, E>>>;
    describe: Observable<(entry: E) => readonly (readonly string[])[]>;
    isActive?: (id: string) => boolean;
    strings?: StringsOption;
}>;
/**
 * Builds a cheatsheet in an element
 * @template {Entry} E
 * @param {CheatsheetOptions<E>} options - Its element; the commands, by id, with their bindings as they are now
 *   (keybinds' bound() over the schema and the person's overrides); how an entry's bindings are shown, as display
 *   parts, heard as it changes (keybinds' bindingParts() with the person's layout); whether an id's command applies
 *   now (default: all do); and the words to show in place of English
 * @returns {Readonly<{ open: Readonly<{ get: () => boolean, set: (open: boolean) => void,
 *   watch: (listener: () => void) => () => void }>, stop: () => void }>} Whether it is open, and opening and closing
 *   it; and stopping
 * @example
 * const bindings = { get: () => bound(schema, overrides.get()), watch: overrides.watch }
 * const describe = { get: () => (entry) => bindingParts(entry, layout.get()), watch: layout.watch }
 * const sheet = cheatsheet({ describe, element, entries: bindings })
 * keybinds([{ keys: ['$mod+slash'], run: () => sheet.open.set(!sheet.open.get()) }])
 */
declare function cheatsheet<E extends Entry>({ describe, element, entries, isActive, strings }: CheatsheetOptions<E>): Readonly<{
    open: Readonly<{
        get: () => boolean;
        set: (open: boolean) => void;
        watch: (listener: () => void) => () => void;
    }>;
    stop: () => void;
}>;
export { cheatsheet };
