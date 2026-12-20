/**
 * What the components of the button, the toggle button, the checkbox and the switch share: their props beside the
 * state, read into a control's parameters, and the state a control tells its changes by.
 */

/** @import { ButtonInput, ButtonParams, Checked } from './button.js' */

/** @typedef {number} i53 */

/**
 * A control's implementations: none
 * @typedef {Readonly<Record<string, never>>} ButtonImplementations
 */

/**
 * A control's props as a component, beside its state: `disabled` whether it takes no input; `label` its accessible
 * name, when its content doesn't give it one; `implementations` the implementations to swap for the ready ones (it
 * has none)
 * @typedef {Readonly<{
 *   disabled?: boolean | undefined,
 *   label?: string | null | undefined,
 *   implementations?: Partial<ButtonImplementations> | undefined,
 * }>} ButtonBaseProps
 */

/**
 * The ready implementations: none
 * @type {ButtonImplementations}
 */
const READY_IMPLEMENTATIONS = {}

/**
 * @param {ButtonBaseProps} props - The props
 * @param {Checked} checked - The state it starts with
 * @returns {ButtonParams} The control's parameters
 */
function buttonParams(props, checked) {
  return { checked, disabled: props.disabled ?? false, label: props.label ?? null, triState: false }
}

/**
 * @param {ButtonParams} params - New parameters
 * @returns {ButtonInput} The control told them
 */
function paramsInput(params) {
  return { params, type: 'params' }
}

/**
 * Whether an effect is a change to a bound value
 * @param {string} value - The bound value
 * @param {unknown} effect - An effect the control made
 * @returns {effect is Readonly<{ id: i53, op: Readonly<{ set: Checked }> }>} Whether it is
 */
function isChangeTo(value, effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'change' &&
    'value' in effect &&
    effect.value === value &&
    'id' in effect &&
    typeof effect.id === 'number' &&
    'op' in effect
  )
}

/**
 * @param {Checked} checked - The state, as the app has it
 * @returns {ButtonInput} The control told it
 */
function checkedInput(checked) {
  return { checked, type: 'value' }
}

/**
 * A change settled
 * @param {string} value - The bound value it is to
 * @returns {(id: i53, confirmed: boolean) => ButtonInput} The control told it was confirmed or refused
 */
function settledOf(value) {
  return (id, confirmed) => ({ id, type: confirmed ? 'confirmed' : 'rejected', value })
}

/**
 * @param {unknown} _implementations - The implementations the control is wired with: none
 * @param {Checked} _checked - The state before
 * @param {Readonly<{ set: Checked }>} op - A change
 * @returns {Checked} The state after it
 */
function applyChecked(_implementations, _checked, op) {
  return op.set
}

export { READY_IMPLEMENTATIONS, applyChecked, buttonParams, checkedInput, isChangeTo, paramsInput, settledOf }
