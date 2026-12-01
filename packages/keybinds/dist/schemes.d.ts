/**
 * Control schemes as starting guesses, resolved per input in context by what the person turns out to mean. A scheme is
 * bindings by command id (CUA, the Mac's, vim, emacs, the app's own). What is learned is not which scheme a person "is"
 * but what they mean by each input where they press it, so a person who mixes vim and emacs is no special case.
 *
 * - The native scheme (the platform's: CUA on Linux and Windows, the Mac's on a Mac) wins by default: it starts
 *   `margin` ahead.
 * - Another scheme applies where native has no meaning for an input (none bound, or none that applies now).
 * - Where both have a meaning, another wins only through evidence (scheme-evidence): each time a meaning runs, carrying
 *   on counts for it, and a revert (Escape, undo: the `reverts` commands, or `reverted()`) right after counts against
 *   it. Evidence for a scheme's other inputs in the context counts a little (`cohesion`), as a scheme is a guess about
 *   which bindings go together; one distinctive input counts for little on its own.
 * - It keeps adapting: recent evidence outweighs old.
 * - A scheme the person disables (`disabled`) means nothing. Custom bindings are configured, never inferred: the app
 *   binds them ahead of these.
 *
 * It gives commands in the shape keybinds() takes, one per input (two where only some meanings run in a text field),
 * whose `run` chooses the meaning when the input is pressed.
 */
export type Handler = Readonly<{
    run: (event: Event) => boolean | void;
    when?: () => boolean;
    allowInInput?: boolean;
}>;
export type Field = 'keys' | 'mouse' | 'pad';
export type Scheme = Readonly<{
    name: string;
    bindings: Readonly<Record<string, Readonly<Partial<Record<Field, readonly string[]>>>>>;
}>;
export type Evidence = Readonly<{
    of: (scheme: string, input: string, context: string) => number;
    scheme: (scheme: string, context: string) => number;
    record: (scheme: string, input: string, context: string, weight: number) => void;
}>;
export type Command = Readonly<Partial<Record<Field, readonly string[]>> & Handler>;
export type SchemesOptions = Readonly<{
    schemes: readonly Scheme[];
    native: string;
    commands: Readonly<Record<string, Handler>>;
    evidence: Evidence;
    context?: () => string;
    disabled?: Readonly<{
        has: (scheme: string) => boolean;
    }>;
    reverts?: readonly string[];
    margin?: number;
    cohesion?: number;
    settle?: number;
}>;
export type Meaning = Readonly<{
    scheme: string;
    id: string;
    handler: Handler;
}>;
/**
 * One meaning of an input: the scheme's, and the command it runs
 * @typedef {Readonly<{ scheme: string, id: string, handler: Handler }>} Meaning
 */
/**
 * Resolves schemes
 * @param {SchemesOptions} options - The schemes; the native one's name (byPlatform()); what each command id runs; the
 *   evidence (schemeEvidence()); the context an input is pressed in (an opaque key: what has focus, a mode; default one
 *   context); the schemes the person turned off; the commands whose running reverts what ran before (undo, cancel);
 *   how far ahead native starts (default 2); how much a scheme's other inputs count (default 0.1); and how long, in ms,
 *   before a meaning nothing followed counts as carried on (default 3000)
 * @returns {Readonly<{ commands: readonly Command[], reverted: () => void, stop: () => void }>} The commands to bind;
 *   counting what ran last as reverted (for a revert the app binds elsewhere); and stopping, which settles what ran
 *   last as carried on
 * @example
 * const resolved = schemes({ commands, evidence, native: byPlatform({ mac: 'mac', other: 'cua' }), schemes: [cua, mac,
 *   vim, emacs], reverts: ['undo', 'cancel'] })
 * keybinds([...custom, ...resolved.commands])
 */
declare function schemes({ cohesion, commands, context, disabled, evidence, margin, native, reverts, schemes: all, settle, }: SchemesOptions): Readonly<{
    commands: readonly Command[];
    reverted: () => void;
    stop: () => void;
}>;
export { schemes };
