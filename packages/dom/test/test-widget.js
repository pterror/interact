/**
 * A small hand-written widget for the renderer's tests: a button that opens a listbox of fruit in a popup, the active
 * option moved by navigation. Its keys are mapped here, in the test, since the bindings are another layer's. Focus is
 * state: the listbox has it while open, the button when it closes, and focus the platform moves comes back as input.
 */

import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { navigation } from '@pterror/interact-behavior/navigation'
import { part } from '@pterror/interact-behavior/view'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { DomInput } from '../src/input.js' */

/**
 * The fruit, whether the popup is modal, and what is true at first
 * @typedef {Readonly<{
 *   items: readonly string[],
 *   modal: boolean,
 *   open: boolean,
 *   active: string | null,
 *   focus: Ref | null,
 * }>} FruitParams
 */

/**
 * @typedef {Readonly<{ navigation: NavigationState, open: boolean, focus: Ref | null }>} FruitState
 */

/** @typedef {DomInput | NavigationInput} FruitInput */
/** @typedef {NavigationEffect | Readonly<{ type: 'announce', message: string, values: Readonly<{ item: string }> }>} FruitEffect */

const TRIGGER = { item: null, part: 'trigger' }
const LISTBOX = { item: null, part: 'listbox' }

/**
 * @param {FruitParams} params - The parameters
 * @returns {readonly [FruitState, readonly FruitEffect[]]} The first state
 */
function init(params) {
  const [nav] = navigation.init({ active: params.active })
  return [{ focus: params.focus, navigation: nav, open: params.open }, []]
}

/**
 * Moves the active option
 * @param {FruitState} state - The state
 * @param {NavigationInput} move - The move
 * @returns {readonly [FruitState, readonly FruitEffect[]]} The state after
 */
function navigate(state, move) {
  const before = navigation.active(state.navigation)
  const [nav, effects] = navigation.step(state.navigation, move)
  const after = navigation.active(nav)
  /** @type {FruitEffect[]} */
  const said =
    after !== null && after !== before ? [{ message: 'active', type: 'announce', values: { item: String(after) } }] : []
  return [{ ...state, navigation: nav }, [...effects, ...said]]
}

/**
 * @param {FruitState} state - The state
 * @param {boolean} open - Whether the popup is open after
 * @returns {readonly [FruitState, readonly FruitEffect[]]} The state after: focus in the listbox while it is open, on
 *   the button once it closes
 */
function opened(state, open) {
  return [{ ...state, focus: open ? LISTBOX : TRIGGER, open }, []]
}

/**
 * @param {FruitState} state - The state
 * @param {FruitInput} input - An input
 * @returns {readonly [FruitState, readonly FruitEffect[]]} The state after
 */
function step(state, input) {
  if (
    !('type' in input) ||
    input.type === 'by' ||
    input.type === 'edge' ||
    input.type === 'toItem' ||
    input.type === 'stop'
  ) {
    return navigate(state, input)
  }
  if (input.type === 'keyDown') {
    if (input.key === 'ArrowDown' || input.key === 'ArrowUp') {
      return state.open ? navigate(state, { by: input.key === 'ArrowDown' ? 1 : -1, type: 'by' }) : opened(state, true)
    }
    if ((input.key === 'Escape' || input.key === 'Enter') && state.open) {
      return opened(state, false)
    }
  }
  if (input.type === 'pointer' && input.phase === 'down') {
    if (input.part === 'trigger') {
      return opened(state, !state.open)
    }
    if (input.part === 'option' && input.item !== null) {
      return navigate(state, { item: input.item, type: 'toItem' })
    }
    if (input.part === null && state.open) {
      return opened(state, false)
    }
  }
  if (input.type === 'focused') {
    return [{ ...state, focus: input.part }, []]
  }
  return [state, []]
}

/**
 * @param {FruitState} state - The state
 * @param {FruitParams} params - The parameters
 * @returns {View} The view
 */
function view(state, params) {
  const active = navigation.active(state.navigation)
  /** @type {readonly Part[]} */
  const options = params.items.map((item) => ({
    ...part('option', 'option', item),
    aria: { selected: item === active },
    content: [{ collection: 'fruit', item }],
    role: 'option',
    states: { active: item === active },
  }))
  /** @type {Part} */
  const trigger = {
    ...part('trigger', 'trigger', null),
    aria: { controls: LISTBOX, expanded: state.open, haspopup: 'listbox' },
    content: [{ text: 'Fruit' }],
    role: 'button',
    states: { open: state.open },
    tabindex: 0,
  }
  /** @type {Part} */
  const listbox = {
    ...part('listbox', 'listbox', null),
    aria: {
      activedescendant: active === null ? null : { item: active, part: 'option' },
      labelledby: TRIGGER,
    },
    content: options.map((option) => ({ part: option })),
    hidden: !state.open,
    popup: { anchor: TRIGGER, fallbacks: ['block-start'], modal: params.modal, side: 'block-end' },
    role: 'listbox',
    tabindex: 0,
  }
  return {
    focus: state.focus,
    reveal: state.open && active !== null ? { item: active, part: 'option' } : null,
    root: { ...part('root', 'fruit-picker', null), content: [{ part: trigger }, { part: listbox }] },
  }
}

const fruitPicker = { init, step, view }

/**
 * The implementations the picker asks: its neighbors among the fruit
 * @param {readonly string[]} items - The fruit
 * @returns {Readonly<{ neighbor: import('@pterror/interact-behavior/host').Implementation<FruitInput> }>} They
 */
function fruitImplementations(items) {
  return {
    neighbor: (question, reply) => {
      const from = typeof question['from'] === 'string' ? question['from'] : null
      const by = typeof question['by'] === 'number' ? question['by'] : 0
      reply({ answer: question.id, more: false, value: arrayNeighbor(items, from, by) })
    },
  }
}

/** The naming the tests use */
const NAMING = { outside: {}, prefix: 'fruit' }

/** @type {FruitParams} */
const FRUIT = { active: 'apple', focus: null, items: ['apple', 'banana', 'cherry'], modal: false, open: false }

export { FRUIT, NAMING, fruitImplementations, fruitPicker }
