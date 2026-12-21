/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/): a tablist whose tabs are the app's
 * items, and one tabpanel holding the app's content for the tab selected (the default slot), labelled by that tab.
 * Navigation moves focus among the tabs (a roving tabindex: the tab active is the one in the page's tab order). With
 * automatic activation each move that lands selects the tab it lands on; with manual activation a tab is selected by
 * `activate` or a press. A selection is held optimistically until the app settles the change, as in the listbox
 * (listbox.js), whose module wiring this shares. Where the app lets tabs be removed, `remove` moves to the tab
 * after the one removed (before it, for the last) and asks the app to remove it, and each tab holds a close control a
 * press removes it by. Where the app lets tabs be reordered, moves and a tab dragged change their order, held
 * optimistically until the app settles it, as the full listbox's is (listbox-order.js); the tabs never remove a tab
 * themselves. A tab dragged follows the pointer along the tablist, and lands where it has passed the middle of the
 * tabs it passes, which move aside, as far as it is long, to show where it lands; this takes each tab's size as the
 * renderer measures it, and where it measures none, a tab dragged lands on the tab it is over and nothing moves aside.
 * Tabs that are a container of a drag shared with other widgets (`container`, behavior's shared-drag.js) say what they
 * see of it and draw it from the session the host tells them: a tab dragged out of its tablist follows the pointer
 * anywhere, its tablist closing up behind it; the tablist it is over moves its tabs aside to show where it lands, by
 * which half of the tab under the pointer it is in; a drop there moves it from one tablist to the other, each side a
 * change to its own tabs, held until the app settles the move, the tab landing selected. `moveNextGroup` and
 * `movePreviousGroup` move the tab in the tab order to the end of the next container or the one before, focus going
 * with it.
 * Whether the tabs wrap at the ends is the Neighbor's: the ready one does (tabs-neighbor.js).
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
import { orderSettled, reordered, showOrder, transferred } from './listbox-order.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { taken } from './routes.js'

/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { TransferOp } from '@pterror/interact-behavior/apply-transfer' */
/** @import { Over, Session, SharedDragInput, SharedDragTold, Transfer } from '@pterror/interact-behavior/shared-drag' */
/** @import { ItemsOp, OrderImplementations, OrderOut } from './listbox-order.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { ListboxImplementations } from './listbox.js' */
/** @import { PointerInput } from './run-with-bindings.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations tabs over a collection `C` are wired with: the listbox's (listbox.js), the `apply` of the
 * order, and a tab's label, which a tab moved to another tablist takes with it
 * @template C
 * @typedef {ListboxImplementations<C>
 *   & OrderImplementations<C>
 *   & Readonly<{ label: (collection: C, item: ItemId) => string }>} TabsImplementations
 */

/**
 * What tabs start from: the app's collection of tabs and how many there are, the tab selected (`null`: the first),
 * whether the tablist runs down the page (or across), its writing direction (`rtl`: right to left, which turns a
 * tablist across the page round), whether a tab is selected only when activated (or as focus lands on it), whether the
 * app lets tabs be removed, whether it lets them be reordered, whether the host draws the close controls' content (its
 * drawing of each tab in the `closes` collection; else each holds an empty `close-icon` part, the app's to draw), the
 * tablist's accessible name, if it has no visible one, and the container it is of a shared drag (`null`: none), which
 * it is only where tabs can be reordered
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
 *   closeContent: boolean,
 *   label: string | null,
 *   container: ItemId | null,
 * }>} TabsParams
 */

/**
 * The tabs' moves, which bindings give them: `next`, `previous`, `first` and `last` move to a tab, selecting it
 * with automatic activation; `activate` selects the tab active; `pick` moves to the command's tab and selects it;
 * `remove` asks the app to remove the command's tab (with none, the one in the tab order), moving off it first; where
 * tabs can be reordered, `moveNext` and `movePrevious` move the tab in the tab order past the one after it or before
 * it, and `moveFirst` and `moveLast` to an end; `moveNextGroup` and `movePreviousGroup` move it to the end of the next
 * container of a shared drag or the one before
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
 *   | 'moveLast'
 *   | 'moveNextGroup'
 *   | 'movePreviousGroup'} TabsCommand
 */

/**
 * The tabs' input: a command; pointer input, which drags a tab; a tab measured; focus moved by the platform; the app's
 * values when they change (the collection, the tab selected, as a selection); a change settled, by its id; `stop`,
 * which gives up every question out and the drag under way; replies; what a shared drag's host tells a container (the
 * session, the pointer while a drag from another container is under way, and a tab moved out or in); and the runner's
 * other input, which tabs take no notice of
 * @template C
 * @typedef {CommandInput<TabsCommand>
 *   | PointerInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53 }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection' | 'order', id: i53 }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'params', params: TabsParams<C> }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Reply<ItemId | null>
 *   | SharedDragTold
 *   | Readonly<{ type: 'time' | 'scrolled' | 'edited' | 'composing' | 'textSelected' }>}
 *   TabsInput
 */

/**
 * What leaves the tabs: the questions they let out and their cancels, the changes to the tab selected (as a selection
 * of one) and to their order (announced), and, for the app, a tab to remove; what they say to a shared drag; and the
 * renderer's operations: the pointer pressed on a tab captured, and the activation of a drag's release suppressed
 * @typedef {NavigationEffect
 *   | SelectionChangeEffect
 *   | OrderOut
 *   | Readonly<{ type: 'remove', item: ItemId }>
 *   | Readonly<{ type: 'shareDrag', input: SharedDragInput }>
 *   | Readonly<{ type: 'setPointerCapture' | 'suppressActivation', pointer: number }>} TabsEffect
 */

/**
 * A tab being dragged: by which pointer, the tab it is over (`null`: its own, or none), where the press went down,
 * how far the pointer has gone along the tablist since (towards its end) and across the page and down it, whether it
 * has gone far enough to be a drag, and whether it is over its own tablist
 * @typedef {Readonly<{
 *   pointer: number,
 *   item: ItemId,
 *   over: ItemId | null,
 *   x: number,
 *   y: number,
 *   travel: number,
 *   dx: number,
 *   dy: number,
 *   moved: boolean,
 *   inside: boolean,
 * }>} TabDrag
 */

/**
 * A tab's size as the renderer measured it
 * @typedef {Readonly<{ item: ItemId, width: number, height: number }>} TabSize
 */

/**
 * Where a tab dragged lands: the tab it takes the place of (`null`: its own place) and whether it goes after it, its
 * rank and the rank it lands at, and how long it is along the tablist (`null`: not measured)
 * @typedef {Readonly<{ target: ItemId | null, after: boolean, from: i53, to: i53, size: number | null }>} Landing
 */

/**
 * The listbox's state by field (listbox.js), whether a tab is selected only when activated, whether tabs can be
 * reordered and the drag under way, the tablist's direction, the tabs measured, and the tab selected while the app
 * has chosen none (the first tab when it was chosen, kept as tabs are reordered), the container they are of a shared
 * drag (`null`: none) and its session as last told; focus is on the tab active while it is on a tab. `count` is how
 * many tabs show, `appCount` how many the app's collection has: they differ while a tab moved in or out of the tabs
 * is unsettled
 * @template C
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   order: OptimisticState<ItemsOp>,
 *   collection: C,
 *   shown: C,
 *   count: i53,
 *   appCount: i53,
 *   selected: readonly ItemId[],
 *   waiting: readonly CommandInput<TabsCommand>[],
 *   focus: Ref | null,
 *   routes: readonly Route[],
 *   last: i53,
 *   manual: boolean,
 *   reorderable: boolean,
 *   drag: TabDrag | null,
 *   vertical: boolean,
 *   rtl: boolean,
 *   sizes: readonly TabSize[],
 *   fallback: ItemId | null,
 *   container: ItemId | null,
 *   session: Session | null,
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
/** The id of the icon a close control holds where the host draws none, one per removable tab */
const CLOSE_ICON = 'close-icon'
/** The collection the host draws close controls' content from */
const CLOSES = 'closes'
/** How far a pointer pressed on a tab goes along the tablist before it drags it, in the renderer's units */
const THRESHOLD = 4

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
  const item = currentTab(state)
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
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {ItemId | null} item - A tab
 * @returns {number | null} Its length along the tablist, if it was measured
 */
function sizeOf(state, item) {
  const found = state.sizes.find((one) => one.item === item) ?? null
  if (found === null) {
    return null
  }
  return state.vertical ? found.height : found.width
}

/**
 * Where a drag lands. A tab measured passes each tab beyond it whose middle the pointer has gone past; one not
 * measured takes the place of the tab it is over
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {TabDrag} drag - The drag
 * @returns {Landing} Where it lands
 */
function landingOf(impl, state, drag) {
  const items = impl.itemsAt(state.shown, 0, state.count)
  const from = items.indexOf(drag.item)
  const size = sizeOf(state, drag.item)
  if (size === null || from === -1) {
    const to = drag.over === null ? from : items.indexOf(drag.over)
    return { after: to > from, from, size, target: to === -1 || to === from ? null : drag.over, to }
  }
  const way = drag.travel < 0 ? -1 : 1
  const to = drag.moved ? passedTo(state, items, Math.abs(drag.travel), (from + way) | 0, way, 0, from) : from
  return { after: to > from, from, size, target: to === from ? null : (items[to] ?? null), to }
}

/**
 * How far a tab dragged gets, from the tab at `at` on, each way along the tabs
 * @template C
 * @param {TabsState<C>} state - The state: the tabs measured
 * @param {readonly ItemId[]} items - The tabs, in order
 * @param {number} travel - How far the pointer has gone, either way
 * @param {i53} at - The next tab it may pass
 * @param {i32} way - Which way it goes: 1 towards the end, -1 towards the start
 * @param {number} passed - How long the tabs it has passed are together
 * @param {i53} to - The rank of the last tab it has passed (its own, at first)
 * @returns {i53} The rank of the last tab whose middle it passes
 */
function passedTo(state, items, travel, at, way, passed, to) {
  const item = items[at] ?? null
  const beside = sizeOf(state, item)
  if (item === null || beside === null || travel <= passed + beside / 2) {
    return to
  }
  return passedTo(state, items, travel, (at + way) | 0, way, passed + beside, at)
}

/**
 * @param {string | null} id - A part's id
 * @returns {boolean} Whether it is the tablist or in it
 */
function inTablist(id) {
  return id === TAB || id === CLOSE || id === CLOSE_ICON || id === TABLIST
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {TabDrag} drag - The drag under way
 * @returns {boolean} Whether a tab dragged in a shared drag is out of its tablist, so it follows the pointer anywhere
 */
function isAway(state, drag) {
  return state.container !== null && drag.moved && !drag.inside
}

/**
 * What the tabs say to a shared drag, where they are a container of one
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {'out' | 'drop' | 'end'} type - That the pointer left them, or that the drag that began in them was let go or
 *   called off
 * @returns {readonly TabsEffect[]} It, said
 */
function sayEnd(state, type) {
  const { container } = state
  return container === null ? [] : [{ input: { container, type }, type: 'shareDrag' }]
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {ItemId | null} target - The tab a tab dragged would land next to (`null`: none)
 * @param {boolean} after - Whether after it
 * @returns {readonly TabsEffect[]} Where in the tabs it would land, said to the shared drag
 */
function sayOver(state, target, after) {
  const { container } = state
  return container === null ? [] : [{ input: { after, container, target, type: 'over' }, type: 'shareDrag' }]
}

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - A tab whose drag has begun
 * @returns {readonly TabsEffect[]} That it has, said to the shared drag with what another tablist draws it by
 */
function sayStart(impl, state, item) {
  const { container } = state
  if (container === null) {
    return []
  }
  const found = state.sizes.find((one) => one.item === item) ?? null
  const size = found === null ? null : { height: found.height, width: found.width }
  const label = impl.label(state.shown, item)
  const disabled = impl.disabled(state.shown, item)
  return [{ input: { container, disabled, item, label, size, type: 'start' }, type: 'shareDrag' }]
}

/**
 * Says what a drag under way sees now: that it began, the first time, then where in its own tablist it would land,
 * while it is in it (that it left is said as the shared drag tells it so, pointerOver)
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state, with the drag under way
 * @param {TabDrag} drag - The drag
 * @param {boolean} first - Whether it has only now gone far enough to be a drag
 * @returns {readonly TabsEffect[]} What is said
 */
function sayMoved(impl, state, drag, first) {
  const begun = first ? sayStart(impl, state, drag.item) : []
  if (!drag.inside) {
    return begun
  }
  const landing = landingOf(impl, state, drag)
  return [...begun, ...sayOver(state, landing.target, landing.after)]
}

/**
 * Pointer input: a press on a tab, where tabs can be reordered, starts a drag, the pointer captured; moving far enough
 * along the tablist drags it (or, in a shared drag, out of it any way), and the release puts it where it lands
 * (landingOf), the release then activating nothing. In a shared drag, what the drag sees is said as it moves, and a
 * release out of the tablist is the shared drag's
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
    if (!state.reorderable || input.button !== 0 || input.part !== TAB || item === null || drag !== null) {
      return [state, []]
    }
    /** @type {TabDrag} */
    const pressed = {
      dx: 0,
      dy: 0,
      inside: true,
      item,
      moved: false,
      over: null,
      pointer: input.pointer,
      travel: 0,
      x: input.x,
      y: input.y,
    }
    return [{ ...state, drag: pressed }, [{ pointer: input.pointer, type: 'setPointerCapture' }]]
  }
  if (drag === null || drag.pointer !== input.pointer) {
    return [state, []]
  }
  if (input.phase === 'move') {
    const over = input.part === TAB && input.item !== drag.item ? input.item : null
    const dx = input.x - drag.x
    const dy = input.y - drag.y
    const along = state.vertical ? dy : dx
    const across = state.vertical ? dx : dy
    const travel = state.rtl && !state.vertical ? -along : along
    const moved =
      drag.moved ||
      Math.abs(travel) >= THRESHOLD ||
      over !== null ||
      (state.container !== null && Math.abs(across) >= THRESHOLD)
    /** @type {TabDrag} */
    const next = { ...drag, dx, dy, moved, over, travel }
    const moving = { ...state, drag: next }
    return [moving, moved ? sayMoved(impl, moving, next, !drag.moved) : []]
  }
  const dropped = { ...state, drag: null }
  if (input.phase !== 'up') {
    return [dropped, drag.moved ? sayEnd(state, 'end') : []]
  }
  /** @type {readonly TabsEffect[]} */
  const suppressed = [{ pointer: input.pointer, type: 'suppressActivation' }]
  if (isAway(state, drag)) {
    return [dropped, [...suppressed, ...sayEnd(state, 'drop')]]
  }
  const told = drag.moved ? sayEnd(state, 'drop') : []
  const landing = landingOf(impl, state, drag)
  if (landing.target === null) {
    return [dropped, told]
  }
  const [moved, made] = moveTab(w, impl, dropped, drag.item, landing.target, landing.after)
  return [moved, [...suppressed, ...told, ...made]]
}

/**
 * The pointer, as the shared drag tells it while a drag is under way. Where the drag began here: whether it is out of
 * the tablist (past the tab dragged, which follows it), where the tab dragged then follows it any way. Where it began
 * in another container: over the tablist, the tab dragged would land next to the tab under the pointer, after it where
 * the pointer is past its middle (along the tablist, in its writing direction), or after the last tab where none is
 * under it; out of the tablist, it lands nowhere here. What changes is said to the shared drag
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {Extract<TabsInput<C>, Readonly<{ type: 'dragPointer' }>>} input - The pointer, and what of the tabs is under it
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function pointerOver(impl, state, input) {
  const { container, drag, session } = state
  if (container === null || session === null) {
    return [state, []]
  }
  if (session.from === container) {
    const inside = inTablist(input.part)
    if (drag === null || !drag.moved || drag.inside === inside) {
      return [state, []]
    }
    const next = { ...drag, inside }
    const moving = { ...state, drag: next }
    return [moving, inside ? sayMoved(impl, moving, next, false) : sayEnd(state, 'out')]
  }
  const { over } = session
  const now = over === null ? null : over.container === container ? over : null
  if (!inTablist(input.part)) {
    return [state, now === null ? [] : sayEnd(state, 'out')]
  }
  const { box, item, x, y } = input
  const [last = null] = state.count === 0 ? [] : impl.itemsAt(state.shown, state.count - 1, state.count)
  const target = item ?? last
  const after =
    item === null || box === null
      ? true
      : state.vertical
        ? y > box.y + box.height / 2
        : state.rtl
          ? x < box.x + box.width / 2
          : x > box.x + box.width / 2
  const same = now === null ? false : now.target === target && now.after === after
  if (same) {
    return [state, []]
  }
  return [state, sayOver(state, target, after)]
}

/**
 * A tab moved out of the tabs to another container of the shared drag, or into them from one: each is the tabs' side
 * of the move, a change to their tabs held until the app settles it. Focus and the selection move off a tab leaving,
 * as off one removed, focus leaving the tablist where it goes with the tab; a tab coming in is selected, and takes
 * focus where it goes with it
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {Transfer} transfer - The move
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function transferredTab(w, impl, state, transfer) {
  const { container } = state
  const { item } = transfer
  if (container !== null && transfer.from === container) {
    const [off, made] = movedOff(w, impl, transfer.focus ? { ...state, focus: null } : state, item)
    return transferred(w, impl, off, { item, type: 'leave' }, transfer.id, made)
  }
  if (container === null || transfer.to !== container) {
    return [state, []]
  }
  const { after, disabled, label, target } = transfer
  /** @type {TransferOp} */
  const op = { after, disabled, item, label, target, type: 'enter' }
  const [entered, made] = transferred(w, impl, state, op, transfer.id, [])
  const [focused, more] = transfer.focus
    ? w.navigate(w, impl, { ...entered, focus: { item, part: TAB } }, { item, type: 'toItem' }, made)
    : [entered, made]
  return activated(impl, focused, item, more)
}

/**
 * A tab measured: its size is kept, in place of any measured before
 * @template C
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - The tab
 * @param {number} width - Its width
 * @param {number} height - Its height
 * @returns {TabsState<C>} The state after
 */
function measuredTab(state, item, width, height) {
  return { ...state, sizes: [...state.sizes.filter((one) => one.item !== item), { height, item, width }] }
}

/**
 * The tabs shown may have changed: how many show is counted (the app's count, give or take the tabs moved in or out
 * and not yet settled: at most one more for each moved in), sizes of tabs gone are dropped, and the tab selected while
 * the app has chosen none stays the one it was while it is still a tab, else is the first
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state, showing the tabs now
 * @returns {TabsState<C>} The state after
 */
function tabsShown(impl, state) {
  const entering = optimistic.unsettled(state.order).filter((change) => change.op.type === 'enter').length
  const items = impl.itemsAt(state.shown, 0, (state.appCount + entering) | 0)
  const sizes = state.sizes.filter((one) => items.includes(one.item))
  const kept = state.fallback !== null && items.includes(state.fallback)
  return { ...state, count: items.length, fallback: kept ? state.fallback : (items[0] ?? null), sizes }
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
 * Asks the app to remove a tab, moving off it first (movedOff)
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - The tab
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function removed(w, impl, state, item) {
  const [off, made] = movedOff(w, impl, state, item)
  return [off, [...made, { item, type: 'remove' }]]
}

/**
 * Moves off a tab about to go: focus on it moves to the one after it (before it, for the last), and while another is
 * active focus stays where it is, the selection moving off it if it was selected
 * @template C
 * @param {TabsWiring<C>} w - The wiring
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsState<C>} state - The state
 * @param {ItemId} item - The tab
 * @returns {Result<TabsState<C>, TabsEffect>} The state after
 */
function movedOff(w, impl, state, item) {
  if (state.count <= 1) {
    return [state, []]
  }
  const [last = null] = impl.itemsAt(state.shown, state.count - 1, state.count)
  const by = item === last ? -1 : 1
  if (item !== currentTab(state)) {
    const rank = rankOf(impl, state, item)
    const [beside = null] = rank === -1 ? [] : impl.itemsAt(state.shown, (rank + by) | 0, (rank + by + 1) | 0)
    return item === selectedTab(state) ? activated(impl, state, beside, []) : [state, []]
  }
  const [moved, made] = w.navigate(w, impl, state, { item, type: 'toItem' }, [])
  return w.navigate(w, impl, moved, { by, type: 'by' }, made)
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
      const item = input.item ?? currentTab(state)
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
    case 'moveNextGroup':
    case 'movePreviousGroup': {
      const { container } = state
      const item = currentTab(state)
      if (container === null || item === null) {
        return [state, []]
      }
      const way = input.command === 'moveNextGroup' ? 1 : -1
      const label = impl.label(state.shown, item)
      const disabled = impl.disabled(state.shown, item)
      return [state, [{ input: { container, disabled, item, label, type: 'send', way }, type: 'shareDrag' }]]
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
      return [tabsShown(impl, showOrder(impl, { ...state, appCount: input.count, collection: input.collection })), []]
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
      const ended = state.drag === null ? [] : state.drag.moved ? sayEnd(state, 'end') : []
      return toNavigation(w, impl, { ...state, drag: null, waiting: [] }, { type: 'stop' }, ended)
    }
    case 'params': {
      const { direction, manual, reorderable, vertical } = input.params
      const container = containerOf(input.params)
      const turned = { ...state, container, manual, reorderable, rtl: direction === 'rtl', vertical }
      const kept = reorderable && vertical === state.vertical && container === state.container
      const ended = state.drag !== null && state.drag.moved && !kept ? sayEnd(state, 'end') : []
      return [{ ...turned, drag: kept ? state.drag : null }, ended]
    }
    case 'pointer': {
      return pointed(w, impl, state, input)
    }
    case 'measured': {
      return input.part === TAB && input.item !== null
        ? [measuredTab(state, input.item, input.width, input.height), []]
        : [state, []]
    }
    case 'session': {
      return [{ ...state, session: input.session }, []]
    }
    case 'dragPointer': {
      return pointerOver(impl, state, input)
    }
    case 'transferred': {
      return transferredTab(w, impl, state, input.transfer)
    }
    case 'time':
    case 'scrolled': {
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
  return [tabsShown(impl, showOrder(impl, state)), out]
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
 * @param {TabsParams<C>} params - The parameters
 * @returns {ItemId | null} The container the tabs are of a shared drag: only where tabs can be reordered
 */
function containerOf(params) {
  return params.reorderable ? params.container : null
}

/**
 * @template C
 * @param {TabsImplementations<C>} impl - The implementations
 * @param {TabsParams<C>} params - What they start from
 * @returns {Result<TabsState<C>, TabsEffect>} The first state
 */
function init(impl, params) {
  /** @type {readonly ItemId[]} */
  const selected = params.value === null ? [] : [params.value]
  /** @type {TabsState<C>} */
  const state = {
    appCount: params.count,
    chosen: optimistic.init({ last: 0 })[0],
    collection: params.collection,
    container: containerOf(params),
    count: params.count,
    drag: null,
    fallback: null,
    focus: null,
    last: 0,
    manual: params.manual,
    navigation: navigation.init({ active: params.value })[0],
    order: optimistic.init({ last: 0 })[0],
    reorderable: params.reorderable,
    routes: [],
    rtl: params.direction === 'rtl',
    selected,
    selection: selection.init({ multiple: false, selected })[0],
    session: null,
    shown: params.collection,
    sizes: [],
    vertical: params.vertical,
    waiting: [],
  }
  return [tabsShown(impl, state), []]
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @returns {ItemId | null} The tab selected, as it shows: while the app has chosen none, the one that was first
 */
function selectedTab(state) {
  return selection.selected(state.selection)[0] ?? state.fallback
}

/**
 * @template C
 * @param {TabsState<C>} state - The state
 * @returns {ItemId | null} The tab in the tab order, which takes focus: the one active, or, while none is, the one
 *   selected
 */
function currentTab(state) {
  return navigation.active(state.navigation) ?? selectedTab(state)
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
  const chosen = selectedTab(state)
  const active = navigation.active(state.navigation)
  const stop = rovingStop(items, active, chosen)
  const drag = state.drag
  const away = drag !== null && isAway(state, drag)
  const landing = drag === null || !drag.moved || away ? null : landingOf(impl, state, drag)
  const dragged = drag === null || !drag.moved ? null : drag.item
  const incoming = incomingOf(state)
  const over = landing === null ? (incoming === null ? null : incoming.target) : landing.target
  const enters = incoming === null ? -1 : entersAt(items, incoming)
  const room = incoming === null ? null : roomOf(state)
  const left = drag === null || !away ? -1 : items.indexOf(drag.item)
  const gap = drag === null || !away ? null : sizeOf(state, drag.item)
  /** @type {readonly Part[]} */
  const tabParts = items.map((item, /** @type {i53} */ rank) => {
    const selected = item === chosen
    const disabled = impl.disabled(state.shown, item)
    /** @type {Part} */
    const icon = { ...part(CLOSE_ICON, 'close-icon', item), inline: true }
    /** @type {Part} */
    const close = {
      ...part(CLOSE, 'close', item),
      aria: { hidden: true },
      content: params.closeContent ? [{ collection: CLOSES, item }] : [{ part: icon }],
    }
    const shift =
      landing !== null && drag !== null
        ? shiftOf(landing, rank, drag.travel)
        : left !== -1 && gap !== null && rank > left
          ? -gap
          : room !== null && rank >= enters
            ? room
            : 0
    const follows = drag !== null && rank === left
    return {
      ...part(TAB, 'tab', item),
      aria: {
        controls: { item: null, part: PANEL },
        disabled: disabled ? true : null,
        posinset: rank + 1,
        selected,
        setsize: state.count,
      },
      content: params.removable ? [{ collection: TABS, item }, { part: close }] : [{ collection: TABS, item }],
      geometry:
        shift === 0 && !follows
          ? null
          : {
              rect: null,
              span: null,
              translate: follows
                ? { x: drag.dx, y: drag.dy }
                : state.vertical
                  ? { x: 0, y: shift }
                  : { x: state.rtl ? -shift : shift, y: 0 },
            },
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
      receiving: incoming !== null,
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
 * @template C
 * @param {TabsState<C>} state - The state
 * @returns {Over | null} Where in the tabs a tab dragged from another container of the shared drag would land, if it
 *   is over them
 */
function incomingOf(state) {
  const { container, session } = state
  if (container === null || session === null || session.from === container || session.over === null) {
    return null
  }
  return session.over.container === container ? session.over : null
}

/**
 * @param {readonly ItemId[]} items - The tabs, in order
 * @param {Over} over - Where a tab from another container would land
 * @returns {i53} The rank it would take: the tabs from there on move aside for it
 */
function entersAt(items, over) {
  const there = over.target === null ? -1 : items.indexOf(over.target)
  return there === -1 ? items.length : there + (over.after ? 1 : 0)
}

/**
 * @template C
 * @param {TabsState<C>} state - The state, a tab from another container over it
 * @returns {number | null} How far the tabs it would pass move aside for it: its length along the tablist, as the
 *   tablist it came from measured it (`null`: not measured, and they move nothing)
 */
function roomOf(state) {
  const size = state.session === null ? null : state.session.size
  return size === null ? null : state.vertical ? size.height : size.width
}

/**
 * @param {Landing} landing - Where a tab dragged lands
 * @param {i53} rank - A tab's rank
 * @param {number} travel - How far the pointer has gone along the tablist, towards its end
 * @returns {number} How far the tab is drawn from its place along the tablist, towards its end: the one dragged
 *   follows the pointer, and those it passes move aside by its length
 */
function shiftOf(landing, rank, travel) {
  const { from, size, to } = landing
  if (size === null) {
    return 0
  }
  if (rank === from) {
    return travel
  }
  if (rank > from && rank <= to) {
    return -size
  }
  return rank < from && rank >= to ? size : 0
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
    init: (params) => init(implementations, params),
    step: (state, input) => step(implementations, state, input),
    value: (state) => selectedTab(state),
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { tabs }
