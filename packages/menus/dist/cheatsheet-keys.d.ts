/**
 * The ids a cheatsheet shows, as render draws them: while it is open, each id not hidden that has a binding to show,
 * grouped by category (in the order categories first come, `other` for none), in the entries' order within each;
 * nothing while it is closed.
 */
import type { StringsOption } from './strings.js';
export type Entry = Readonly<{
    category?: string;
    hidden?: boolean;
}>;
export type Observable<T> = Readonly<{
    get: () => T;
    watch: (listener: () => void) => () => void;
}>;
export type CheatsheetKeysOptions<E extends Entry> = Readonly<{
    entries: Observable<Readonly<Record<string, E>>>;
    describe: Observable<(entry: E) => readonly (readonly string[])[]>;
    open: Observable<boolean>;
    strings?: StringsOption;
}>;
/**
 * The ids to show
 * @template {Entry} E
 * @param {CheatsheetKeysOptions<E>} options - The entries, by id; how an entry's bindings are shown (one with none
 *   shown is left out); whether the cheatsheet is open; and the words to show in place of English
 * @returns {Readonly<{ keys: () => readonly string[], watch: (listener: () => void) => () => void,
 *   groupOf: (id: string) => string }>} The RenderedKeys, and an id's category
 */
declare function cheatsheetKeys<E extends Entry>({ describe, entries, open, strings }: CheatsheetKeysOptions<E>): Readonly<{
    keys: () => readonly string[];
    watch: (listener: () => void) => () => void;
    groupOf: (id: string) => string;
}>;
export { cheatsheetKeys };
