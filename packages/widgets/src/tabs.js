/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/): a tablist whose tabs are the app's
 * items, and one tabpanel holding the app's content for the tab selected (the default slot), labelled by that tab.
 * Navigation moves focus among the tabs (a roving tabindex: the tab active is the one in the page's tab order). With
 * automatic activation each move that lands selects the tab it lands on; with manual activation a tab is selected by
 * `activate` or a press. A selection is held optimistically until the app settles the change, as in the listbox
 * (listbox.js), whose module wiring this shares. Where the app lets tabs be removed, `remove` moves to the tab
 * after the one removed (before it, for the last) and asks the app to remove it, and each tab holds a close control a
 * press removes it by. Where the app lets tabs be reordered, moves and a tab dragged onto another change their order,
 * held optimistically until the app settles it, as the full listbox's is (listbox-order.js); the tabs never remove a
 * tab themselves. Whether the tabs wrap at the ends is the Neighbor's: the ready one does (tabs-neighbor.js).
 *
 * Which input makes which command is the bindings' (tabs-bindings.js); nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rovingFocus, rovingStop, rovingTabindex } from '@pterror/interact-behavior/roving-tabindex'
import { selection } from '@pterror/interact-behavior/selection'
import { part } from '@pterror/interact-behavior/view'

import { drain } from './listbox-commands.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { orderSettled, reordered, showOrder } from './listbox-order.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { taken } from './routes.js'

/** @import { OrderOp } from '@pterror/interact-behavior/apply-order' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { OrderImplementations, OrderOut } from './listbox-order.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { PointerInput } from './run-with-bindings.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations tabs over a collection `C` are wired with: the listbox's (listbox.js), and the `apply` of the
 * order
 * @template C
 * @typedef {ListboxImplementations<C> & OrderImplementations<C>} TabsImplementations
 */

/**
 * What tabs start from: the app's collection of tabs and how many there are, the tab selected (`null`: the first),
 * whether the tablist runs down the page (or across), its writing direction (`rtl`: right to left, which turns a
 * tablist across the page round), whether a tab is selected only when activated (or as focus lands on it), whether the
 * app lets tabs be removed, whether it lets them be reordered, and the tablist's accessible name, if it has no visible
 * one
 * @template C
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   value: ItemId | null,
 *   vertical: boolean,
 *   direction: 'ltr' | 'rtl',
 *   manual: boolean,
 *   removable: boolean,
 *   reorderable: boolean,
 *   label: string | null,
 * }>} TabsParams
 */

/**
 * The tabs' moves, which bindings give them: `next`, `previous`, `first` and `last` move to a tab, selecting it
 * with automatic activation; `activate` selects the tab active; `pick` moves to the command's tab and selects it;
 * `remove` asks the app to remove the command's tab (with none, the one in the tab order), moving off it first; where
 * tabs can be reordered, `moveNext` and `movePrevious` move the tab in the tab order past the one after it or before
 * it, and `moveFirst` and `moveLast` to an end
 * @typedef {'next'
 *   | 'previous'
 *   | 'first'
 *   | 'last'
 *   | 'activate'
 *   | 'pick'
 *   | 'remove'
 *   | 'moveNext'
 *   | 'movePrevious'
 *   | 'moveFirst'
 *   | 'moveLast'} TabsCommand
 */

/**
 * The tabs' input: a command; pointer input, which drags a tab onto another; focus moved by the platform; the app's
 * values when they change (the collection, the tab selected, as a selection); a change settled, by its id; `stop`,
 * which gives up every question out and the drag under way; replies; and the runner's other input, which tabs take no
 * notice of
 * @template C
 * @typedef {CommandInput<TabsCommand>
 *   | PointerInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection' | 'order', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'params', params: TabsParams<C> }>
 *   | Reply<ItemId | null>
 *   | Readonly<{ type: 'time' | 'scrolled' | 'measured' | 'edited' | 'composing' | 'textSelected' }>}
 *   TabsInput
 */

/**
 * What leaves the tabs: the questions they let out and their cancels, the changes to the tab selected (as a selection
 * of one) and to their order (announced), and, for the app, a tab to remove; and the activation of a drag's release,
 * suppressed (a renderer's operation)
 * @typedef {NavigationEffect
 *   | SelectionChangeEffect
 *   | OrderOut
 *   | Readonly<{ type: 'remove', item: ItemId }>
 *   | Readonly<{ type: 'suppressActivation', pointer: number }>} TabsEffect
 */

/**
 * A tab being dragged: by which pointer, and the tab it is over (`null`: its own, or none)
 * @typedef {Readonly<{ pointer: number, item: ItemId, over: ItemId | null }>} TabDrag
 */

/**
 * The listbox's state by field (listbox.js), whether a tab is selected only when activated, whether tabs can be
 * reordered and the drag under way; focus is on the tab active while it is on a tab
 * @template C
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   order: OptimisticState<OrderOp>,
 *   collection: C,
 *   shown: C,
 *   count: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<TabsCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   manual: boolean,
 *   reorderable: boolean,
 *   drag: TabDrag | null,
 * }>} TabsState
 */

/**
 * The tabs' wiring: where their parts hand on
 * @template C
 * @typedef {Readonly<{
 *   navigate(
 *     w: TabsWiring<C>,
 *     impl: TabsImplementations<C>,
 *     state: TabsState<C>,
 *     input: NavigationInput,
 *     out: readonly TabsEffect[],
 *   ): Result<TabsState<C>, TabsEffect>,
 *   ready(state: TabsState<C>, input: CommandInput<TabsCommand>): boolean,
 *   commanded(
 *     w: TabsWiring<C>,
 *     impl: TabsImplementations<C>,
 *     state: TabsState<C>,
 *     input: CommandInput<TabsCommand>,
 *   ): Result<TabsState<C>, TabsEffect>,
 *   orderChanged(
 *     w: TabsWiring<C>,
 *     impl: TabsImplementations<C>,
 *     state: TabsState<C>,
 *     out: readonly TabsEffect[],
 *   ): Result<TabsState<C>, TabsEffect>,
 * }>} TabsWiring
 */

/** The id of the root part, which holds the tablist and the panel */
const ROOT = 'tabs'
/** The id of the tablist */
const TABLIST = 'tablist'
/** The id of the tabs, one drawn per item */
const TAB = 'tab'
/** The id of the panel */
const PANEL = 'panel'
/** The collection the host draws tabs' content from */
const TABS = 'tabs'
/** The id of a tab's close control, one drawn per removable tab */
const CLOSE = 'close'

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - A tab
 * @returns {i53} Its rank among the tabs as they show, or -1 if it isn't one
 */
function rankOf(impl, state, item) {
  return impl.itemsAt(state.shown, 0, state.count).indexOf(item)
}

/**
 * Moves a tab to beside another, as the app is asked to
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - The tab moved
 * @param {ItemId | null} target - The tab it goes beside (`null`: none, and it stays)
 * @param {boolean} after - Whether it goes after it
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function moveTab(w, impl, state, item, target, after) {
  if (target === null || target === item) {
    return [state, []]
  }
  return reordered(w, impl, state, { after, item, target, type: 'reorder' }, [])
}

/**
 * Moves the tab in the tab order (currentTab) by a place, or to an edge
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {boolean} edge - Whether it goes to an edge
 * @param {boolean} forward - Whether it goes towards the end
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function moveActive(w, impl, state, edge, forward) {
  const item = currentTab(impl, state)
  if (!state.reorderable || item === null) {
    return [state, []]
  }
  const rank = rankOf(impl, state, item)
  if (rank === -1) {
    return [state, []]
  }
  const to = edge ? (forward ? state.count - 1 : 0) : forward ? rank + 1 : rank - 1
  const [target = null] = to < 0 || to >= state.count ? [] : impl.itemsAt(state.shown, to, (to + 1) | 0)
  return moveTab(w, impl, state, item, target, forward)
}

/**
 * Pointer input: a press on a tab, where tabs can be reordered, starts a drag; moving over another tab aims at it,
 * and the release puts the tab dragged in its place (after it, if it was after the one dragged), the release then
 * activating nothing
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {PointerInput} input - The input
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function pointed(w, impl, state, input) {
  const drag = state.drag
  if (input.phase === 'down') {
    const item = input.item
    return state.reorderable && input.button === 0 && input.part === TAB && item !== null && drag === null
      ? [{ ...state, drag: { item, over: null, pointer: input.pointer } }, []]
      : [state, []]
  }
  if (drag === null || drag.pointer !== input.pointer) {
    return [state, []]
  }
  if (input.phase === 'move') {
    const over = input.part === TAB && input.item !== drag.item ? input.item : null
    return [{ ...state, drag: { ...drag, over } }, []]
  }
  const dropped = { ...state, drag: null }
  if (input.phase !== 'up' || drag.over === null) {
    return [dropped, []]
  }
  const after = rankOf(impl, state, drag.over) > rankOf(impl, state, drag.item)
  const [moved, made] = moveTab(w, impl, dropped, drag.item, drag.over, after)
  return [moved, [{ pointer: input.pointer, type: 'suppressActivation' }, ...made]]
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {CommandInput<TabsCommand>} _input - A command
 * @returns {boolean} Whether it can take effect now: every command moves the active tab, which queues in navigation
 */
function ready(state, _input) {
  return navigationReady(state, true)
}

/**
 * Selects a tab, unless it is selected already or disabled
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId | null} item - The tab (`null`: none)
 * @param {readonly TabsEffect[]} out - Effects so far
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function activated(impl, state, item, out) {
  if (item === null || selection.isSelected(state.selection, item) || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  return toSelection(state, { items: [item], type: 'replace' }, out)
}

/**
 * Navigation handed an input: where a move lands, with automatic activation, its tab is selected
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {NavigationInput} input - The input
 * @param {readonly TabsEffect[]} out - Effects so far
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function navigate(w, impl, state, input, out) {
  const [moved, made] = toNavigation(w, impl, state, input, out)
  if (state.manual || navigation.moving(moved.navigation)) {
    return [moved, made]
  }
  return activated(impl, moved, navigation.active(moved.navigation), made)
}

/**
 * Asks the app to remove a tab: focus on it moves to the one after it (before it, for the last), and a tab removed by
 * its close control while another is active leaves focus where it is, the selection moving off it if it was selected
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - The tab
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function removed(w, impl, state, item) {
  /** @type {readonly TabsEffect[]} */
  const asked = [{ item, type: 'remove' }]
  if (state.count <= 1) {
    return [state, asked]
  }
  const [last = null] = impl.itemsAt(state.shown, state.count - 1, state.count)
  const by = item === last ? -1 : 1
  if (item !== currentTab(impl, state)) {
    const rank = rankOf(impl, state, item)
    const [beside = null] = rank === -1 ? [] : impl.itemsAt(state.shown, (rank + by) | 0, (rank + by + 1) | 0)
    const [kept, chosen] = item === selectedTab(impl, state) ? activated(impl, state, beside, []) : [state, []]
    return [kept, [...chosen, ...asked]]
  }
  const [moved, made] = w.navigate(w, impl, state, { item, type: 'toItem' }, [])
  const [next, more] = w.navigate(w, impl, moved, { by, type: 'by' }, made)
  return [next, [...more, ...asked]]
}

/**
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {CommandInput<TabsCommand>} input - The command
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function commanded(w, impl, state, input) {
  switch (input.command) {
    case 'next':
    case 'previous': {
      return w.navigate(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      return w.navigate(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'activate': {
      return activated(impl, state, navigation.active(state.navigation), [])
    }
    case 'pick': {
      if (input.item === null || impl.disabled(state.shown, input.item)) {
        return [state, []]
      }
      const [moved, made] = w.navigate(w, impl, state, { item: input.item, type: 'toItem' }, [])
      return activated(impl, moved, input.item, made)
    }
    case 'remove': {
      const item = input.item ?? currentTab(impl, state)
      return item === null ? [state, []] : removed(w, impl, state, item)
    }
    case 'moveNext':
    case 'movePrevious': {
      return moveActive(w, impl, state, false, input.command === 'moveNext')
    }
    case 'moveFirst':
    case 'moveLast': {
      return moveActive(w, impl, state, true, input.command === 'moveLast')
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {TabsInput<C>} input - An input
 * @returns {Result<TabsState<C>, TabsEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    const reply = taken(state, input)
    if (reply === null) {
      return [state, []]
    }
    return navigationReply(reply.found, reply.reply) ? w.navigate(w, impl, reply.state, reply.reply, []) : [state, []]
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(w, impl, state, input)
    }
    case 'focused': {
      return [{ ...state, focus: input.part }, []]
    }
    case 'collection': {
      return [showOrder(impl, { ...state, collection: input.collection, count: input.count }), []]
    }
    case 'selected': {
      return selectionShown(impl, { ...state, selected: input.items }, [])
    }
    case 'confirmed':
    case 'rejected': {
      return input.value === 'order'
        ? orderSettled(w, impl, state, { id: input.id, type: input.type })
        : selectionSettled(impl, state, { id: input.id, type: input.type }, [])
    }
    case 'edited':
    case 'composing':
    case 'textSelected':
    case 'stop': {
      return toNavigation(w, impl, { ...state, drag: null, waiting: [] }, { type: 'stop' }, [])
    }
    case 'params': {
      const reorderable = input.params.reorderable
      return [{ ...state, drag: reorderable ? state.drag : null, manual: input.params.manual, reorderable }, []]
    }
    case 'pointer': {
      return pointed(w, impl, state, input)
    }
    case 'time':
    case 'scrolled':
    case 'measured': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * The order changed: the tabs show it
 * @template C
 * @param {TabsWiring<C>} _w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {readonly TabsEffect[]} out - Effects so far
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function orderChanged(_w, impl, state, out) {
  return [showOrder(impl, state), out]
}

/** The tabs' wiring */
const WIRING = { commanded, navigate, orderChanged, ready }

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {TabsInput<C>} input - An input
 * @returns {Result<TabsState<C>, TabsEffect>} The state after, and what leaves the tabs
 */
function step(impl, state, input) {
  /** @type {TabsWiring<C>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  return drain(w, impl, next, out)
}

/**
 * @template C
 * @param {TabsParams<C>} params - What they start from
 * @returns {Result<TabsState<C>, TabsEffect>} The first state
 */
function init(params) {
  /** @type {readonly ItemId[]} */
  const selected = params.value === null ? [] : [params.value]
  return [
    {
      chosen: optimistic.init({ last: 0 })[0],
      collection: params.collection,
      count: params.count,
      drag: null,
      focus: null,
      last: 0,
      manual: params.manual,
      navigation: navigation.init({ active: params.value })[0],
      order: optimistic.init({ last: 0 })[0],
      reorderable: params.reorderable,
      routes: [],
      selected,
      selection: selection.init({ multiple: false, selected })[0],
      shown: params.collection,
      waiting: [],
    },
    [],
  ]
}

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @returns {ItemId | null} The tab selected, as it shows: the first, while the app has chosen none
 */
function selectedTab(impl, state) {
  return selection.selected(state.selection)[0] ?? impl.itemsAt(state.shown, 0, 1)[0] ?? null
}

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @returns {ItemId | null} The tab in the tab order, which takes focus: the one active, or, while none is, the one
 *   selected
 */
function currentTab(impl, state) {
  return navigation.active(state.navigation) ?? selectedTab(impl, state)
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @returns {ItemId | null} The tab active, which takes focus
 */
function activeTab(state) {
  return navigation.active(state.navigation)
}

/**
 * The view: the tablist holding the tabs, the one active in the tab order (the one selected, while none is active),
 * focus on it while focus is in the tablist, each tab holding its close control where tabs can be removed (hidden from
 * assistive technology, which removes a tab by Delete); and the panel, labelled by the tab selected, holding the app's
 * content
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {TabsParams<C>} params - What they started from: their orientation, direction, whether tabs can be removed
 *   or reordered, and label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const items = impl.itemsAt(state.shown, 0, state.count)
  const chosen = selectedTab(impl, state)
  const active = navigation.active(state.navigation)
  const stop = rovingStop(items, active, chosen)
  const drag = state.drag
  const over = drag === null ? null : drag.over
  const dragged = over === null || drag === null ? null : drag.item
  /** @type {readonly Part[]} */
  const tabParts = items.map((item, /** @type {i53} */ rank) => {
    const selected = item === chosen
    const disabled = impl.disabled(state.shown, item)
    return {
      ...part(TAB, 'tab', item),
      aria: {
        controls: { item: null, part: PANEL },
        disabled: disabled ? true : null,
        posinset: rank + 1,
        selected,
        setsize: state.count,
      },
      content: params.removable
        ? [
            { collection: TABS, item },
            {
              part: { ...part(CLOSE, 'close', item), aria: { hidden: true }, content: [{ text: '×' }] },
            },
          ]
        : [{ collection: TABS, item }],
      role: 'tab',
      states: { active: item === active, disabled, dragged: item === dragged, over: item === over, selected },
      tabindex: rovingTabindex(stop, item),
    }
  })
  /** @type {Part} */
  const tablist = {
    ...part(TABLIST, 'tablist', null),
    aria: { label: params.label, orientation: params.vertical ? 'vertical' : 'horizontal' },
    content: tabParts.map((tab) => ({ part: tab })),
    role: 'tablist',
    states: {
      dragging: dragged !== null,
      removable: params.removable,
      reorderable: params.reorderable,
      rtl: params.direction === 'rtl' && !params.vertical,
      vertical: params.vertical,
    },
  }
  /** @type {Part} */
  const panel = {
    ...part(PANEL, 'panel', null),
    aria: { labelledby: chosen === null ? null : { item: chosen, part: TAB } },
    content: [{ slot: 'default' }],
    role: 'tabpanel',
    tabindex: 0,
  }
  const focus = rovingFocus(stop, TAB, state.focus)
  /** @type {Part} */
  const root = { ...part(ROOT, 'tabs', null), content: [{ part: tablist }, { part: panel }] }
  return { focus, reveal: null, root }
}

/**
 * Tabs wired with implementations
 * @template C
 * @typedef {Readonly<{
 *   init: (params: TabsParams<C>) => Result<TabsState<C>, TabsEffect>,
 *   step: (state: TabsState<C>, input: TabsInput<C>) => Result<TabsState<C>, TabsEffect>,
 *   view: (state: TabsState<C>, params: TabsParams<C>) => View,
 *   active: (state: TabsState<C>) => ItemId | null,
 *   value: (state: TabsState<C>) => ItemId | null,
 * }>} Tabs
 */

/**
 * The tabs, wired with their implementations
 * @template C
 * @param {TabsImplementations<C>} implementations - The listbox's: how Neighbor questions are answered in place
 *   (`null`: they leave the widget), the tabs of the collection, and the `apply` of the selection
 * @returns {Tabs<C>} The widget
 */
function tabs(implementations) {
  return {
    active: activeTab,
    init: (params) => init(params),
    step: (state, input) => step(implementations, state, input),
    value: (state) => selectedTab(implementations, state),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { tabs }
