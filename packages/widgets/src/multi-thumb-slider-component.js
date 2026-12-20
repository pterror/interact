/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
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
 * The multi-thumb slider's props as a component: its numbers (`defaultValue` where the component keeps them), each
 * thumb's name, and its scale
 * @typedef {SliderScaleProps & Readonly<{
 *   value?: readonly number[] | undefined,
 *   defaultValue?: readonly number[] | undefined,
 *   thumbLabels?: readonly string[] | undefined,
 * }>} MultiThumbSliderProps
 */

/**
 * @param {MultiThumbSliderProps} props - The props
 * @returns {readonly number[]} The numbers as the component starts with them
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? []
}

/**
 * @param {MultiThumbSliderProps} props - The props
 * @returns {SliderParams} The slider's parameters
 */
function paramsOf(props) {
  return sliderParams(props, valueOf(props), props.thumbLabels ?? [])
}

/**
 * @param {SliderImplementations} _implementations - The implementations the slider is wired with
 * @param {readonly number[]} _value - The numbers before
 * @param {Readonly<{ set: readonly number[] }>} op - A change
 * @returns {readonly number[]} The numbers after it
 */
function applyValue(_implementations, _value, op) {
  return op.set
}

/**
 * @param {MultiThumbSliderProps} props - The props
 * @returns {readonly number[] | undefined} The numbers as the app gives them, if it does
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

/** The multi-thumb slider as a ready component */
const multiThumbSliderComponent = {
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
      input: valuesInput,
      isChange: isValueChange,
      read: valueRead,
      settled: valueSettled,
    },
  },
  widget: wired,
}

export { multiThumbSliderComponent }
