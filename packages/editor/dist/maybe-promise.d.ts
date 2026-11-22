/**
 * A value that may come now or later
 * @template T
 * @typedef {T | PromiseLike<T>} MaybePromise
 */
export type MaybePromise<T> = T | PromiseLike<T>;
/**
 * Hands a value on when it comes: at once when it is already here, so nothing waits a turn for it. A promise that
 * fails hands nothing on, leaving what was drawn from the last answer.
 * @template T
 * @param {MaybePromise<T>} value - The value
 * @param {(value: T) => void} use - What takes it
 * @returns {void}
 */
declare function settle<T>(value: MaybePromise<T>, use: (value: T) => void): void;
export { settle };
