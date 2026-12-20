/**
 * The spinbutton (spinbutton.js) as a component. `value` is its number (`null`: none): the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultValue` (no number when neither is given); each change
 * is told to the app, which settles it. `min` and `max` bound it where given, `step` (1) and `page` (10 steps) move it;
 * `buttons` shows the increase and decrease buttons (the `increase` and `decrease` slots hold their content, and
 * `increaseLabel` and `decreaseLabel` name them: "Increase" and "Decrease"). `disabled`, `readOnly`, `required` and
 * `invalid` are its states, `label` its accessible name where no visible label names it (a host names the elements
 * outside that label and describe it `label` and `description`), `placeholder` the field's. Its text is read and written as plain decimal
 * numbers unless `implementations` gives `parse` and `format` (a locale's, through `Intl.NumberFormat`), and
 * `valueText` the text read for a number.
 */

import { spinbuttonMessages } from './spinbutton-messages.js'
import { PLAIN_SPINBUTTON, spinbutton } from './spinbutton.js'

/** @import { SpinbuttonImplementations, SpinbuttonInput, SpinbuttonParams } from './spinbutton.js' */

/** @typedef {number} i53 */

/**
 * The spinbutton's props as a component: its number (`defaultValue` where the component keeps it), the rest of its
 * parameters, each defaulted, and the implementations to swap for the plain ones
 * @typedef {Readonly<{
 *   value?: number | null | undefined,
 *   defaultValue?: number | null | undefined,
 *   min?: number | null | undefined,
 *   max?: number | null | undefined,
 *   step?: number | undefined,
 *   page?: number | undefined,
 *   disabled?: boolean | undefined,
 *   readOnly?: boolean | undefined,
 *   required?: boolean | undefined,
 *   invalid?: boolean | undefined,
 *   buttons?: boolean | undefined,
 *   increaseLabel?: string | undefined,
 *   decreaseLabel?: string | undefined,
 *   label?: string | null | undefined,
 *   placeholder?: string | null | undefined,
 *   implementations?: Partial<SpinbuttonImplementations> | undefined,
 * }>} SpinbuttonProps
 */

/**
 * @param {SpinbuttonProps} props - The props
 * @returns {number | null} The number as the component starts with it
 */
function valueOf(props) {
  return props.value === undefined ? (props.defaultValue ?? null) : props.value
}

/**
 * @param {SpinbuttonProps} props - The props
 * @returns {SpinbuttonParams} The spinbutton's parameters
 */
function paramsOf(props) {
  return {
    buttons: props.buttons ?? false,
    decreaseLabel: props.decreaseLabel ?? 'Decrease',
    disabled: props.disabled ?? false,
    increaseLabel: props.increaseLabel ?? 'Increase',
    invalid: props.invalid ?? false,
    label: props.label ?? null,
    max: props.max ?? null,
    min: props.min ?? null,
    page: props.page ?? 10,
    placeholder: props.placeholder ?? null,
    readOnly: props.readOnly ?? false,
    required: props.required ?? false,
    step: props.step ?? 1,
    value: valueOf(props),
  }
}

/**
 * @param {SpinbuttonParams} params - New parameters
 * @returns {SpinbuttonInput} The spinbutton told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {SpinbuttonProps} props - The props
 * @returns {number | null | undefined} The number as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {unknown} effect - An effect the spinbutton made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: number | null }> }>} Whether it is a change to its number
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
 * @param {number | null} value - The app's number
 * @returns {SpinbuttonInput} The spinbutton told it
 */
function valueInput(value) {
  return { type: 'value', value }
}

/**
 * @param {i53} id - A change
 * @param {boolean} confirmed - Whether the app took it
 * @returns {SpinbuttonInput} The spinbutton told so
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'value' }
}

/**
 * @param {SpinbuttonImplementations} _implementations - The implementations
 * @param {number | null} _value - The number before
 * @param {Readonly<{ set: number | null }>} op - A change
 * @returns {number | null} The number after it
 */
function applyValue(_implementations, _value, op) {
  return op.set
}

/**
 * @param {SpinbuttonImplementations} implementations - The implementations
 * @returns {ReturnType<typeof spinbutton>} The spinbutton wired with them
 */
function wired(implementations) {
  return spinbutton(implementations)
}

/** The spinbutton as a ready component */
const spinbuttonComponent = {
  collection: '',
  implementations: PLAIN_SPINBUTTON,
  messages: spinbuttonMessages,
  params: paramsOf,
  paramsChanged: paramsInput,
  slots: ['increase', 'decrease'],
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

export { spinbuttonComponent }
