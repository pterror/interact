/**
 * The questions a widget lets out. A part module's question whose implementation the widget wasn't given leaves the
 * widget under an id of the widget's, unique among the questions it has out, and a reply to that id goes back to the
 * part that asked it, under that part's own id. The parts a widget is wired with share its routes and its last id.
 */

/** @typedef {number} i53 */

/**
 * A question let out: the id it left under, the part that asked it, and that part's id for it
 * @typedef {Readonly<{ id: i53, module: string, inner: i53 }>} Route
 */

/**
 * A reply to a question let out: an answer or a part of one (`value` is what the question's kind answers), a failure,
 * or the end of a stream
 * @template V
 * @typedef {Readonly<{ answer: i53, value: V, more: boolean }>
 *   | Readonly<{ failed: i53, error: string }>
 *   | Readonly<{ ended: i53 }>} Reply
 */

/**
 * What a step of a widget, or of one of its parts, gives: the state after, and what leaves the widget, in order. Every
 * part's step gives this one type, so the code generator takes each as a step of the widget's
 * @template S, E
 * @typedef {readonly [S, readonly E[]]} Result
 */

/**
 * What of a widget's state routing reads and writes: the questions out, and the last id one left under
 * @typedef {Readonly<{ routes: readonly Route[], last: i53 }>} Routed
 */

/**
 * Lets a part's question out under an id of the widget's
 * @template {Routed} S
 * @param {S} state - The state
 * @param {string} module - The part asking
 * @param {i53} inner - Its id for the question
 * @returns {readonly [S, i53]} The state, with the route, and the id the question leaves under
 */
function route(state, module, inner) {
  const id = state.last + 1
  return [{ ...state, last: id, routes: [...state.routes, { id, inner, module }] }, id]
}

/**
 * A part's cancel, as the widget's: it reaches the host only for a question that was let out
 * @template {Routed} S
 * @template E
 * @param {S} state - The state
 * @param {string} module - The part
 * @param {i53} inner - Its id for the question it gives up
 * @param {readonly (E | Readonly<{ cancel: i53 }>)[]} out - Effects so far
 * @returns {Result<S, E | Readonly<{ cancel: i53 }>>} The state without the route, and the cancel if there was one
 */
function canceled(state, module, inner, out) {
  const found = state.routes.find((one) => one.module === module && one.inner === inner)
  if (found === undefined) {
    return [state, out]
  }
  return [{ ...state, routes: state.routes.filter((one) => one.id !== found.id) }, [...out, { cancel: found.id }]]
}

/**
 * @template V
 * @param {Reply<V>} reply - A reply
 * @param {i53} id - The id to give it
 * @returns {Reply<V>} The same reply to the question of that id
 */
function withId(reply, id) {
  if ('answer' in reply) {
    return { answer: id, more: reply.more, value: reply.value }
  }
  return 'failed' in reply ? { error: reply.error, failed: id } : { ended: id }
}

/**
 * @template V
 * @param {Reply<V>} reply - A reply
 * @returns {i53} The question it replies to
 */
function repliesTo(reply) {
  if ('answer' in reply) {
    return reply.answer
  }
  return 'failed' in reply ? reply.failed : reply.ended
}

/**
 * A reply, taken from the routes: the route its id took, the state without that route once the reply settles the
 * question (anything but a part with more to follow), and the reply under the asking part's id
 * @template {Routed} S, V
 * @param {S} state - The state
 * @param {Reply<V>} reply - The reply
 * @returns {Readonly<{ found: Route, state: S, reply: Reply<V> }> | null} The route taken, or `null` for a reply to a
 *   question not out, which is dropped
 */
function taken(state, reply) {
  const id = repliesTo(reply)
  const found = state.routes.find((one) => one.id === id)
  if (found === undefined) {
    return null
  }
  const settles = !('answer' in reply) || !reply.more
  return {
    found,
    reply: withId(reply, found.inner),
    state: settles ? { ...state, routes: state.routes.filter((one) => one.id !== id) } : state,
  }
}

export { canceled, route, taken }
