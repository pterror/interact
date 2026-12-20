/**
 * The disclosure of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/): a button that shows and
 * hides a panel. The button is a toggle (button.js) whose state is `aria-expanded`, and it controls the panel, which is
 * hidden while the disclosure is closed. The app fills the button (the `summary` slot) and the panel (the default
 * slot). Which input makes which command is the bindings' (disclosure-bindings.js); nothing here names a key.
 */

import { part } from '@pterror/interact-behavior/view'

import { CONTROL, DESCRIPTION, controlInit, controlStep } from './button.js'

/** @import { Part, View } from '@pterror/interact-behavior/view' */
/** @import { ButtonEffect, ButtonInput, ButtonKind, ButtonParams, ButtonState, Checked } from './button.js' */
/** @import { Result } from './routes.js' */

/**
 * The disclosure
 * @typedef {Readonly<{
 *   init: (params: ButtonParams) => Result<ButtonState, ButtonEffect>,
 *   step: (state: ButtonState, input: ButtonInput) => Result<ButtonState, ButtonEffect>,
 *   view: (state: ButtonState, params: ButtonParams) => View,
 *   checked: (state: ButtonState) => Checked,
 * }>} Disclosure
 */

/** @type {ButtonKind} */
const DISCLOSURE = { aria: 'expanded', name: 'trigger', role: 'button', value: 'open' }

/** The id of the panel */
const PANEL = 'panel'

/**
 * The view: the disclosure, holding its button and its panel
 * @param {ButtonState} state - The state
 * @param {ButtonParams} params - What it started from: the button's name
 * @returns {View} The view
 */
function viewOf(state, params) {
  const open = state.checked === true
  /** @type {Part} */
  const trigger = {
    ...part(CONTROL, 'trigger', null),
    aria: {
      controls: { item: null, part: PANEL },
      describedby: DESCRIPTION,
      disabled: state.disabled,
      expanded: open,
      label: params.label,
    },
    content: [{ slot: 'summary' }],
    role: 'button',
    states: { disabled: state.disabled, open },
    // Disabled, out of the tab sequence (APG's focusability of disabled controls)
    tabindex: state.disabled ? -1 : null,
  }
  /** @type {Part} */
  const panel = { ...part(PANEL, 'panel', null), content: [{ slot: 'default' }], hidden: !open, states: { open } }
  /** @type {Part} */
  const root = {
    ...part('disclosure', 'disclosure', null),
    content: [{ part: trigger }, { part: panel }],
    states: { open },
  }
  return { focus: state.focused ? { item: null, part: CONTROL } : null, reveal: null, root }
}

/**
 * @param {ButtonState} state - The state
 * @returns {Checked} Whether it is open
 */
function openOf(state) {
  return state.checked
}

/**
 * The disclosure: a press on its button opens or closes it
 * @type {Disclosure}
 */
const disclosure = {
  checked: openOf,
  init: (params) => controlInit(params),
  step: (state, input) => controlStep(DISCLOSURE, state, input),
  view: (state, params) => viewOf(state, params),
}

export { disclosure }
