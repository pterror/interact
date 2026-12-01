/**
 * Hearing what a source of commands answers: at once, later, or a batch at a time, until a signal aborts. A failed
 * answer ends with what came before it.
 */
export type Answer<T> = Iterable<T> | PromiseLike<Iterable<T>> | AsyncIterable<Iterable<T>>;
/**
 * What a source answers: the items now, the items later, or batches of them as they come
 * @template T
 * @typedef {Iterable<T> | PromiseLike<Iterable<T>> | AsyncIterable<Iterable<T>>} Answer
 */
/**
 * Hands each batch of an answer on, until the signal aborts. Items given now are handed on before it returns
 * @template T
 * @param {Answer<T>} answer - The answer
 * @param {AbortSignal} signal - Stopping: no batch is handed on once it aborts
 * @param {(batch: readonly T[]) => void} take - Hearing a batch
 * @returns {Promise<void>} Once the answer has ended, failed or been stopped
 */
declare function eachBatch<T>(answer: Answer<T>, signal: AbortSignal, take: (batch: readonly T[]) => void): Promise<void>;
export { eachBatch };
