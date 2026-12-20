/**
 * Numbers on a scale, such as a slider's thumbs or a spinbutton's value: each is held between the scale's minimum and
 * maximum, where it has them (a spinbutton may have neither), on the steps counted from the minimum, or from 0 without
 * one (the maximum is reachable even off a step), and no lower than the
 * number before it nor higher than the one after, so two thumbs never pass each other (the WAI-ARIA APG's multi-thumb
 * slider). A move changes one number, by its index, and makes a `change` effect setting every number, which a widget
 * hands to the app or to an optimistic value. What shows is the module's state; a widget that keeps the numbers as an
 * optimistic value tells it what shows whenever that changes (`value`), and no change is made for that.
 *
 * Numbers are rounded to the decimals of the step and the minimum, so that 0.1 taken three times is 0.3.
 */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The scale: its least and greatest numbers (`null`: no bound), the step between two numbers on it (above 0), and how
 * many steps a page is
 * @typedef {Readonly<{ min: number | null, max: number | null, step: number, page: i32 }>} Scale
 */

/**
 * A move of the number at `at`: `by` goes `by` steps up (down, if negative), `page` goes `by` pages, `edge` goes to the
 * least it can be (1) or the greatest (-1), where it is bounded that way, `toValue` goes to the step nearest `value`
 * @typedef {Readonly<{ type: 'by', at: i32, by: i32 }>
 *   | Readonly<{ type: 'page', at: i32, by: i32 }>
 *   | Readonly<{ type: 'edge', at: i32, edge: i32 }>
 *   | Readonly<{ type: 'toValue', at: i32, value: number }>} SteppedMove
 */

/**
 * `value`: the numbers that show now, from the widget (the app's with the changes not yet settled applied); `scale`:
 * the scale changed, and the numbers are held to it, with no change made
 * @typedef {SteppedMove
 *   | Readonly<{ type: 'value', values: readonly number[] }>
 *   | Readonly<{ type: 'scale', scale: Scale }>} SteppedInput
 */

/**
 * The change a move made: every number after it
 * @typedef {Readonly<{ type: 'change', op: Readonly<{ set: readonly number[] }> }>} SteppedEffect
 */

/**
 * The numbers, in order, and the scale. `unit` is the least power of ten that makes the step and the minimum whole
 * (100 for a step of 0.05): every number on the scale is a whole number of its inverse
 * @typedef {Readonly<{ values: readonly number[], scale: Scale, unit: number }>} SteppedState
 */

/** @typedef {readonly [SteppedState, readonly SteppedEffect[]]} SteppedResult */

/** The finest unit a number is looked at to: twelve decimals */
const FINEST = 1e12

/**
 * @param {number} x - A number
 * @param {number} unit - The power of ten tried so far
 * @returns {number} The least power of ten, from `unit` up to `FINEST`, that makes it whole
 */
function unitOf(x, unit) {
  const scaled = x * unit
  if (unit >= FINEST || Math.abs(scaled - Math.round(scaled)) < 1e-7) {
    return unit
  }
  return unitOf(x, unit * 10)
}

/**
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @returns {number | null} The least it can be: the number before it, or the minimum (`null`: no least)
 */
function lowest(state, at) {
  const before = state.values[at - 1] ?? null
  const { min } = state.scale
  return before === null ? min : min === null ? before : Math.max(min, before)
}

/**
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @returns {number | null} The greatest it can be: the number after it, or the maximum (`null`: no greatest)
 */
function highest(state, at) {
  const after = state.values[at + 1] ?? null
  const { max } = state.scale
  return after === null ? max : max === null ? after : Math.min(max, after)
}

/**
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @param {number} value - A number
 * @returns {number} The step nearest it, held between the least and greatest the number at `at` can be
 */
function held(state, at, value) {
  const { max } = state.scale
  const base = state.scale.min ?? 0
  const steps = Math.round((value - base) / state.scale.step)
  const onStep = Math.round((base + steps * state.scale.step) * state.unit) / state.unit
  const snapped = max !== null && Math.abs(max - value) < Math.abs(onStep - value) ? max : onStep
  const top = highest(state, at)
  const bottom = lowest(state, at)
  const below = top === null ? snapped : Math.min(top, snapped)
  return bottom === null ? below : Math.max(bottom, below)
}

/**
 * @param {SteppedState} state - The state, its numbers those held so far
 * @param {readonly number[]} numbers - The numbers not yet held
 * @returns {SteppedState} The state, every number held to the scale and to the numbers before it
 */
function holdAll(state, numbers) {
  const [first] = numbers
  if (first === undefined) {
    return state
  }
  const value = held(state, state.values.length, first)
  return holdAll({ ...state, values: [...state.values, value] }, numbers.slice(1))
}

/**
 * @param {Scale} scale - The scale
 * @param {readonly number[]} numbers - Numbers
 * @returns {SteppedState} The state, each number held to the scale and to the numbers before it
 */
function settled(scale, numbers) {
  const unit = Math.max(unitOf(scale.step, 1), unitOf(scale.min ?? 0, 1))
  return holdAll({ scale, unit, values: [] }, numbers)
}

/**
 * @param {Readonly<{ scale: Scale, values: readonly number[] }>} params - The scale, and the numbers at first
 * @returns {SteppedResult} The first state
 */
function init(params) {
  return [settled(params.scale, params.values), []]
}

/**
 * Moves the number at `at` to `value`, making the change if it changes anything
 * @param {SteppedState} state - The state
 * @param {i53} at - The number's index
 * @param {number} value - Where it goes, before it is held
 * @returns {SteppedResult} The state after, and the change
 */
function moved(state, at, value) {
  const current = state.values[at]
  if (current === undefined) {
    return [state, []]
  }
  const next = held(state, at, value)
  if (next === current) {
    return [state, []]
  }
  const after = state.values.map((one, /** @type {i53} */ index) => (index === at ? next : one))
  return [{ ...state, values: after }, [{ op: { set: after }, type: 'change' }]]
}

/**
 * @param {SteppedState} state - The state
 * @param {SteppedInput} input - A move, what shows, or the scale
 * @returns {SteppedResult} The state after, and the change a move made
 */
function step(state, input) {
  switch (input.type) {
    case 'by': {
      return moved(state, input.at, (state.values[input.at] ?? 0) + input.by * state.scale.step)
    }
    case 'page': {
      return moved(state, input.at, (state.values[input.at] ?? 0) + input.by * state.scale.page * state.scale.step)
    }
    case 'edge': {
      const edge = input.edge > 0 ? lowest(state, input.at) : highest(state, input.at)
      return edge === null ? [state, []] : moved(state, input.at, edge)
    }
    case 'toValue': {
      return moved(state, input.at, input.value)
    }
    case 'value': {
      return [settled(state.scale, input.values), []]
    }
    case 'scale': {
      return [settled(input.scale, state.values), []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SteppedState} state - The state
 * @returns {readonly number[]} The numbers, in order
 */
function values(state) {
  return state.values
}

/**
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @returns {number | null} The least it can be now (`null`: no least)
 */
function least(state, at) {
  return lowest(state, at)
}

/**
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @returns {number | null} The greatest it can be now (`null`: no greatest)
 */
function greatest(state, at) {
  return highest(state, at)
}

/**
 * @param {SteppedState} state - The state
 * @param {number} value - A number
 * @returns {number} Where it is on the scale, from 0 at the minimum to 1 at the maximum (0 for a scale of no length or no bound)
 */
function fraction(state, value) {
  const { max } = state.scale
  const { min } = state.scale
  return max !== null && min !== null && max > min ? Math.min(1, Math.max(0, (value - min) / (max - min))) : 0
}

/**
 * @param {readonly number[]} numbers - The numbers
 * @param {number} value - A number
 * @param {i53} at - The index looked at next
 * @param {i53} best - The nearest so far (-1: none)
 * @returns {i53} The nearest from `at` on, or `best`
 */
function nearestFrom(numbers, value, at, best) {
  const one = numbers[at]
  if (one === undefined) {
    return best
  }
  const was = numbers[best]
  const nearer =
    was === undefined ||
    Math.abs(one - value) < Math.abs(was - value) ||
    (Math.abs(one - value) === Math.abs(was - value) && value > one)
  return nearestFrom(numbers, value, at + 1, nearer ? at : best)
}

/**
 * The number a move to `value` would move: the nearest to it, and of two equally near, the later when `value` is above
 * them (so thumbs pressed together part the way they are pulled)
 * @param {SteppedState} state - The state
 * @param {number} value - A number
 * @returns {i53} Its index; -1 with no numbers
 */
function nearest(state, value) {
  return nearestFrom(state.values, value, 0, -1)
}

/**
 * The number a value would be at `at`, were it moved there: the step nearest it, held between the least and greatest
 * the number at `at` can be (an index past the numbers is held to the scale and the number before it)
 * @param {SteppedState} state - The state
 * @param {i53} at - A number's index
 * @param {number} value - A number
 * @returns {number} The number it would be
 */
function onScale(state, at, value) {
  return held(state, at, value)
}

const steppedValues = { fraction, greatest, init, least, nearest, onScale, step, values }

export { steppedValues }
