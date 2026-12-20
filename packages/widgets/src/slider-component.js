/**
 * The slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider/): one thumb on a scale from `min`
 * to `max`, on its steps. `value` is the thumb's number: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultValue` (the minimum when neither is given). A change is told to the app, which
 * settles it; `valueCommit` is told once a person has done moving the thumb. The track is the root part, `thumb`
 * the thumb and `range` the part of the track from the minimum to it, both placed along the track as percentages.
 */

import { sliderMessages } from './slider-messages.js'
import {
  READY_IMPLEMENTATIONS,
  isValueChange,
  paramsInput,
  sliderParams,
  valueSettled,
  valuesInput,
} from './slider-parts.js'
import { slider } from './slider.js'

/** @import { Slider, SliderImplementations, SliderParams } from './slider.js' */
/** @import { SliderScaleProps } from './slider-parts.js' */

/**
 * The slider's props as a component: its number (`defaultValue` where the component keeps it), and its scale
 * @typedef {SliderScaleProps & Readonly<{
 *   value?: number | undefined,
 *   defaultValue?: number | undefined,
 * }>} SliderProps
 */

/**
 * @param {SliderProps} props - The props
 * @returns {number} The number as the component starts with it
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? props.min ?? 0
}

/**
 * @param {SliderProps} props - The props
 * @returns {SliderParams} The slider's parameters
 */
function paramsOf(props) {
  return sliderParams(props, [valueOf(props)], [])
}

/**
 * @param {SliderImplementations} _implementations - The implementations the slider is wired with
 * @param {number} _value - The number before
 * @param {Readonly<{ set: readonly number[] }>} op - A change
 * @returns {number} The number after it
 */
function applyValue(_implementations, _value, op) {
  return op.set[0] ?? 0
}

/**
 * @param {number} value - The number, as the app has it
 * @returns {ReturnType<typeof valuesInput>} The slider told it
 */
function valueInput(value) {
  return valuesInput([value])
}

/**
 * @param {SliderProps} props - The props
 * @returns {number | undefined} The number as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {SliderImplementations} implementations - The implementations
 * @returns {Slider} The slider wired with them
 */
function wired(implementations) {
  return slider(implementations)
}

/** The slider as a ready component */
const sliderComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: sliderMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  values: {
    value: {
      apply: applyValue,
      change: 'value',
      initial: valueOf,
      input: valueInput,
      isChange: isValueChange,
      read: valueRead,
      settled: valueSettled,
    },
  },
  widget: wired,
}

export { sliderComponent }
