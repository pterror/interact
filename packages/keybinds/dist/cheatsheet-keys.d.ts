/**
 * The ids a cheatsheet shows, as render draws them: while it is open, each id not hidden that has a binding, grouped by
 * category (in the order categories first come, `other` for none), in the schema's order within each; nothing while
 * it is closed.
 */
import type { StringsOption } from './strings.js';
export type Entry = Readonly<{
    category?: string;
    hidden?: boolean;
    keys?: readonly string[];
    mouse?: readonly string[];
    pad?: readonly string[];
    axes?: readonly string[];
}>;
export type Observable<T> = Readonly<{
    get: () => T;
    watch: (listener: () => void) => () => void;
}>;
export type CheatsheetKeysOptions = Readonly<{
    bindings: Observable<Readonly<Record<string, Entry>>>;
    open: Observable<boolean>;
    strings?: StringsOption;
}>;
/**
 * The ids to show
 * @param {CheatsheetKeysOptions} options - The bindings in effect, by id; whether the cheatsheet is open; and the
 *   words to show in place of English
 * @returns {Readonly<{ keys: () => readonly string[], watch: (listener: () => void) => () => void,
 *   groupOf: (id: string) => string }>} The RenderedKeys, and an id's category
 */
declare function cheatsheetKeys({ bindings, open, strings }: CheatsheetKeysOptions): Readonly<{
    keys: () => readonly string[];
    watch: (listener: () => void) => () => void;
    groupOf: (id: string) => string;
}>;
export { cheatsheetKeys };
