/**
 * What is pending, cancelled latest first: an argument being asked for, an action running, anything the app starts
 * that a person may call off. Escape is the app's: it binds a command that cancels, which applies only while something
 * is pending, so Escape goes on to whatever else takes it otherwise.
 */
export type Work = Readonly<{
    signal: AbortSignal;
    done: () => void;
}>;
/**
 * One piece of pending work: the signal it stops on, and saying it is done
 * @typedef {Readonly<{ signal: AbortSignal, done: () => void }>} Work
 */
/**
 * Keeps what is pending
 * @returns {Readonly<{
 *   start: () => Work,
 *   cancel: () => boolean,
 *   active: Readonly<{ get: () => boolean, watch: (listener: () => void) => () => void }>,
 * }>} Starting a piece of work; cancelling the latest still pending (whether there was one); and whether anything is
 *   pending, heard as it changes
 */
declare function pending(): Readonly<{
    start: () => Work;
    cancel: () => boolean;
    active: Readonly<{
        get: () => boolean;
        watch: (listener: () => void) => () => void;
    }>;
}>;
export { pending };
