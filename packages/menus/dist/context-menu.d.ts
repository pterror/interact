/**
 * A ready-made right-click menu, wired from small pieces: the commands it is opened with, as a menu at a point or
 * against an element (list's menu, case 4). It opens with the first command active and focus on it; `by(±1)` moves
 * the active command (wrapping at the ends), `edge(±1)` goes to the ends, `choose` or a click runs it, and the pointer
 * resting on one makes it active. A command whose `when` doesn't hold as it is shown is `aria-disabled` and doesn't
 * run. Running a command closes the menu first and gives focus back where it was, and runs it if it applies there.
 *
 * The commands it is opened with may come at once, later, or a batch at a time: each batch is shown as it comes, and
 * an answer still coming when the menu closes is dropped.
 *
 * While open it is a manual popover, kept inside the window, that has focus; Escape or a press outside closes it. It
 * reads no event: the app opens it from a command it binds (`RightClick`, `shift+F10`), and binds `keys`, its moves,
 * on `element` (with keybinds), or replaces them. Unstyled, in the light DOM: the element is `role=menu`, each item a
 * `role=menuitem` holding the command's label and its bindings as `kbd`s, the active one `data-active`. An app that
 * wants one piece otherwise wires the rest itself: list's arrayList, render, flowMount, ids, mark, activeDescendant,
 * move, wrapStep, hoverIntent, popover, focusWhen, focusReturn and dismiss, with commandRow().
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
}>;
export type Anchor = Readonly<{
    getBoundingClientRect: () => Readonly<{
        left: number;
        top: number;
        right: number;
        bottom: number;
    }>;
}>;
export type ContextMenuOptions<C extends Command> = Readonly<{
    element: HTMLElement;
    describe?: (command: C) => readonly (readonly string[])[];
    decorate?: (command: C, row: Element) => void;
    strings?: StringsOption;
    hoverDelay?: number;
}>;
/**
 * Builds a right-click menu in an element
 * @template {Command} C
 * @param {ContextMenuOptions<C>} options - Its element; each command's bindings, as display parts (keybinds'
 *   bindingParts(); default none); what the app adds to a command's row once it is filled (its id as an attribute,
 *   an icon); the words to show in place of English (`actions` labels it); and how long the
 *   pointer rests on a command to make it active, as for hoverIntent()
 * @returns {Readonly<{ openAt: (anchor: Anchor, commands: Answer<C>) => void, close: () => void,
 *   open: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 *   by: (n: number) => void, edge: (n: number) => void, choose: (event: Event) => void, keys: readonly Binding[],
 *   stop: () => void }>} Opening it with commands below a point or an element (afresh if it is open; it stays closed
 *   until a command comes); closing it; whether it is open; moving the active command; running it; its keys (Up,
 *   Down, Home, End, Enter, Space); and stopping
 * @example
 * const menu = contextMenu({ element })
 * keybinds(menu.keys, { target: element })
 * keybinds([{ mouse: ['RightClick'], run: (event) => menu.openAt(pointOf(event), messageCommands) }])
 */
declare function contextMenu<C extends Command>({ decorate, describe, element, hoverDelay, strings }: ContextMenuOptions<C>): Readonly<{
    openAt: (anchor: Anchor, commands: Answer<C>) => void;
    close: () => void;
    open: Readonly<{
        get: () => boolean;
        watch: (listener: () => void) => () => void;
    }>;
    by: (n: number) => void;
    edge: (n: number) => void;
    choose: (event: Event) => void;
    keys: readonly Binding[];
    stop: () => void;
}>;
export { contextMenu };
