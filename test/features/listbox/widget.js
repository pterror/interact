/**
 * C5's fixture (docs/architecture.md): a listbox composed by hand from behavior's modules, which starts without
 * typeahead, range selection, windowing or reorder by drag. Each is added by a commit that adds files and changes only
 * this file, the widget's wiring. Every question is answered in place, from the items.
 */

import { arrayCompare } from '../../../packages/behavior/src/array-compare.js'
import { arrayNeighbor } from '../../../packages/behavior/src/array-neighbor.js'
import { idPrefixFind } from '../../../packages/behavior/src/id-prefix-find.js'
import { navigation } from '../../../packages/behavior/src/navigation.js'
import { rangeSelection } from '../../../packages/behavior/src/range-selection.js'
import { typeahead } from '../../../packages/behavior/src/typeahead.js'
import { part } from '../../../packages/behavior/src/view.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '../../../packages/behavior/src/navigation.js' */
/**
 * @import { RangeSelectionEffect, RangeSelectionInput, RangeSelectionState }
 *   from '../../../packages/behavior/src/range-selection.js'
 */
/** @import { TypeaheadEffect, TypeaheadInput, TypeaheadState } from '../../../packages/behavior/src/typeahead.js' */
/** @import { ItemId, Part, View } from '../../../packages/behavior/src/view.js' */

/**
 * @typedef {'next' | 'previous' | 'toggle' | 'type' | 'extendNext'} FixtureCommand
 */

/**
 * @typedef {Readonly<{ type: 'command', command: FixtureCommand, item: string | null, text: string, now: number }>
 *   | Readonly<{ type: 'time', now: number }>} FixtureInput
 */

/** @typedef {Readonly<{ items: readonly string[] }>} FixtureParams */

/**
 * @typedef {Readonly<{
 *   items: readonly string[],
 *   navigation: NavigationState,
 *   selection: RangeSelectionState,
 *   anchor: ItemId | null,
 *   typeahead: TypeaheadState,
 *   now: number,
 * }>} FixtureState
 */

/** @typedef {NavigationEffect | RangeSelectionEffect | TypeaheadEffect} FixtureEffect */

/** @typedef {readonly [FixtureState, readonly FixtureEffect[]]} FixtureResult */

/**
 * @param {FixtureParams} params - The items
 * @returns {FixtureResult} The first state
 */
function init(params) {
  /** @type {FixtureState} */
  const state = {
    anchor: null,
    items: params.items,
    navigation: navigation.init({ active: null })[0],
    now: 0,
    selection: rangeSelection.init({ intervals: [] })[0],
    typeahead: typeahead.init({ pause: 500 })[0],
  }
  return toSelection(state, { items: params.items, type: 'drawn' })
}

/**
 * Hands range selection an input, answering its comparisons from the items
 * @param {FixtureState} state - The state
 * @param {RangeSelectionInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toSelection(state, input) {
  const [next, effects] = rangeSelection.step(state.selection, input)
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) => {
      if ('question' in effect) {
        const value = effect.items.map((item) => ({
          item,
          orders: effect.others.map((other) => arrayCompare(done[0].items, item, other) ?? 0),
          others: effect.others,
        }))
        const [compared, made] = toSelection(done[0], { answer: effect.id, more: false, value })
        return [compared, [...done[1], ...made]]
      }
      return 'cancel' in effect ? done : [done[0], [...done[1], effect]]
    },
    /** @type {FixtureResult} */ ([{ ...state, selection: next }, []]),
  )
}

/**
 * Hands navigation an input, answering its questions from the items
 * @param {FixtureState} state - The state
 * @param {NavigationInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toNavigation(state, input) {
  const [next, effects] = navigation.step(state.navigation, input)
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) =>
      'question' in effect
        ? toNavigation(done[0], {
            answer: effect.id,
            more: false,
            value: arrayNeighbor(done[0].items, effect.from, effect.by),
          })
        : done,
    /** @type {FixtureResult} */ ([{ ...state, navigation: next }, []]),
  )
}

/**
 * Hands typeahead an input, answering its finds from the items; the item found becomes active
 * @param {FixtureState} state - The state
 * @param {TypeaheadInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toTypeahead(state, input) {
  const [next, effects] = typeahead.step(state.typeahead, input)
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) => {
      if ('question' in effect) {
        const value = idPrefixFind(done[0].items, effect.prefix, effect.from, effect.next)
        const [found, made] = toTypeahead(done[0], { answer: effect.id, more: false, value })
        return [found, [...done[1], ...made]]
      }
      if ('type' in effect && effect.type === 'found') {
        const [moved, made] = toNavigation(done[0], { item: effect.item, type: 'toItem' })
        return [moved, [...done[1], ...made]]
      }
      return 'cancel' in effect ? done : [done[0], [...done[1], effect]]
    },
    /** @type {FixtureResult} */ ([{ ...state, typeahead: next }, []]),
  )
}

/**
 * @param {FixtureState} state - The state
 * @param {FixtureInput} input - A command, or the time
 * @returns {FixtureResult} The state after
 */
function step(state, input) {
  const active = navigation.active(state.navigation)
  if (input.type === 'time') {
    return toTypeahead({ ...state, now: input.now }, { now: input.now, type: 'time' })
  }
  switch (input.command) {
    case 'next':
    case 'previous': {
      return toNavigation(state, { by: input.command === 'next' ? 1 : -1, type: 'by' })
    }
    case 'toggle': {
      return active === null ? [state, []] : toSelection({ ...state, anchor: active }, { item: active, type: 'toggle' })
    }
    case 'extendNext': {
      const [moved, made] = toNavigation(state, { by: 1, type: 'by' })
      const anchor = state.anchor ?? active
      const item = navigation.active(moved.navigation)
      if (anchor === null || item === null) {
        return [moved, made]
      }
      const [extended, more] = toSelection({ ...moved, anchor }, { anchor, item, type: 'extend' })
      return [extended, [...made, ...more]]
    }
    case 'type': {
      return toTypeahead({ ...state, now: input.now }, { from: active, now: input.now, text: input.text, type: 'type' })
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {FixtureState} state - The state
 * @returns {View} The listbox and its options
 */
function view(state) {
  const active = navigation.active(state.navigation)
  /** @type {readonly Part[]} */
  const options = state.items.map((item) => ({
    ...part('option', 'option', item),
    aria: { selected: rangeSelection.isSelected(state.selection, item) },
    content: [{ collection: 'options', item }],
    role: 'option',
    states: { active: item === active, selected: rangeSelection.isSelected(state.selection, item) },
  }))
  return {
    focus: null,
    reveal: active === null ? null : { item: active, part: 'option' },
    root: {
      ...part('listbox', 'listbox', null),
      aria: { activedescendant: active === null ? null : { item: active, part: 'option' }, multiselectable: true },
      content: options.map((option) => ({ part: option })),
      role: 'listbox',
      states: { typing: typeahead.typing(state.typeahead, state.now) },
      tabindex: 0,
    },
  }
}

const fixtureListbox = { init, step, view }

export { fixtureListbox }
