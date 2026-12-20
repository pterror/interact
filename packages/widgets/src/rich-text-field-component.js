/**
 * The rich text field (rich-text-field.js) as a component: a field the platform edits whose text is drawn in runs
 * styled by its syntax tree, with suggestions in a listbox popup. `value` is its text: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each edit is a
 * change told to the app, which settles it. `multiline` lets it take several lines. Its tree is parsed as lines, and
 * `rules` names the classes, drawn as the runs' states, each kind of node's text takes (`{ Line: ['line'] }`); `words`
 * are the words it suggests, for the word being written. `overlays` mark ranges of it with classes of their own, drawn
 * as the runs' states after the rules': a search's matches (`{ search: { query, classes } }`) or ranges found elsewhere
 * in the text as it is (`{ ranges }`). `implementations` swaps the ready Parse and Suggest (lezer's
 * parser, through `@pterror/interact-lezer`; `null` lets the question leave the widget, for `hostImplementations` to
 * answer), and how an overlay is asked for its ranges. `placeholder` is HTML's, shown while it is empty; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it (a host names the elements outside that label and describe it
 * `label` and `description`). Its text committed (Enter in a single-line field, focus leaving after an edit) is the
 * `commit` event, its `value` the text.
 */

import { plainRichTextFieldImplementations } from './plain-rich-text-field.js'
import { richTextFieldMessages } from './rich-text-field-messages.js'
import { richTextField } from './rich-text-field.js'

/** @import { Rules } from '@pterror/interact-behavior/rule-runs' */
/** @import { PlainOverlay } from './plain-rich-text-field.js' */
/**
 * @import {
 *   RichTextField,
 *   RichTextFieldImplementations,
 *   RichTextFieldInput,
 *   RichTextFieldParams,
 * } from './rich-text-field.js'
 */

/** @typedef {number} i53 */

/** How many steps it keeps to undo */
const DEPTH = 100

/** @typedef {RichTextFieldImplementations<readonly string[], PlainOverlay>} Implementations */

/**
 * The rich text field's props as a component: its text (`defaultValue` where the component keeps it), and the rest
 * of its parameters, each defaulted (a single line, no rules, no overlays, no words, editable, named by nothing); and the
 * implementations to swap for the ready ones
 * @typedef {Readonly<{
 *   value?: string | undefined,
 *   defaultValue?: string | undefined,
 *   multiline?: boolean | undefined,
 *   rules?: Rules | undefined,
 *   words?: readonly string[] | undefined,
 *   overlays?: readonly PlainOverlay[] | undefined,
 *   placeholder?: string | null | undefined,
 *   readOnly?: boolean | undefined,
 *   disabled?: boolean | undefined,
 *   required?: boolean | undefined,
 *   invalid?: boolean | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<Implementations> | undefined,
 * }>} RichTextFieldProps
 */

/** No rules: the text is drawn in one run */
const NO_RULES = {}

/** No overlays */
/** @type {readonly PlainOverlay[]} */
const NO_OVERLAYS = []

/** No words to suggest */
/** @type {readonly string[]} */
const NO_WORDS = []

/**
 * @param {RichTextFieldProps} props - The props
 * @returns {string} The text as the component starts with it
 */
function valueOf(props) {
  return props.value ?? props.defaultValue ?? ''
}

/**
 * @param {RichTextFieldProps} props - The props
 * @returns {RichTextFieldParams<readonly string[], PlainOverlay>} The field's parameters
 */
function paramsOf(props) {
  return {
    collection: props.words ?? NO_WORDS,
    depth: DEPTH,
    disabled: props.disabled ?? false,
    invalid: props.invalid ?? false,
    label: props.label ?? null,
    multiline: props.multiline ?? false,
    overlays: props.overlays ?? NO_OVERLAYS,
    placeholder: props.placeholder ?? null,
    readOnly: props.readOnly ?? false,
    required: props.required ?? false,
    rules: props.rules ?? NO_RULES,
    value: valueOf(props),
  }
}

/**
 * @param {RichTextFieldParams<readonly string[], PlainOverlay>} params - New parameters
 * @returns {RichTextFieldInput<readonly string[], PlainOverlay>} The field told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * @param {RichTextFieldProps} props - The props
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
 * @param {string} value - The app's text
 * @returns {RichTextFieldInput<readonly string[], PlainOverlay>} The field told it
 */
function valueInput(value) {
  return { type: 'value', value }
}

/**
 * @param {i53} id - A change
 * @param {boolean} confirmed - Whether the app took it
 * @returns {RichTextFieldInput<readonly string[], PlainOverlay>} The field told so
 */
function valueSettled(id, confirmed) {
  return { id, type: confirmed ? 'confirmed' : 'rejected', value: 'value' }
}

/**
 * @param {Implementations} _implementations - The implementations
 * @param {string} _value - The text before
 * @param {Readonly<{ set: string }>} op - A change
 * @returns {string} The text after it
 */
function applyValue(_implementations, _value, op) {
  return op.set
}

/**
 * @param {Implementations} implementations - The implementations
 * @returns {RichTextField<readonly string[], PlainOverlay>} The field wired with them
 */
function wired(implementations) {
  return richTextField(implementations)
}

/** The rich text field as a ready component */
const richTextFieldComponent = {
  collection: '',
  implementations: plainRichTextFieldImplementations,
  messages: richTextFieldMessages,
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

export { richTextFieldComponent }
