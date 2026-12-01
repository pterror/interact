/**
 * A binding as a settings panel shows it, a `data-keybinds=binding` span: a button of its display parts as `<kbd>`s,
 * which records it again; an Invert switch, for an axis (`data-keybinds=invert`); a Release switch, only for a
 * release (`data-keybinds=release`, on), which turns it back into a press **(P)**; and a button that removes it
 * (`data-keybinds=remove`). A switch is `aria-pressed`; what it switches to is assigned, as a recorded binding is.
 */
import type { StringsOption } from './strings.js';
export type Field = 'axes' | 'keys' | 'mouse' | 'pad';
export type Slot = Readonly<{
    id: string;
    field: Field;
    index?: number | undefined;
}>;
export type SettingsChipOptions = Readonly<{
    parts: (slot: Slot, binding: string) => readonly string[];
    record: (slot: Slot) => void;
    remove: (slot: Slot) => void;
    assign: (slot: Slot, binding: string) => void;
    strings?: StringsOption;
}>;
/**
 * Makes chips
 * @param {SettingsChipOptions} options - A binding's display parts; recording a slot again; removing its binding;
 *   and assigning a binding to it; and the words to show in place of English
 * @returns {(slot: Slot, binding: string) => HTMLElement} A binding's chip
 */
declare function settingsChip({ assign, parts, record, remove, strings }: SettingsChipOptions): (slot: Slot, binding: string) => HTMLElement;
export { settingsChip };
