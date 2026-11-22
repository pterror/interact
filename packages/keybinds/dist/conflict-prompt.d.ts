/**
 * Asking before a binding takes another id's: a binding assigned to a slot goes in, unless another id has the same
 * binding in that field, which waits as the conflict until it is accepted (the other id's goes, this one goes in) or
 * cancelled. One conflict at a time; a new one replaces it.
 */
export type Field = 'axes' | 'keys' | 'mouse' | 'pad';
export type Fields = Readonly<{
    keys?: readonly string[];
    mouse?: readonly string[];
    pad?: readonly string[];
    axes?: readonly string[];
}>;
export type Slot = Readonly<{
    id: string;
    field: Field;
    index?: number | undefined;
}>;
export type Conflict = Readonly<{
    slot: Slot;
    binding: string;
    owner: string;
}>;
export type ConflictPromptOptions = Readonly<{
    bindings: Readonly<{
        get: () => Readonly<Record<string, Fields>>;
    }>;
    lookupOf: (field: Field) => (binding: string) => string;
    put: (slot: Slot, binding: string) => void;
    replace: (slot: Slot, binding: string, from: string, same: (binding: string) => boolean) => void;
}>;
/**
 * The conflict, as state
 * @param {ConflictPromptOptions} options - The bindings in effect; a field's normal form (its input's lookup);
 *   putting a binding in a slot; and putting one in a slot in place of another id's same ones (rebind()'s)
 * @returns {Readonly<{ get: () => Conflict | undefined, watch: (listener: () => void) => () => void,
 *   assign: (slot: Slot, binding: string) => void, accept: () => void, cancel: () => void }>} The conflict now;
 *   hearing it change; assigning a binding; and answering
 */
declare function conflictPrompt({ bindings, lookupOf, put, replace }: ConflictPromptOptions): Readonly<{
    get: () => Conflict | undefined;
    watch: (listener: () => void) => () => void;
    assign: (slot: Slot, binding: string) => void;
    accept: () => void;
    cancel: () => void;
}>;
export { conflictPrompt };
