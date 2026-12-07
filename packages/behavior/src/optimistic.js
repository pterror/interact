/**
 * An optimistic value: what shows is the app's value with the changes not yet settled applied over it, in the order
 * they were made. A change is an operation on the value, made with an id and sent to the app; it stays unsettled until
 * the app confirms or rejects that id. Settling is by id, never by comparing values: two changes can lead to equal
 * values, and a rejection makes no value at all. Any number of changes can be unsettled, and they settle in any order.
 *
 * The module doesn't know the value's type. The widget applies `unsettled(state)` over the app's value with the
 * `apply` of the value's type.
 */

/** @typedef {number} i53 */

/**
 * A change: an operation on the value, and its id
 * @template O
 * @typedef {Readonly<{ id: i53, op: O }>} Change
 */

/**
 * `change` makes a change. `confirmed` and `rejected` settle one change by its id; `includes` settles every change up
 * to and including `id` as confirmed, which is only right from an app that applies changes in the order they were made
 * @template O
 * @typedef {Readonly<{ type: 'change', op: O }>
 *   | Readonly<{ type: 'confirmed', id: i53 }>
 *   | Readonly<{ type: 'rejected', id: i53 }>
 *   | Readonly<{ type: 'includes', id: i53 }>} OptimisticInput
 */

/**
 * A change for the app to apply or refuse
 * @template O
 * @typedef {Readonly<{ type: 'change', id: i53, op: O }>} ChangeEffect
 */

/**
 * @template O
 * @typedef {Readonly<{ changes: readonly Change<O>[], last: i53 }>} OptimisticState
 */

/**
 * @template O
 * @typedef {readonly [OptimisticState<O>, readonly ChangeEffect<O>[]]} OptimisticResult
 */

/**
 * @template O
 * @param {Readonly<{ last: i53 }>} params - The id of the last change made before (0 for none): ids go on from it
 * @returns {OptimisticResult<O>} No change unsettled
 */
function init(params) {
  return [{ changes: [], last: params.last }, []]
}

/**
 * @template O
 * @param {OptimisticState<O>} state - The state
 * @param {OptimisticInput<O>} input - A change, or a settlement
 * @returns {OptimisticResult<O>} The state after, and the change sent to the app
 */
function step(state, input) {
  switch (input.type) {
    case 'change': {
      const id = state.last + 1
      return [{ changes: [...state.changes, { id, op: input.op }], last: id }, [{ id, op: input.op, type: 'change' }]]
    }
    case 'confirmed':
    case 'rejected': {
      const { id } = input
      return [{ ...state, changes: state.changes.filter((one) => one.id !== id) }, []]
    }
    case 'includes': {
      const { id } = input
      return [{ ...state, changes: state.changes.filter((one) => one.id > id) }, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template O
 * @param {OptimisticState<O>} state - The state
 * @returns {readonly Change<O>[]} The changes not yet settled, in the order they were made
 */
function unsettled(state) {
  return state.changes
}

/**
 * @template O
 * @param {OptimisticState<O>} state - The state
 * @param {i53} id - A change
 * @returns {boolean} Whether it is unsettled
 */
function isUnsettled(state, id) {
  return state.changes.some((one) => one.id === id)
}

const optimistic = { init, isUnsettled, step, unsettled }

export { optimistic }
