/**
 * Hearing what a source of commands answers: at once, later, or a batch at a time, until a signal aborts. A failed
 * answer ends with what came before it.
 */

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
async function eachBatch(answer, signal, take) {
  if (Symbol.iterator in answer) {
    take([...answer])
    return
  }
  try {
    if (Symbol.asyncIterator in answer) {
      for await (const batch of answer) {
        if (signal.aborted) {
          return
        }
        take([...batch])
      }
      return
    }
    const items = await answer
    if (!signal.aborted) {
      take([...items])
    }
  } catch {
    // A failed answer ends with what came before it.
  }
}

export { eachBatch }
