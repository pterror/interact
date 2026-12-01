/**
 * Running an action with what it needs. An action names the arguments it needs; one triggered without them all (move,
 * chosen from a palette or a marking menu, has no destination yet) gets each one it lacks from `ask`, in order. How
 * an argument is got is the app's, by the action and by how it was triggered: a destination is the drop when moved by
 * dragging, the next place clicked after a marking menu, a picker after the palette. Asking and running are one piece
 * of pending work: cancelling it (Escape) or a failed or refused ask stops it, and nothing runs. The action sees the
 * same signal while it runs, so a long one can be called off too.
 */
export type Param = Readonly<{
    name: string;
}>;
export type Asking<P extends Param> = Readonly<{
    action: Action<P>;
    given: Readonly<Record<string, unknown>>;
    trigger: unknown;
    signal: AbortSignal;
}>;
export type Ask<P extends Param> = (param: P, asking: Asking<P>) => PromiseLike<unknown> | undefined;
export type Action<P extends Param> = Readonly<{
    id: string;
    needs?: readonly P[];
    run: (args: Readonly<Record<string, unknown>>, context: Readonly<{
        trigger: unknown;
        signal: AbortSignal;
    }>) => unknown;
}>;
export type Start = () => Readonly<{
    signal: AbortSignal;
    done: () => void;
}>;
export type Outcome = Readonly<{
    ran: true;
    result: unknown;
}> | Readonly<{
    ran: false;
}>;
/**
 * Invokes actions, asking for what they lack
 * @template {Param} P
 * @param {Readonly<{ ask: Ask<P>, start: Start }>} options - Getting an argument; and starting pending work, which
 *   cancelling stops (pending()'s `start`)
 * @returns {(action: Action<P>, how: Readonly<{ given?: Readonly<Record<string, unknown>>, trigger: unknown }>) =>
 *   Promise<Outcome>} Invoking an action with the arguments given and how it was triggered: once it has run, or
 *   hasn't
 */
declare function invoke<P extends Param>({ ask, start }: Readonly<{
    ask: Ask<P>;
    start: Start;
}>): (action: Action<P>, how: Readonly<{
    given?: Readonly<Record<string, unknown>>;
    trigger: unknown;
}>) => Promise<Outcome>;
/**
 * Asks in turn: the first ask that gets an argument for this trigger gets it
 * @template {Param} P
 * @param {readonly Ask<P>[]} asks - The asks, first first
 * @returns {Ask<P>} One ask
 */
declare function firstAsk<P extends Param>(asks: readonly Ask<P>[]): Ask<P>;
export { firstAsk, invoke };
