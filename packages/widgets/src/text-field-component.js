/**
 * The text field (text-field.js) as a component: a field the platform edits. `value` is its text: the app's when its
 * prop is given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each
 * edit is a change told to the app, which settles it. `multiline` makes it a textarea. `type`, `placeholder` and
 * `autocomplete` are HTML's; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it; `description` the name of the element outside that describes it.
 * Its text committed (Enter in a single-line field, focus leaving after an edit) is the `commit` event, its `value`
 * the text.
 */

import { READY_IMPLEMENTATIONS, isChangeTo } from './button-parts.js'
import { textFieldMessages } from './text-field-messages.js'
import { textField } from './text-field.js'

/** @import { ButtonImplementations } from './button-parts.js' */
/** @import { TextFieldInput, TextFieldParams } from './text-field.js' */

/** @typedef {number} i53 */

/**
 * The text field's props as a component: its text (`defaultValue` where the component keeps it), and the rest of its
 * parameters, each defaulted (a single line of plain text, editable, named by nothing); and the implementations to
 * swap for the ready ones (it has none)
 * @typedef {Readonly<{
 *   value?: string | undefined,
 *   defaultValue?: string | undefined,
 *   multiline?: boolean | undefined,
 *   type?: TextFieldParams['type'] | undefined,
 *   placeholder?: string | null | undefined,
 *   autocomplete?: string | null | undefined,
 *   readOnly?: boolean | undefined,
 *   disabled?: boolean | undefined,
 *   required?: boolean | undefined,
 *   invalid?: boolean | undefined,
 *   label?: string | null | undefined,
 *   description?: string | null | undefined,
 *   implementations?: Partial<ButtonImplementations> | undefined,
 * }>} TextFieldProps
 */

/**
 * @param {TextFieldProps} props - The props
 * @returns {string} The text as the component starts with it
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? ''
}

/**
 * @param {TextFieldProps} props - The props
 * @returns {TextFieldParams} The field's parameters
 */
function paramsOf(props) {
  return {
    autocomplete: props.autocomplete ?? null,
    description: props.description ?? null,
    disabled: props.disabled ?? false,
    invalid: props.invalid ?? false,
    label: props.label ?? null,
    multiline: props.multiline ?? false,
    placeholder: props.placeholder ?? null,
    readOnly: props.readOnly ?? false,
    required: props.required ?? false,
    type: props.type ?? 'text',
    value: valueOf(props),
  }
}

/**
 * @param {TextFieldParams} params - New parameters
 * @returns {TextFieldInput} The field told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {TextFieldProps} props - The props
 * @returns {string | undefined} The text as the app gives it, if it does
 */
function valueRead(props) {
  return props.value
}

/**
 * @param {unknown} effect - An effect the field made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: string }> }>} Whether it is a change to its text
 */
function isValueChange(effect) {
  return isChangeTo('value', effect)
}

/**
 * @param {string} value - The app's text
 * @returns {TextFieldInput} The field told it
 */
function valueInput(value) {
  return { type: 'value', value }
}

/**
 * @param {i53} id - A change
 * @param {boolean} confirmed - Whether the app took it
 * @returns {TextFieldInput} The field told so
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'value' }
}

/**
 * @param {ButtonImplementations} _implementations - The implementations
 * @param {string} _value - The text before
 * @param {Readonly<{ set: string }>} op - A change
 * @returns {string} The text after it
 */
function applyValue(_implementations, _value, op) {
  return op.set
}

/** @returns {typeof textField} The text field, which takes no implementations */
function wired() {
  return textField
}

/** The text field as a ready component */
const textFieldComponent = {
  collection: '',
  implementations: READY_IMPLEMENTATIONS,
  messages: textFieldMessages,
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

export { textFieldComponent }
