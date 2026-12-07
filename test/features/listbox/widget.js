/**
 * C5's fixture (docs/architecture.md): a listbox composed by hand from behavior's modules, which starts without
 * typeahead, range selection, windowing or reorder by drag. Each is added by a commit that adds files and changes only
 * this file, the widget's wiring. Every question is answered in place, from the items.
 */

import { arrayCompare } from '../../../packages/behavior/src/array-compare.js'
import { arrayItemsAt } from '../../../packages/behavior/src/array-items-at.js'
import { arrayLocate } from '../../../packages/behavior/src/array-locate.js'
import { arrayNeighbor } from '../../../packages/behavior/src/array-neighbor.js'
import { idPrefixFind } from '../../../packages/behavior/src/id-prefix-find.js'
import { navigation } from '../../../packages/behavior/src/navigation.js'
import { rangeSelection } from '../../../packages/behavior/src/range-selection.js'
import { rows } from '../../../packages/behavior/src/rows.js'
import { typeahead } from '../../../packages/behavior/src/typeahead.js'
import { part } from '../../../packages/behavior/src/view.js'
import { visibleRanks } from '../../../packages/behavior/src/visible-ranks.js'
import { windowing } from '../../../packages/behavior/src/windowing.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '../../../packages/behavior/src/navigation.js' */
/**
 * @import { RangeSelectionEffect, RangeSelectionInput, RangeSelectionState }
 *   from '../../../packages/behavior/src/range-selection.js'
 */
/** @import { TypeaheadEffect, TypeaheadInput, TypeaheadState } from '../../../packages/behavior/src/typeahead.js' */
/** @import { ItemId, Part, View } from '../../../packages/behavior/src/view.js' */
/**
 * @import { VisibleRanksEffect, VisibleRanksInput, VisibleRanksState }
 *   from '../../../packages/behavior/src/visible-ranks.js'
 */
/** @import { WindowingEffect, WindowingInput, WindowingState } from '../../../packages/behavior/src/windowing.js' */

/** Rows one unit high, five in view, and a screen more drawn each way */
const LAYOUT = { height: 1 }
const IN_VIEW = 5
const OVERSCAN = 1

/**
 * @typedef {'next' | 'previous' | 'toggle' | 'type' | 'extendNext'} FixtureCommand
 */

/**
 * @typedef {Readonly<{ type: 'command', command: FixtureCommand, item: string | null, text: string, now: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'scrolled', y: number }>} FixtureInput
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
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   told: Readonly<{ tracked: ItemId | null, from: number, to: number, drawn: readonly ItemId[] }>,
 * }>} FixtureState
 */

/**
 * @typedef {NavigationEffect | RangeSelectionEffect | TypeaheadEffect | VisibleRanksEffect | WindowingEffect}
 *   FixtureEffect
 */

/** @typedef {readonly [FixtureState, readonly FixtureEffect[]]} FixtureResult */

/**
 * @param {FixtureParams} params - The items
 * @returns {FixtureResult} The first state
 */
function init(params) {
  const [ranks, asked] = visibleRanks.init({ count: params.items.length, end: IN_VIEW, start: 0 })
  /** @type {FixtureState} */
  const state = {
    anchor: null,
    items: params.items,
    navigation: navigation.init({ active: null })[0],
    now: 0,
    ranks,
    selection: rangeSelection.init({ intervals: [] })[0],
    told: { drawn: [], from: 0, to: 0, tracked: null },
    typeahead: typeahead.init({ pause: 500 })[0],
    windowing: windowing.init({ overscan: OVERSCAN })[0],
  }
  const [first, made] = asked.reduce(
    (/** @type {FixtureResult} */ done, effect) => ranksEffect(done[0], effect, done[1]),
    /** @type {FixtureResult} */ ([state, []]),
  )
  return follow(first, made)
}

/**
 * @param {FixtureState} state - The state
 * @param {VisibleRanksEffect} effect - An effect of visible ranks
 * @param {readonly FixtureEffect[]} out - Effects so far
 * @returns {FixtureResult} The state after: the layout answers at once
 */
function ranksEffect(state, effect, out) {
  if ('cancel' in effect) {
    return [state, out]
  }
  const value = rows.ranksIn(LAYOUT, effect.start, effect.end, effect.count)
  const [next, made] = toRanks(state, { answer: effect.id, more: false, value })
  return [next, [...out, ...made]]
}

/**
 * @param {FixtureState} state - The state
 * @param {VisibleRanksInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toRanks(state, input) {
  const [next, effects] = visibleRanks.step(state.ranks, input)
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) => ranksEffect(done[0], effect, done[1]),
    /** @type {FixtureResult} */ ([{ ...state, ranks: next }, []]),
  )
}

/**
 * Hands windowing an input, answering its questions from the items
 * @param {FixtureState} state - The state
 * @param {WindowingInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toWindowing(state, input) {
  const [next, effects] = windowing.step(state.windowing, input)
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) => {
      if ('cancel' in effect) {
        return done
      }
      const [answered, made] =
        effect.question === 'itemsAt'
          ? toWindowing(done[0], {
              answer: effect.id,
              more: false,
              value: { from: effect.from, items: arrayItemsAt(done[0].items, effect.from, effect.to) },
            })
          : toWindowing(done[0], {
              answer: effect.id,
              more: false,
              value: { rank: arrayLocate(done[0].items, effect.item) },
            })
      return [answered, [...done[1], ...made]]
    },
    /** @type {FixtureResult} */ ([{ ...state, windowing: next }, []]),
  )
}

/**
 * Tells windowing the active option and the ranks in view, and range selection the options drawn, when they change
 * @param {FixtureState} state - The state
 * @param {readonly FixtureEffect[]} out - Effects so far
 * @returns {FixtureResult} The state after
 */
function follow(state, out) {
  const { told } = state
  const tracked = navigation.active(state.navigation)
  if (tracked !== told.tracked) {
    const [next, made] = toWindowing(
      { ...state, told: { ...told, tracked } },
      { items: tracked === null ? [] : [tracked], type: 'track' },
    )
    return follow(next, [...out, ...made])
  }
  const { from, to } = visibleRanks.ranks(state.ranks)
  if (from !== told.from || to !== told.to) {
    const [next, made] = toWindowing({ ...state, told: { ...told, from, to } }, { from, to, type: 'inView' })
    return follow(next, [...out, ...made])
  }
  const drawn = windowing.drawn(state.windowing).map((one) => one.item)
  if (drawn.length !== told.drawn.length || drawn.some((item, at) => told.drawn[at] !== item)) {
    const [next, made] = toSelection({ ...state, told: { ...told, drawn } }, { items: drawn, type: 'drawn' })
    return follow(next, [...out, ...made])
  }
  return [state, out]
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
 * @param {FixtureInput} input - A command, the time, or the view scrolled
 * @returns {FixtureResult} The state after
 */
function step(state, input) {
  const [next, made] = stepped(state, input)
  return follow(next, made)
}

/**
 * @param {FixtureState} state - The state
 * @param {FixtureInput} input - A command, the time, or the view scrolled
 * @returns {FixtureResult} The state after, before the modules that follow others are told
 */
function stepped(state, input) {
  const active = navigation.active(state.navigation)
  if (input.type === 'time') {
    return toTypeahead({ ...state, now: input.now }, { now: input.now, type: 'time' })
  }
  if (input.type === 'scrolled') {
    return toRanks(state, { end: input.y + IN_VIEW, start: input.y, type: 'visible' })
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
  const options = windowing.drawn(state.windowing).map(({ item, rank }) => ({
    ...part('option', 'option', item),
    aria: {
      posinset: rank + 1,
      selected: rangeSelection.isSelected(state.selection, item),
      setsize: state.items.length,
    },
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
