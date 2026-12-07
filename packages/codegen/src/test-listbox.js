/**
 * A hand-composed widget for the generator's tests, not a library widget: a list whose active item navigation moves,
 * each `neighbor` question answered inside the widget's own step by the Neighbor implementation the widget is given.
 * `fixture` is it given a constant one, wrapping the array's (`wrapNeighbor(arrayNeighbor)`), which the generator
 * specializes the widget for. Its view is a listbox of options, the active one marked and in view.
 */

import { arrayNeighbor, navigation, part, wrapNeighbor } from '@pterror/interact-behavior'

/** @import { View } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */

/** @typedef {string | number} ItemId */

/**
 * A Neighbor over the list's items
 * @typedef {(items: readonly ItemId[], from: ItemId | null, by: i32) => ItemId | null} ListNeighbor
 */

/**
 * @typedef {Readonly<{ items: readonly ItemId[], nav: ReturnType<typeof navigation.init>[0] }>} ListState
 */

/**
 * A navigation move, or the items changing
 * @typedef {Parameters<typeof navigation.step>[1] | Readonly<{ type: 'items', items: readonly ItemId[] }>} ListInput
 */

/** @typedef {readonly [ListState, readonly never[]]} ListResult */

/**
 * @param {Readonly<{ items: readonly ItemId[], active: ItemId | null }>} params - The items, and the one active
 * @returns {ListResult} The first state
 */
function init(params) {
  const [nav] = navigation.init({ active: params.active })
  return [{ items: params.items, nav }, []]
}

/**
 * @param {ListState} state - The state
 * @returns {ItemId | null} The active item
 */
function active(state) {
  return navigation.active(state.nav)
}

/**
 * @param {ListState} state - The state
 * @returns {boolean} Whether a move waits for an answer: never, when every question is answered at once
 */
function moving(state) {
  return navigation.moving(state.nav)
}

/**
 * @param {ListState} state - The state
 * @param {Readonly<{ label: string }>} params - The list's label
 * @returns {View} The listbox: an option per item, the active one marked and in view, the listbox focused
 */
function view(state, params) {
  const current = navigation.active(state.nav)
  const activeRef = current === null ? null : { item: current, part: 'option' }
  return {
    focus: { item: null, part: 'listbox' },
    reveal: activeRef,
    root: {
      ...part('listbox', 'listbox', null),
      aria: { activedescendant: activeRef, label: params.label },
      content: state.items.map((item) => ({
        part: {
          ...part('option', 'option', item),
          aria: { selected: item === current },
          content: [{ text: String(item) }],
          role: 'option',
          states: { active: item === current },
        },
      })),
      role: 'listbox',
      states: { moving: navigation.moving(state.nav) },
      tabindex: 0,
    },
  }
}

/**
 * The list, wired to its Neighbor
 * @param {Readonly<{ neighbor: ListNeighbor }>} implementations - Where navigation's questions are answered
 * @returns {Readonly<{
 *   init: (params: Readonly<{ items: readonly ItemId[], active: ItemId | null }>) => ListResult,
 *   step: (state: ListState, input: ListInput) => ListResult,
 *   active: (state: ListState) => ItemId | null,
 *   moving: (state: ListState) => boolean,
 *   view: (state: ListState, params: Readonly<{ label: string }>) => View,
 * }>} The widget
 */
function listbox(implementations) {
  /**
   * Steps navigation, answering each question it asks at once; what it gives up needs nothing stopped here
   * @param {readonly ItemId[]} items - The items
   * @param {ListState['nav']} nav - Navigation's state
   * @param {Parameters<typeof navigation.step>[1]} input - Its input
   * @returns {ListState['nav']} Its state once every question is answered
   */
  function navigate(items, nav, input) {
    const [first, made] = navigation.step(nav, input)
    let now = first
    let questions = made
    while (questions.length > 0) {
      const [effect] = questions
      questions = questions.slice(1)
      if (effect !== undefined && 'question' in effect) {
        const value = implementations.neighbor(items, effect.from, effect.by)
        const [after, more] = navigation.step(now, { answer: effect.id, more: false, value })
        now = after
        questions = [...questions, ...more]
      }
    }
    return now
  }

  /**
   * @param {ListState} state - The state
   * @param {ListInput} input - A move, or the items
   * @returns {ListResult} The state after
   */
  function step(state, input) {
    if ('type' in input && input.type === 'items') {
      return [{ ...state, items: input.items }, []]
    }
    if ('type' in input) {
      return [{ ...state, nav: navigate(state.items, state.nav, input) }, []]
    }
    return [state, []]
  }

  return { active, init, moving, step, view }
}

const fixture = listbox({ neighbor: wrapNeighbor(arrayNeighbor) })

export { fixture }
