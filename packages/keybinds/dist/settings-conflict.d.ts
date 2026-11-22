/**
 * The conflict a settings panel shows when a binding is another id's, a `data-keybinds=conflict` span (`role=alert`):
 * whose it is, and buttons to replace that one (`data-keybinds=replace`) or cancel (`data-keybinds=cancel`).
 */
import type { StringsOption } from './strings.js';
export type SettingsConflictOptions = Readonly<{
    labelOf: (id: string) => string;
    accept: () => void;
    cancel: () => void;
    strings?: StringsOption;
}>;
/**
 * Makes the conflict's element
 * @param {SettingsConflictOptions} options - An id's label; answering (conflictPrompt()'s); and the words to show
 *   in place of English
 * @returns {(conflict: Readonly<{ owner: string }>) => HTMLElement} The conflict, for the id that has the binding
 */
declare function settingsConflict({ accept, cancel, labelOf, strings }: SettingsConflictOptions): (conflict: Readonly<{
    owner: string;
}>) => HTMLElement;
export { settingsConflict };
