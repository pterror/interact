/**
 * A small widget for the terminal's tests, wired by hand from behavior's navigation: a trigger button that opens a
 * listbox popup of items, where one item is active and one can be chosen, and a second button. It keeps focus as state:
 * `focused` input sets it, opening moves it to the listbox, closing gives it back to the trigger.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { part } from '@pterror/interact-behavior/view'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */

/**
 * @typedef {Readonly<{
 *   items: readonly string[],
 *   nav: NavigationState,
 *   open: boolean,
 *   chosen: ItemId | null,
 *   focus: Ref | null,
 * }>} PickerState
 */

/**
 * @typedef {NavigationInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'open' }>
 *   | Readonly<{ type: 'close' }>
 *   | Readonly<{ type: 'choose' }>} PickerInput
 */

/**
 * @typedef {NavigationEffect | Readonly<{ type: 'announce', message: string, values: Readonly<{ item: ItemId }> }>}
 *   PickerEffect
 */

/** @typedef {readonly [PickerState, readonly PickerEffect[]]} PickerResult */

/** @type {Ref} */
const TRIGGER = { item: null, part: 'trigger' }
/** @type {Ref} */
const LIST = { item: null, part: 'list' }

/**
 * @param {Readonly<{ items: readonly string[] }>} params - The items
 * @returns {PickerResult} The first state
 */
function init(params) {
  const [nav, effects] = navigation.init({ active: params.items[0] ?? null })
  return [{ chosen: null, focus: null, items: params.items, nav, open: false }, effects]
}

/**
 * @param {PickerState} state - The state
 * @param {NavigationInput} input - A move or answer for navigation
 * @returns {PickerResult} The state after
 */
function navigate(state, input) {
  const [nav, effects] = navigation.step(state.nav, input)
  return [{ ...state, nav }, effects]
}

/**
 * @param {PickerState} state - The state
 * @param {PickerInput} input - An input
 * @returns {PickerResult} The state after
 */
function step(state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return navigate(state, input)
  }
  if (input.type === 'focused') {
    return [{ ...state, focus: input.part }, []]
  }
  if (input.type === 'open') {
    return navigate(
      { ...state, focus: LIST, open: true },
      { item: state.chosen ?? state.items[0] ?? null, type: 'toItem' },
    )
  }
  if (input.type === 'close') {
    return [{ ...state, focus: TRIGGER, open: false }, []]
  }
  if (input.type === 'choose') {
    const chosen = navigation.active(state.nav)
    if (!state.open || chosen === null) {
      return [state, []]
    }
    return [
      { ...state, chosen, focus: TRIGGER, open: false },
      [{ message: 'chosen', type: 'announce', values: { item: chosen } }],
    ]
  }
  return navigate(state, input)
}

/**
 * @param {PickerState} state - The state
 * @returns {View} What it means
 */
function view(state) {
  const active = navigation.active(state.nav)
  /** @type {Part[]} */
  const options = state.items.map((item) => ({
    ...part('option', 'option', item),
    aria: { selected: item === state.chosen },
    content: [{ text: item }],
    role: 'option',
    states: { active: item === active, selected: item === state.chosen },
  }))
  return {
    focus: state.focus,
    reveal: state.open && active !== null ? { item: active, part: 'option' } : null,
    root: {
      ...part('root', 'picker', null),
      content: [
        { part: { ...part('title', 'title', null), content: [{ text: 'Pick a fruit' }], role: 'heading' } },
        {
          part: {
            ...part('trigger', 'trigger', null),
            aria: { expanded: state.open, haspopup: 'listbox' },
            content: [{ text: state.chosen === null ? 'Choose…' : String(state.chosen) }],
            role: 'button',
            tabindex: 0,
          },
        },
        {
          part: {
            ...part('done', 'done', null),
            content: [{ text: 'Done' }],
            role: 'button',
            tabindex: 0,
          },
        },
        {
          part: {
            ...part('list', 'listbox', null),
            aria: { activedescendant: active === null ? null : { item: active, part: 'option' } },
            content: options.map((option) => ({ part: option })),
            hidden: !state.open,
            popup: { anchor: TRIGGER, fallbacks: ['block-start'], modal: false, side: 'block-end' },
            role: 'listbox',
            tabindex: 0,
          },
        },
      ],
    },
  }
}

const picker = { init, step, view }

export { picker }
