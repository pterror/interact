/**
 * C5's fixture (docs/architecture.md): a listbox composed by hand from behavior's modules, which starts without
 * typeahead, range selection, windowing or reorder by drag. Each is added by a commit that adds files and changes only
 * this file, the widget's wiring. Every question is answered in place, from the items.
 */

import { applyOrder } from '../../../packages/behavior/src/apply-order.js'
import { arrayCompare } from '../../../packages/behavior/src/array-compare.js'
import { arrayItemsAt } from '../../../packages/behavior/src/array-items-at.js'
import { arrayLocate } from '../../../packages/behavior/src/array-locate.js'
import { arrayNeighbor } from '../../../packages/behavior/src/array-neighbor.js'
import { drag } from '../../../packages/behavior/src/drag.js'
import { halfGap } from '../../../packages/behavior/src/half-gap.js'
import { idPrefixFind } from '../../../packages/behavior/src/id-prefix-find.js'
import { navigation } from '../../../packages/behavior/src/navigation.js'
import { optimistic } from '../../../packages/behavior/src/optimistic.js'
import { rangeSelection } from '../../../packages/behavior/src/range-selection.js'
import { rows } from '../../../packages/behavior/src/rows.js'
import { typeahead } from '../../../packages/behavior/src/typeahead.js'
import { part } from '../../../packages/behavior/src/view.js'
import { visibleRanks } from '../../../packages/behavior/src/visible-ranks.js'
import { windowing } from '../../../packages/behavior/src/windowing.js'

/** @import { OrderOp } from '../../../packages/behavior/src/apply-order.js' */
/**
 * @import { DragEffect, DragInput, DragResult, DragState, PointerInput }
 *   from '../../../packages/behavior/src/drag.js'
 */
/** @import { ListLanding } from '../../../packages/behavior/src/half-gap.js' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '../../../packages/behavior/src/navigation.js' */
/** @import { ChangeEffect, OptimisticState } from '../../../packages/behavior/src/optimistic.js' */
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

/** How far a press moves before it drags, and how wide an option is */
const THRESHOLD = 0.2
const WIDTH = 10

/**
 * @typedef {'next' | 'previous' | 'toggle' | 'type' | 'extendNext'} FixtureCommand
 */

/**
 * @typedef {Readonly<{ type: 'command', command: FixtureCommand, item: string | null, text: string, now: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'scrolled', y: number }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', id: number }>
 *   | PointerInput} FixtureInput
 */

/** @typedef {Readonly<{ items: readonly string[] }>} FixtureParams */

/**
 * @typedef {Readonly<{
 *   items: readonly ItemId[],
 *   navigation: NavigationState,
 *   selection: RangeSelectionState,
 *   anchor: ItemId | null,
 *   typeahead: TypeaheadState,
 *   now: number,
 *   app: readonly ItemId[],
 *   start: number,
 *   drag: DragState<ListLanding>,
 *   order: OptimisticState<OrderOp>,
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   told: Readonly<{ tracked: ItemId | null, from: number, to: number, drawn: readonly ItemId[] }>,
 * }>} FixtureState
 */

/**
 * @typedef {NavigationEffect
 *   | RangeSelectionEffect
 *   | TypeaheadEffect
 *   | VisibleRanksEffect
 *   | WindowingEffect
 *   | DragEffect<ListLanding>
 *   | ChangeEffect<OrderOp>} FixtureEffect
 */

/** @typedef {readonly [FixtureState, readonly FixtureEffect[]]} FixtureResult */

/**
 * @param {FixtureParams} params - The items
 * @returns {FixtureResult} The first state
 */
function init(params) {
  const [ranks, asked] = visibleRanks.init({ count: params.items.length, end: IN_VIEW, start: 0 })
  /** @type {DragResult<ListLanding>} */
  const [pressing] = drag.init({ threshold: THRESHOLD })
  /** @type {FixtureState} */
  const state = {
    anchor: null,
    app: params.items,
    drag: pressing,
    items: params.items,
    navigation: navigation.init({ active: null })[0],
    now: 0,
    order: optimistic.init({ last: 0 })[0],
    ranks,
    selection: rangeSelection.init({ intervals: [] })[0],
    start: 0,
    told: { drawn: [], from: 0, to: 0, tracked: null },
    typeahead: typeahead.init({ pause: 500 })[0],
    windowing: windowing.init({ overscan: OVERSCAN })[0],
  }
  /** @type {FixtureResult} */
  const initial = [state, []]
  const [first, made] = asked.reduce(
    (/** @type {FixtureResult} */ done, effect) => ranksEffect(done[0], effect, done[1]),
    initial,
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
  /** @type {FixtureResult} */
  const initial = [{ ...state, ranks: next }, []]
  return effects.reduce((/** @type {FixtureResult} */ done, effect) => ranksEffect(done[0], effect, done[1]), initial)
}

/**
 * Hands windowing an input, answering its questions from the items
 * @param {FixtureState} state - The state
 * @param {WindowingInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toWindowing(state, input) {
  const [next, effects] = windowing.step(state.windowing, input)
  /** @type {FixtureResult} */
  const initial = [{ ...state, windowing: next }, []]
  return effects.reduce((/** @type {FixtureResult} */ done, effect) => {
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
  }, initial)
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
  /** @type {FixtureResult} */
  const initial = [{ ...state, selection: next }, []]
  return effects.reduce((/** @type {FixtureResult} */ done, effect) => {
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
  }, initial)
}

/**
 * Hands navigation an input, answering its questions from the items
 * @param {FixtureState} state - The state
 * @param {NavigationInput} input - The input
 * @returns {FixtureResult} The state after
 */
function toNavigation(state, input) {
  const [next, effects] = navigation.step(state.navigation, input)
  /** @type {FixtureResult} */
  const initial = [{ ...state, navigation: next }, []]
  return effects.reduce(
    (/** @type {FixtureResult} */ done, effect) =>
      'question' in effect
        ? toNavigation(done[0], {
            answer: effect.id,
            more: false,
            value: arrayNeighbor(done[0].items, effect.from, effect.by),
          })
        : done,
    initial,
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
  /** @type {FixtureResult} */
  const initial = [{ ...state, typeahead: next }, []]
  return effects.reduce((/** @type {FixtureResult} */ done, effect) => {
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
  }, initial)
}

/**
 * The order shows the changes not yet settled: windowing asks again, and range selection forgets its comparisons
 * @param {FixtureState} state - The state, with its changes
 * @returns {FixtureResult} The state after
 */
function reordered(state) {
  const items = optimistic.unsettled(state.order).reduce((value, change) => applyOrder(value, change.op), state.app)
  const [windowed, made] = toWindowing({ ...state, items }, { type: 'changed' })
  const [compared, more] = toSelection(windowed, { type: 'reordered' })
  return [compared, [...made, ...more]]
}

/**
 * Hands the drag an input: its Gap is answered by halves of the options drawn, and its Drop by reordering the option
 * @param {FixtureState} state - The state
 * @param {DragInput<ListLanding>} input - The input
 * @returns {FixtureResult} The state after
 */
function toDrag(state, input) {
  const [next, effects] = drag.step(state.drag, input)
  /** @type {FixtureResult} */
  const initial = [{ ...state, drag: next }, []]
  return effects.reduce((/** @type {FixtureResult} */ done, effect) => {
    if ('cancel' in effect) {
      return done
    }
    if (!('question' in effect)) {
      return [done[0], [...done[1], effect]]
    }
    if (effect.question === 'gap') {
      const rects = windowing.drawn(done[0].windowing).map(({ item, rank }) => ({
        height: LAYOUT.height,
        item,
        width: WIDTH,
        x: 0,
        y: rows.place(LAYOUT, rank).y - done[0].start,
      }))
      const value = halfGap(rects, 'y', effect.point)
      const [aimed, made] = toDrag(done[0], { answer: effect.id, more: false, value })
      return [aimed, [...done[1], ...made]]
    }
    /** @type {OrderOp} */
    const op = { after: effect.landing.after, item: effect.item, target: effect.landing.target, type: 'reorder' }
    const [order, changes] = optimistic.step(done[0].order, { op, type: 'change' })
    const [moved, made] = reordered({ ...done[0], order })
    const [dropped, more] = toDrag(moved, { answer: effect.id, more: false, value: true })
    return [dropped, [...done[1], ...changes, ...made, ...more]]
  }, initial)
}

/**
 * @param {FixtureState} state - The state
 * @param {FixtureInput} input - A command, the time, the view scrolled, pointer input, or a change settled
 * @returns {FixtureResult} The state after
 */
function step(state, input) {
  const [next, made] = stepped(state, input)
  return follow(next, made)
}

/**
 * @param {FixtureState} state - The state
 * @param {FixtureInput} input - A command, the time, the view scrolled, pointer input, or a change settled
 * @returns {FixtureResult} The state after, before the modules that follow others are told
 */
function stepped(state, input) {
  const active = navigation.active(state.navigation)
  if (input.type === 'time') {
    return toTypeahead({ ...state, now: input.now }, { now: input.now, type: 'time' })
  }
  if (input.type === 'scrolled') {
    return toRanks({ ...state, start: input.y }, { end: input.y + IN_VIEW, start: input.y, type: 'visible' })
  }
  if (input.type === 'pointer') {
    return toDrag(state, input)
  }
  if ('id' in input) {
    const [order] = optimistic.step(state.order, { id: input.id, type: input.type })
    return reordered({ ...state, order })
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
      const [extended, more] = toSelection({ ...moved, anchor }, { anchor, except: [], item, type: 'extend' })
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
  const dragged = drag.dragged(state.drag)
  const from = drag.pressedAt(state.drag)
  const to = drag.pointerAt(state.drag)
  const shift = from === null || to === null ? null : { x: to.x - from.x, y: to.y - from.y }
  /** @type {readonly Part[]} */
  const options = windowing.drawn(state.windowing).map(({ item, rank }) => ({
    ...part('option', 'option', item),
    aria: {
      posinset: rank + 1,
      selected: rangeSelection.isSelected(state.selection, item),
      setsize: state.items.length,
    },
    content: [{ collection: 'options', item }],
    geometry: { rect: null, span: null, translate: item === dragged ? shift : null },
    role: 'option',
    states: {
      active: item === active,
      dragging: item === dragged,
      selected: rangeSelection.isSelected(state.selection, item),
    },
  }))
  return {
    focus: null,
    reveal: active === null ? null : { item: active, part: 'option' },
    root: {
      ...part('listbox', 'listbox', null),
      aria: { activedescendant: active === null ? null : { item: active, part: 'option' }, multiselectable: true },
      content: options.map((option) => ({ part: option })),
      role: 'listbox',
      states: { dragging: dragged !== null, typing: typeahead.typing(state.typeahead, state.now) },
      tabindex: 0,
    },
  }
}

const fixtureListbox = { init, step, view }

export { fixtureListbox }
