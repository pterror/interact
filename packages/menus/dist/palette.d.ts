/**
 * A ready-made command palette, wired from small pieces: a field and the commands that apply now, filtered as the
 * person types (list's combobox, case 5). It opens empty with the first command active; `by(±1)` moves the active
 * command (wrapping at the ends), `choose` or a click runs it, and the pointer resting on one makes it active. Running
 * a command closes the palette first and gives focus back where it was, so the command runs, and its `when` is asked,
 * where the person was.
 *
 * Its commands are asked for each time it opens, and may answer at once, later, or a batch at a time: each batch is
 * shown as it comes, and an answer still coming when the palette closes is dropped. So the same palette searches every
 * command, or only the actions on what is selected, by what the app gives it.
 *
 * While open it is a manual popover centred on the viewport, holding focus in its field; Escape or a press outside
 * closes it. It reads no key: `keys` are its moves as bindings, which the app binds on `field` (with keybinds) or
 * replaces. Unstyled, in the light DOM: the element is a `role=dialog` holding a `role=combobox` field and a
 * `role=listbox`, whose options each hold the command's label and its bindings as `kbd`s; the active option is
 * `data-active` and `aria-selected=true`. An app that wants one piece otherwise wires the rest itself: list's
 * textValue, filtered, render, flowMount, ids, mark, reveal, activeDescendant, move, wrapStep, hoverIntent, popover,
 * focusWhen, focusReturn and dismiss, with commandRow().
 */
import type { Answer } from './answers.js';
import type { StringsOption } from './strings.js';
export type Command = Readonly<{
    id: string;
    label: string;
    run: (event: Event) => unknown;
    when?: () => boolean;
}>;
export type Binding = Readonly<{
    id: string;
    keys: readonly string[];
    run: (event: Event) => void;
    allowInInput: true;
}>;
export type PaletteOptions<C extends Command> = Readonly<{
    element: HTMLElement;
    commands: (signal: AbortSignal) => Answer<C>;
    describe?: (command: C) => readonly (readonly string[])[];
    decorate?: (command: C, row: Element) => void;
    matches?: (command: C, query: string) => boolean;
    strings?: StringsOption;
    hoverDelay?: number;
}>;
/**
 * Builds a command palette in an element
 * @template {Command} C
 * @param {PaletteOptions<C>} options - Its element; its commands, asked for each time it opens (those that apply are
 *   shown); each command's bindings, as display parts (keybinds' bindingParts(); default none); what the app adds to a command's row once it is filled (its
 *   id as an attribute, an icon); whether a command
 *   matches what is typed (default: every word is in its label); the words to show in place of English (`commands`
 *   labels the dialog, `typeCommand` is the field's placeholder); and how long the pointer rests on a command to make
 *   it active, as for hoverIntent()
 * @returns {Readonly<{ open: Readonly<{ get: () => boolean, set: (open: boolean) => void,
 *   watch: (listener: () => void) => () => void }>, field: HTMLInputElement, by: (n: number) => void,
 *   edge: (n: number) => void, choose: (event: Event) => void, keys: readonly Binding[], stop: () => void }>} Whether it
 *   is open, and opening and closing it; its field, where its keys are bound; moving the active command; running it;
 *   its keys (Up, Down, Enter); and stopping
 * @example
 * const shown = palette({ commands: () => commands, describe: (c) => bindingParts(c), element })
 * keybinds(shown.keys, { target: shown.field })
 * keybinds([...commands, { keys: ['$mod+k'], run: () => shown.open.set(true) }])
 */
declare function palette<C extends Command>({ commands, decorate, describe, element, hoverDelay, matches, strings, }: PaletteOptions<C>): Readonly<{
    open: Readonly<{
        get: () => boolean;
        set: (open: boolean) => void;
        watch: (listener: () => void) => () => void;
    }>;
    field: HTMLInputElement;
    by: (n: number) => void;
    edge: (n: number) => void;
    choose: (event: Event) => void;
    keys: readonly Binding[];
    stop: () => void;
}>;
export { palette };
