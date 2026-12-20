/**
 * What the slider's components share: their props beside the value, read into the slider's parameters, and the value
 * the slider tells its changes by.
 */

/** @import { Direction, Orientation, SliderImplementations, SliderInput, SliderParams } from './slider.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The slider's props as a component, beside its value. `min` and `max` are the scale's ends (0 and 100 when not
 * given); `step` the step between two numbers (1); `page` how many steps a page is (10); `orientation` is
 * `horizontal` when not given; `direction` the writing direction (`ltr` when not given), which turns a horizontal
 * slider's arrows and pointer round in `rtl`; `disabled` whether it takes no input; `label` its accessible name, if it has no
 * visible one; `implementations` the implementations to swap for the ready ones
 * @typedef {Readonly<{
 *   min?: number | undefined,
 *   max?: number | undefined,
 *   step?: number | undefined,
 *   page?: i32 | undefined,
 *   orientation?: Orientation | undefined,
 *   direction?: Direction | undefined,
 *   disabled?: boolean | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<SliderImplementations> | undefined,
 * }>} SliderScaleProps
 */

/**
 * @param {SliderScaleProps} props - The props
 * @param {readonly number[]} values - The numbers it starts with
 * @param {readonly string[]} thumbLabels - Each thumb's name
 * @returns {SliderParams} The slider's parameters
 */
function sliderParams(props, values, thumbLabels) {
  return {
    disabled: props.disabled ?? false,
    label: props.label ?? null,
    max: props.max ?? 100,
    min: props.min ?? 0,
    direction: props.direction ?? 'ltr',
    orientation: props.orientation ?? 'horizontal',
    page: props.page ?? 10,
    step: props.step ?? 1,
    thumbLabels,
    values,
  }
}

/**
 * @param {SliderParams} params - New parameters
 * @returns {SliderInput} The slider told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {unknown} effect - An effect the slider made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: readonly number[] }> }>} Whether it is a change to its
 *   numbers
 */
function isValueChange(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === 'value' &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {readonly number[]} values - The numbers, as the app has them
 * @returns {SliderInput} The slider told them
 */
function valuesInput(values) {
  return { type: 'value', values }
}

/**
 * @param {i53} id - A change to the numbers
 * @param {boolean} confirmed - Whether the app took it
 * @returns {SliderInput} The slider told it was confirmed or refused
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'value' }
}

/**
 * The ready implementations: the value text is the number's own
 * @type {SliderImplementations}
 */
const READY_IMPLEMENTATIONS = { valueText: null }

export { READY_IMPLEMENTATIONS, isValueChange, paramsInput, sliderParams, valueSettled, valuesInput }
