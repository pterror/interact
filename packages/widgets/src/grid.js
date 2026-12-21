/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids), composed by
 * hand from behavior's modules: the app's items in rows of `columns` each, each item a cell, with an actions cell
 * after it where the grid offers actions and the item's menu has items: a menu button whose menu is the menus' own (held-menus.js), the item's
 * submenu of the app's menus, shown in a popup against the cell. Navigation moves the active item,
 * the grid keeps which of its cells is active, typeahead finds an item by its label, range selection keeps the items
 * selected (one at most, or any number) as intervals in an optimistic value, and windowing draws only the rows near
 * the view, each where the layout places it.
 *
 * Every implementation is a parameter (`grid(implementations)`). A question whose implementation is given is
 * answered inside the step that asks it; one whose implementation is `null` leaves the widget, its answers coming
 * back as input. Commands are the grid's moves (`GridCommand`); which input makes which command is the bindings' (see
 * grid-bindings.js), and nothing here names a key.
 */

import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { rangeSelection } from '@pterror/interact-behavior/range-selection'
import { selection } from '@pterror/interact-behavior/selection'
import { typeahead } from '@pterror/interact-behavior/typeahead'
import { part } from '@pterror/interact-behavior/view'
import { visibleRanks } from '@pterror/interact-behavior/visible-ranks'
import { windowing } from '@pterror/interact-behavior/windowing'

import { ACTIONS, actionsCell } from './actions-cell.js'
import {
  heldMenuMove,
  heldMenuOffered,
  heldMenuOpen,
  heldMenuParams,
  heldMenuReply,
  heldMenuShown,
  heldMenuView,
  heldMenusRef,
  openHeldMenu,
  toHeldMenus,
} from './held-menus.js'
import { drain } from './listbox-commands.js'
import { navigationReady, navigationReply } from './listbox-navigation.js'
import {
  disabledAt,
  extendToActive,
  extendingMove,
  rangeNavigate,
  rangeSelectionReply,
  rangeSettled,
  rangeShown,
  rangeToggled,
  toRangeSelection,
} from './listbox-range-selection.js'
import { toTypeahead, typeaheadReady, typeaheadReply, typing } from './listbox-typeahead.js'
import { ranksEffect, ranksReply, toRanks, toWindowing, windowingReply } from './listbox-windowing.js'
import { menuInit } from './menu.js'
import { taken } from './routes.js'

/** @import { GridRows } from '@pterror/interact-behavior/grid-rows' */
/** @import { PointerInput } from './run-with-bindings.js' */
/** @import { NavigationEffect, NavigationInput, NavigationState, Removal } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/**
 * @import { Interval, IntervalOp, Placement, RangeSelectionState } from '@pterror/interact-behavior/range-selection'
 */
/** @import { TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { Content, ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { VisibleRanksState } from '@pterror/interact-behavior/visible-ranks' */
/** @import { ItemsAtValue, LocateValue, Placed, WindowingState } from '@pterror/interact-behavior/windowing' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { RangeSelectionOut } from './listbox-range-selection.js' */
/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { Layout, Ranks, WindowingOut } from './listbox-windowing.js' */
/** @import { HeldMenuCommand, HeldMenuEffect, HeldMenus, HeldPlace } from './held-menus.js' */
/** @import { MenuImplementations, MenuParams, MenuState } from './menu.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a grid over a collection `C` is wired with; `null` lets that question leave the widget, for the
 * host to answer. `neighbor`, `find`, `compare`, `itemsAt` and `locate` answer over the collection as it shows;
 * `disabled` says, in place, whether an item is disabled (it stays focusable, and is neither selected, activated nor
 * offers its actions; a range or select-all passes over it where ItemsAt, and for a range Locate, answers in place);
 * `layout` lays the items out in rows; `applySelection` is the `apply` of the selection; and the menus' over the
 * app's menus `M` (each menu a collection `L`), whose first menu is the one an item's actions cell opens
 * @template C, M, L
 * @typedef {Readonly<{
 *   neighbor: ((collection: C, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   find: ((collection: C, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 *   compare: ((collection: C, a: ItemId, b: ItemId) => i32 | null) | null,
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((collection: C, item: ItemId) => i53 | null) | null,
 *   disabled: (collection: C, item: ItemId) => boolean,
 *   layout: Layout<GridRows>,
 *   applySelection: (intervals: readonly Interval[], op: IntervalOp) => readonly Interval[],
 *   menu: MenuImplementations<HeldMenus<M>, L>,
 * }>} GridImplementations
 */

/**
 * What a grid starts from. `collection` and `selected` (as intervals) are the app's values, and `count` how many items
 * there are;
 * `active` the item active at first; `multiple` whether any number of items can be selected (one at most otherwise).
 * `layout` is the rows' height and how many items a row holds; `columnWidth`, when above 0, makes that as many as
 * the grid's measured width holds, at least one. `start`, `end` and `width` are the pixels in view along the grid and
 * its width, until the renderer measures them; `overscan` how many screens to draw beyond the view each way; `pause`
 * how long typed text is kept (on the clock of the inputs' `now`), for the menus' typeahead too. `actions` names each
 * item's actions cell, a menu button (`null`: the grid has none), which opens the item's submenu of `menus`, the app's
 * menus, with the items `checked` in them; `direction` is the writing direction, which the menus' moves into and out
 * of submenus follow. `label` is the grid's accessible name, if it has no visible one
 * @template C, M
 * @typedef {Readonly<{
 *   collection: C,
 *   count: i53,
 *   selected: readonly Interval[],
 *   active: ItemId | null,
 *   multiple: boolean,
 *   layout: GridRows,
 *   columnWidth: number,
 *   start: number,
 *   end: number,
 *   width: number,
 *   overscan: i53,
 *   pause: number,
 *   actions: string | null,
 *   menus: M,
 *   checked: readonly ItemId[],
 *   direction: 'ltr' | 'rtl',
 *   label: string | null,
 * }>} GridParams
 */

/**
 * The grid's moves, which bindings give it. `next` and `previous` move to the cell after or before the active one,
 * running on across rows and stopping at the grid's ends; `down` and `up` to the same cell of the item a row on,
 * stopping at the first and last rows (down into a shorter last row: its last item); `rowStart` and `rowEnd` to the
 * first and last cells of the active row; `first` and `last` to the grid's first and last cells; `pageNext` and
 * `pagePrevious` by the rows in view, to the first or last row at most. Each `extend` move moves as the move it names
 * and, where any number of items can be selected, selects from the anchor (the item last toggled) to the item it
 * lands on. `toggle` selects or unselects the active item (where one at most can be, selecting it unselects any
 * other); `activate` on an item's own cell tells the app (`action`), selecting nothing, and on its actions cell opens
 * its menu or closes it. `pick` makes the command's item active, its own cell, and toggles it while
 * any item is selected, or else tells the app (`action`); `togglePick` makes it active and toggles it; `extendPick`
 * makes it active and selects from the anchor to it (toggles it, where one at most can be selected); `pickActions`
 * makes its actions cell active and opens its menu or closes it; `selectAll` selects every item, where any number can
 * be; `type` types the command's text for typeahead; `cancel` calls off the moves and typing under way; and the moves
 * of the menu shown. While a menu is shown, the grid's own moves do nothing: focus is in the menu, and a key the
 * menu's bindings leave reaches the grid's; but `pickActions`, a press on an actions cell, closes the menu on its own
 * cell and opens another's.
 *
 * Commands take effect in the order they are given, whenever answers come: one that reads the active item waits
 * while a move or a find is out, or while windowing is still locating it, and every command after it waits behind it
 * @typedef {'next'
 *   | 'previous'
 *   | 'down'
 *   | 'up'
 *   | 'rowStart'
 *   | 'rowEnd'
 *   | 'first'
 *   | 'last'
 *   | 'pageNext'
 *   | 'pagePrevious'
 *   | 'extendNext'
 *   | 'extendPrevious'
 *   | 'extendDown'
 *   | 'extendUp'
 *   | 'extendRowStart'
 *   | 'extendRowEnd'
 *   | 'extendFirst'
 *   | 'extendLast'
 *   | 'toggle'
 *   | 'activate'
 *   | 'pick'
 *   | 'togglePick'
 *   | 'extendPick'
 *   | 'pickActions'
 *   | 'selectAll'
 *   | 'type'
 *   | 'cancel'
 *   | HeldMenuCommand} GridCommand
 */

/**
 * What an answer to a question the grid let out holds: a `neighbor`'s or `find`'s item, a `compare`'s placements, an
 * `itemsAt`'s items, a `locate`'s rank, a `ranksIn`'s ranks
 * @typedef {ItemId | null | readonly Placement[] | ItemsAtValue | LocateValue | Ranks} AnswerValue
 */

/**
 * The grid's input: a command; pointer input (a press outside or on an actions cell, for the menus); the renderer's
 * facts; the time; the app's values when they change (the collection with the items it removed, each with its
 * neighbors before the edit, and the menus' items checked); a change settled, by its value and id; new parameters;
 * `stop`, which
 * gives up every question out; text input, which the grid has none of; and replies
 * @template C, M
 * @typedef {CommandInput<GridCommand>
 *   | PointerInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'collection', collection: C, count: i53, removals: readonly Removal[] }>
 *   | Readonly<{ type: 'selected', intervals: readonly Interval[] }>
 *   | Readonly<{ type: 'checked', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection' | 'checked', id: i53 }>
 *   | Readonly<{ type: 'params', params: GridParams<C, M> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'edited' | 'composing' | 'textSelected' }>
 *   | Reply<AnswerValue>} GridInput
 */

/**
 * What leaves the grid: the questions it lets out and their cancels (ids are the grid's), the changes to the
 * selection, typeahead's timer, an item activated, and announcements, by message id (grid-messages.js words them);
 * and the menus' (held-menus.js): their changes to the items checked, and an item of an item's menu activated
 * (`menuAction`)
 * @typedef {NavigationEffect
 *   | TypeaheadOut
 *   | WindowingOut
 *   | RangeSelectionOut
 *   | HeldMenuEffect
 *   | Readonly<{ type: 'action', item: ItemId }>
 *   | Readonly<{ type: 'announce', message: 'selectedAll', values: Readonly<{ count: i53 }> }>} GridEffect
 */

/**
 * What the parts that follow others were last told: the items windowing tracks, the ranks in view it draws around, and
 * the items whose selection range selection reads
 * @typedef {Readonly<{ tracked: readonly ItemId[], ranks: Ranks, drawn: readonly ItemId[] }>} Told
 */

/**
 * Each module's state by field: navigation, typeahead, visible ranks and windowing; the selection, its changes not
 * settled and the app's, whether any number of items can be selected, the anchor of range selection, and for each
 * navigation move out whether it extends the selection when it lands. Then the collection as it shows and how many
 * items it has; the layout's data and the pixels in view, the active item's cell
 * (0: its own, 1: its actions), the parameters that can change, the commands waiting, focus, the time last told, the
 * questions let out, what the following parts were last told, and the menus' state
 * @template C, M, L
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   typeahead: TypeaheadState,
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   selection: RangeSelectionState,
 *   chosen: OptimisticState<IntervalOp>,
 *   selected: readonly Interval[],
 *   multiple: boolean,
 *   anchor: ItemId | null,
 *   follows: readonly boolean[],
 *   shown: C,
 *   runs: readonly never[],
 *   count: i53,
 *   layout: GridRows,
 *   columnWidth: number,
 *   start: number,
 *   end: number,
 *   width: number,
 *   cell: i32,
 *   actions: string | null,
 *   waiting: readonly CommandInput<GridCommand>[],
 *   focus: Ref | null,
 *   now: number,
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Told,
 *   menu: MenuState<HeldMenus<M>, L>,
 * }>} GridState
 */

/**
 * The grid's wiring: where its parts hand on
 * @template C, M, L
 * @typedef {Readonly<{
 *   navigate(
 *     w: GridWiring<C, M, L>,
 *     impl: GridImplementations<C, M, L>,
 *     state: GridState<C, M, L>,
 *     input: NavigationInput,
 *     out: readonly GridEffect[],
 *   ): Result<GridState<C, M, L>, GridEffect>,
 *   ready(state: GridState<C, M, L>, input: CommandInput<GridCommand>): boolean,
 *   commanded(
 *     w: GridWiring<C, M, L>,
 *     impl: GridImplementations<C, M, L>,
 *     state: GridState<C, M, L>,
 *     input: CommandInput<GridCommand>,
 *   ): Result<GridState<C, M, L>, GridEffect>,
 * }>} GridWiring
 */

/**
 * Where a move goes: `by` items from the active one (`edge` from an end of the grid where it isn't 0), onto cell
 * `cell` of the item it lands on
 * @typedef {Readonly<{ by: i32, edge: i32, cell: i32 }>} Target
 */

/** The id of the root part, which is the grid */
const ROOT = 'grid'
/** The id of a row, drawn per row, by its first item */
const ROW = 'row'
/** The id of an item's own cell */
const CELL = 'cell'
/** The collection the host draws items' content from */
const ITEMS = 'items'
/**
 * The grid's menu buttons are its actions cells; the grid, whose active descendant an actions cell is, takes focus back
 * from a menu
 * @type {HeldPlace}
 */
const PLACE = { home: ROOT, owned: true, owner: ACTIONS }

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {i32} How many cells an item has at most, which the columns count by
 */
function cellsOf(state) {
  return state.actions === null ? 1 : 2
}

/**
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {ItemId | null} item - An item
 * @returns {i32} How many cells it has: its own, and its actions cell where the grid offers actions and its menu has
 *   items
 */
function cellsIn(impl, state, item) {
  return item !== null && state.actions !== null && heldMenuOffered(impl.menu, state, item) ? 2 : 1
}

/**
 * The active item's cell. A move names the cell it lands on before it is known which item it lands on, so the cell
 * kept may be an actions cell the item lands on hasn't; then it is the item's own
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @returns {i32} The active item's cell: 0 its own, 1 its actions
 */
function cellAt(impl, state) {
  return Math.min(state.cell, cellsIn(impl, state, navigation.active(state.navigation)) - 1) | 0
}

/**
 * @param {GridRows} layout - The layout's data
 * @returns {i53} How many items a row holds
 */
function columnsOf(layout) {
  return Math.max(layout.columns, 1)
}

/**
 * @param {GridCommand} command - A command
 * @returns {GridCommand} The move it makes: an `extend` move's, or itself
 */
function moveOf(command) {
  switch (command) {
    case 'extendNext': {
      return 'next'
    }
    case 'extendPrevious': {
      return 'previous'
    }
    case 'extendDown': {
      return 'down'
    }
    case 'extendUp': {
      return 'up'
    }
    case 'extendRowStart': {
      return 'rowStart'
    }
    case 'extendRowEnd': {
      return 'rowEnd'
    }
    case 'extendFirst': {
      return 'first'
    }
    case 'extendLast': {
      return 'last'
    }
    case 'next':
    case 'previous':
    case 'down':
    case 'up':
    case 'rowStart':
    case 'rowEnd':
    case 'first':
    case 'last':
    case 'pageNext':
    case 'pagePrevious':
    case 'toggle':
    case 'activate':
    case 'pick':
    case 'togglePick':
    case 'extendPick':
    case 'pickActions':
    case 'selectAll':
    case 'type':
    case 'cancel':
    case 'menuActivate':
    case 'menuClose':
    case 'menuFirst':
    case 'menuInto':
    case 'menuLast':
    case 'menuNext':
    case 'menuOut':
    case 'menuPick':
    case 'menuPrevious':
    case 'menuToggle':
    case 'menuType': {
      return command
    }
    default: {
      return command
    }
  }
}

/**
 * @param {GridCommand} command - A command
 * @returns {boolean} Whether it moves the active item from where it is, and so needs its rank
 */
function moves(command) {
  const move = moveOf(command)
  return (
    move === 'next' ||
    move === 'previous' ||
    move === 'down' ||
    move === 'up' ||
    move === 'rowStart' ||
    move === 'rowEnd' ||
    move === 'pageNext' ||
    move === 'pagePrevious' ||
    move === 'first' ||
    move === 'last'
  )
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @param {CommandInput<GridCommand>} input - A command
 * @returns {boolean} Whether it can take effect now (`cancel` never waits): a move also waits while windowing locates
 *   the active item
 */
function ready(state, input) {
  const { command } = input
  if (command === 'cancel' || heldMenuMove(command) !== null) {
    return true
  }
  const active = navigation.active(state.navigation)
  const locating =
    moves(command) &&
    active !== null &&
    windowing.rankOf(state.windowing, active) === null &&
    windowing.asking(state.windowing)
  return !locating && typeaheadReady(state) && navigationReady(state, moves(command))
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @param {boolean} forward - Whether it moves forward
 * @returns {i53} How many rows a page moves: the rows in view, at least one
 */
function pageRows(state, forward) {
  const ranks = visibleRanks.ranks(state.ranks)
  const rows = Math.max(Math.floor((ranks.to - ranks.from) / columnsOf(state.layout)) | 0, 1)
  return forward ? rows : -rows
}

/**
 * Where a move from the item at `rank` goes, over the grid's ranks; a move onto another item's last cell names the
 * last an item can have, which is its own where it has no actions cell (cellAt)
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {GridCommand} command - The move
 * @param {i53} rank - The active item's rank
 * @returns {Target | null} Where it goes, or `null` where it stays put
 */
function targetFrom(impl, state, command, rank) {
  const columns = columnsOf(state.layout)
  const last = state.count - 1
  const cells = cellsIn(impl, state, navigation.active(state.navigation))
  const lastCell = (cellsOf(state) - 1) | 0
  const cell = cellAt(impl, state)
  const column = rank % columns
  const lastRow = Math.floor(last / columns)
  switch (command) {
    case 'next': {
      if (cell < cells - 1) {
        return { by: 0, cell: (cell + 1) | 0, edge: 0 }
      }
      return rank < last ? { by: 1, cell: 0, edge: 0 } : null
    }
    case 'previous': {
      if (cell > 0) {
        return { by: 0, cell: cell - 1, edge: 0 }
      }
      return rank > 0 ? { by: -1, cell: lastCell, edge: 0 } : null
    }
    case 'down': {
      if (rank + columns <= last) {
        return { by: columns | 0, cell, edge: 0 }
      }
      return Math.floor(rank / columns) < lastRow ? { by: (last - rank) | 0, cell, edge: 0 } : null
    }
    case 'up': {
      return rank >= columns ? { by: -columns | 0, cell, edge: 0 } : null
    }
    case 'rowStart': {
      return { by: -column | 0, cell: 0, edge: 0 }
    }
    case 'rowEnd': {
      return { by: Math.min(columns - 1 - column, last - rank) | 0, cell: lastCell, edge: 0 }
    }
    case 'pageNext':
    case 'pagePrevious': {
      const row = Math.min(Math.max(Math.floor(rank / columns) + pageRows(state, command === 'pageNext'), 0), lastRow)
      return { by: (Math.min(row * columns + column, last) - rank) | 0, cell, edge: 0 }
    }
    case 'first': {
      return { by: 0, cell: 0, edge: 1 }
    }
    case 'last': {
      return { by: 0, cell: lastCell, edge: -1 }
    }
    case 'extendNext':
    case 'extendPrevious':
    case 'extendDown':
    case 'extendUp':
    case 'extendRowStart':
    case 'extendRowEnd':
    case 'extendFirst':
    case 'extendLast':
    case 'toggle':
    case 'activate':
    case 'pick':
    case 'togglePick':
    case 'extendPick':
    case 'pickActions':
    case 'selectAll':
    case 'type':
    case 'cancel':
    case 'menuActivate':
    case 'menuClose':
    case 'menuFirst':
    case 'menuInto':
    case 'menuLast':
    case 'menuNext':
    case 'menuOut':
    case 'menuPick':
    case 'menuPrevious':
    case 'menuToggle':
    case 'menuType': {
      return null
    }
    default: {
      return null
    }
  }
}

/**
 * Where a move goes with no item active, or one whose rank isn't known: moves forward start at the first cell, and
 * moves back at the last
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @param {GridCommand} command - The move
 * @returns {Target} Where it goes
 */
function targetFromNone(state, command) {
  const back =
    command === 'previous' ||
    command === 'up' ||
    command === 'rowEnd' ||
    command === 'pagePrevious' ||
    command === 'last'
  return back ? { by: 0, cell: (cellsOf(state) - 1) | 0, edge: -1 } : { by: 0, cell: 0, edge: 1 }
}

/**
 * Moves the active item and cell as a command says; a move that extends, where any number of items can be selected,
 * selects from the anchor to the item it lands on
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {GridCommand} command - The move, or a move that extends
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function moved(w, impl, state, command) {
  const move = moveOf(command)
  const active = navigation.active(state.navigation)
  const rank = active === null ? null : windowing.rankOf(state.windowing, active)
  const target = rank === null || state.count === 0 ? targetFromNone(state, move) : targetFrom(impl, state, move, rank)
  if (target === null) {
    return [state, []]
  }
  const celled = { ...state, cell: target.cell }
  /** @type {NavigationInput} */
  const input = target.edge === 0 ? { by: target.by, type: 'by' } : { edge: target.edge, type: 'edge' }
  if (target.edge === 0 && target.by === 0) {
    return [celled, []]
  }
  return command !== move && state.multiple
    ? extendingMove(w, impl, celled, input)
    : w.navigate(w, impl, celled, input, [])
}

/**
 * The anchor once the collection has removed items: moved off a removed item as navigation moves the active one, to
 * the item kept after it, else the one kept before it
 * @param {ItemId | null} anchor - The anchor
 * @param {readonly Removal[]} removals - The edit's removals
 * @returns {ItemId | null} The anchor after
 */
function anchorKept(anchor, removals) {
  const [held] = navigation.init({ active: anchor })
  const [kept] = navigation.step(held, { removals, type: 'removed' })
  return navigation.active(kept)
}

/**
 * Selects the item, or unselects it if it is selected, and makes it the anchor; where one at most can be selected,
 * selecting it unselects any other. A disabled item is neither
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {ItemId | null} item - The item
 * @param {readonly GridEffect[]} out - Effects so far
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function toggled(impl, state, item, out) {
  if (item === null || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  return state.multiple
    ? rangeToggled(impl, state, item, out)
    : toRangeSelection(impl, { ...state, anchor: item }, { item, type: 'choose' }, out)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {boolean} Whether any item is selected, as the selection shows
 */
function anySelected(state) {
  return rangeSelection.intervals(state.selection).some((one) => one.selected)
}

/**
 * Makes an item active, on its own cell
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {ItemId} item - The item
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function picked(w, impl, state, item) {
  return w.navigate(w, impl, { ...state, cell: 0 }, { item, type: 'toItem' }, [])
}

/**
 * Opens an item's menu, or closes it, as its actions cell's button would; a disabled item's doesn't open, nor one of an
 * item with no actions cell
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {ItemId | null} item - The item
 * @param {readonly GridEffect[]} out - Effects so far
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function actionsOf(impl, state, item, out) {
  if (item === null || cellsIn(impl, state, item) === 1 || impl.disabled(state.shown, item)) {
    return [state, out]
  }
  return openHeldMenu(impl.menu, PLACE, state, item, 'press', out)
}

/**
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {CommandInput<GridCommand>} input - The command
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function commanded(w, impl, state, input) {
  if (heldMenuOpen(state) && heldMenuMove(input.command) === null && input.command !== 'pickActions') {
    return [state, []]
  }
  const active = navigation.active(state.navigation)
  switch (input.command) {
    case 'next':
    case 'previous':
    case 'down':
    case 'up':
    case 'rowStart':
    case 'rowEnd':
    case 'first':
    case 'last':
    case 'pageNext':
    case 'pagePrevious':
    case 'extendNext':
    case 'extendPrevious':
    case 'extendDown':
    case 'extendUp':
    case 'extendRowStart':
    case 'extendRowEnd':
    case 'extendFirst':
    case 'extendLast': {
      return moved(w, impl, state, input.command)
    }
    case 'toggle': {
      return toggled(impl, state, active, [])
    }
    case 'activate': {
      if (active === null) {
        return [state, []]
      }
      if (cellAt(impl, state) > 0) {
        return actionsOf(impl, state, active, [])
      }
      return impl.disabled(state.shown, active) ? [state, []] : [state, [{ item: active, type: 'action' }]]
    }
    case 'pick': {
      if (input.item === null) {
        return [state, []]
      }
      const selecting = anySelected(state)
      const [next, made] = picked(w, impl, state, input.item)
      if (selecting) {
        return toggled(impl, next, input.item, made)
      }
      return impl.disabled(next.shown, input.item)
        ? [next, made]
        : [next, [...made, { item: input.item, type: 'action' }]]
    }
    case 'togglePick': {
      if (input.item === null) {
        return [state, []]
      }
      const [next, made] = picked(w, impl, state, input.item)
      return toggled(impl, next, input.item, made)
    }
    case 'extendPick': {
      if (input.item === null) {
        return [state, []]
      }
      const [next, made] = picked(w, impl, state, input.item)
      return state.multiple ? extendToActive(impl, next, made) : toggled(impl, next, input.item, made)
    }
    case 'pickActions': {
      if (input.item === null || cellsIn(impl, state, input.item) === 1) {
        return [state, []]
      }
      const [next, made] = w.navigate(w, impl, { ...state, cell: 1 }, { item: input.item, type: 'toItem' }, [])
      return actionsOf(impl, next, input.item, made)
    }
    case 'selectAll': {
      if (!state.multiple) {
        return [state, []]
      }
      const except = disabledAt(impl, state.shown, 0, state.count)
      return toRangeSelection(impl, state, { except, type: 'all' }, [
        { message: 'selectedAll', type: 'announce', values: { count: state.count - except.length } },
      ])
    }
    case 'type': {
      return toTypeahead(
        w,
        impl,
        { ...state, cell: 0 },
        { from: active, now: input.now, text: input.text, type: 'type' },
        [],
      )
    }
    case 'cancel': {
      const [navigated, made] = w.navigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      return toTypeahead(w, impl, navigated, { type: 'stop' }, made)
    }
    case 'menuActivate':
    case 'menuClose':
    case 'menuFirst':
    case 'menuInto':
    case 'menuLast':
    case 'menuNext':
    case 'menuOut':
    case 'menuPick':
    case 'menuPrevious':
    case 'menuToggle':
    case 'menuType': {
      const move = heldMenuMove(input.command)
      return move === null || !heldMenuOpen(state)
        ? [state, []]
        : toHeldMenus(impl.menu, PLACE, state, { ...input, command: move }, [])
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {NavigationInput} input - A navigation input
 * @param {readonly GridEffect[]} out - Effects so far
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function navigate(w, impl, state, input, out) {
  return rangeNavigate(w, impl, state, input, out)
}

/**
 * The grid's rows changed how many items they hold: visible ranks asks the layout again, and windowing draws again
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state, with the layout's data now
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function relaid(impl, state) {
  return toRanks(impl, state, { type: 'relaid' }, [])
}

/**
 * The columns the grid's width holds, where its parameters ask for them
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {GridRows} The layout's data for that width
 */
function laidFor(state) {
  if (!(state.columnWidth > 0)) {
    return state.layout
  }
  const columns = Math.max(Math.min(Math.floor(state.width / state.columnWidth), 2_147_483_647) | 0, 1)
  return columns === state.layout.columns ? state.layout : { ...state.layout, columns }
}

/**
 * Hands a reply to the part whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {Reply<AnswerValue>} input - The reply
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function replied(w, impl, state, input) {
  if (heldMenuReply(state, input)) {
    return toHeldMenus(impl.menu, PLACE, state, input, [])
  }
  const routed = taken(state, input)
  if (routed === null) {
    return [state, []]
  }
  const { found, reply } = routed
  if (navigationReply(found, reply)) {
    return w.navigate(w, impl, routed.state, reply, [])
  }
  if (typeaheadReply(found, reply)) {
    return toTypeahead(w, impl, routed.state, reply, [])
  }
  if (ranksReply(found, reply)) {
    return toRanks(impl, routed.state, reply, [])
  }
  if (windowingReply(found, reply)) {
    return toWindowing(impl, routed.state, reply, [])
  }
  if (rangeSelectionReply(found, reply)) {
    return toRangeSelection(impl, routed.state, reply, [])
  }
  return [state, []]
}

/**
 * @template C, M, L
 * @param {GridWiring<C, M, L>} w - The wiring
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {GridInput<C, M>} input - An input
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after, before the commands waiting take effect
 */
function stepped(w, impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return replied(w, impl, state, input)
  }
  switch (input.type) {
    case 'command': {
      if (!ready(state, input)) {
        return [{ ...state, waiting: [...state.waiting, input] }, []]
      }
      return commanded(w, impl, state, input)
    }
    case 'focused': {
      const at = input.part
      const focused = { ...state, focus: at }
      const inMenus = at === null ? null : heldMenusRef(state, PLACE, at.part, at.item)
      const comes = (at?.part ?? null) === ROOT && navigation.active(state.navigation) === null
      const [arrived, made] = comes
        ? w.navigate(w, impl, { ...focused, cell: 0 }, { edge: 1, type: 'edge' }, [])
        : [focused, []]
      return toHeldMenus(impl.menu, PLACE, arrived, { part: inMenus, type: 'focused' }, made)
    }
    case 'scrolled': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      const view = { ...state, end: input.y + state.end - state.start, start: input.y }
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'measured': {
      if (input.part !== ROOT || input.item !== null) {
        return [state, []]
      }
      const view = { ...state, end: state.start + input.height, width: input.width }
      const layout = laidFor(view)
      const [ranked, out] = toRanks(
        impl,
        { ...view, layout },
        { end: view.end, start: view.start, type: 'visible' },
        [],
      )
      if (layout.columns === view.layout.columns) {
        return [ranked, out]
      }
      const [again, more] = relaid(impl, ranked)
      return [again, [...out, ...more]]
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      const [menus, held] = toHeldMenus(impl.menu, PLACE, timed, input, [])
      return menus.waiting.length > 0
        ? [menus, held]
        : toTypeahead(w, impl, menus, { now: input.now, type: 'time' }, held)
    }
    case 'collection': {
      const owner = heldMenuShown(state)
      const gone = owner !== null && input.removals.some((one) => one.item === owner)
      const [closed, held] = gone
        ? toHeldMenus(impl.menu, PLACE, state, { part: null, type: 'focused' }, [])
        : [state, []]
      const [kept, made] = w.navigate(
        w,
        impl,
        { ...closed, anchor: anchorKept(state.anchor, input.removals), count: input.count, shown: input.collection },
        { removals: input.removals, type: 'removed' },
        held,
      )
      const [ranked, out] = toRanks(impl, kept, { count: input.count, type: 'count' }, made)
      const [changed, more] = toWindowing(impl, ranked, { type: 'changed' }, out)
      const [trimmed, told] = toRangeSelection(impl, changed, { removals: input.removals, type: 'removed' }, more)
      return toRangeSelection(impl, trimmed, { type: 'reordered' }, told)
    }
    case 'selected': {
      return rangeShown(impl, { ...state, selected: input.intervals }, [])
    }
    case 'checked': {
      return toHeldMenus(impl.menu, PLACE, state, { items: input.items, type: 'selected' }, [])
    }
    case 'confirmed':
    case 'rejected': {
      if (input.value === 'checked') {
        return toHeldMenus(impl.menu, PLACE, state, { id: input.id, type: input.type, value: 'checked' }, [])
      }
      return rangeSettled(impl, state, { id: input.id, type: input.type }, [])
    }
    case 'params': {
      const { params } = input
      const told = {
        ...state,
        actions: params.actions,
        cell: params.actions === null ? 0 : state.cell,
        columnWidth: params.columnWidth,
        multiple: params.multiple,
      }
      const own = state.menu.collection
      const [menus, made] = toHeldMenus(
        impl.menu,
        PLACE,
        told,
        { collection: { menus: params.menus, owner: own.owner }, type: 'collection' },
        [],
      )
      // An actions cell gone takes the menu button with it
      const owner = heldMenuShown(menus)
      const [next, held] =
        owner !== null && cellsIn(impl, menus, owner) === 1
          ? toHeldMenus(impl.menu, PLACE, menus, { part: null, type: 'focused' }, made)
          : [menus, made]
      const layout = laidFor({ ...next, layout: params.layout })
      if (layout.columns === state.layout.columns && layout.height === state.layout.height) {
        return [next, held]
      }
      return toRanks(impl, { ...next, layout }, { type: 'relaid' }, held)
    }
    case 'stop': {
      const [navigated, one] = w.navigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      const [typed, two] = toTypeahead(w, impl, navigated, { type: 'stop' }, one)
      const [selected, three] = toRangeSelection(impl, typed, { type: 'stop' }, two)
      const [windowed, four] = toWindowing(impl, selected, { type: 'stop' }, three)
      return toHeldMenus(impl.menu, PLACE, windowed, { type: 'stop' }, four)
    }
    case 'pointer': {
      const at = heldMenusRef(state, PLACE, input.part, input.item)
      return toHeldMenus(
        impl.menu,
        PLACE,
        state,
        { item: at?.item ?? null, part: at?.part ?? null, phase: input.phase, type: 'pointer' },
        [],
      )
    }
    case 'edited':
    case 'composing':
    case 'textSelected': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Tells the parts that follow others what changed in what they follow, until nothing more changes: windowing tracks
 * the active item and draws around the ranks in view, and range selection reads the items drawn
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {readonly GridEffect[]} out - Effects so far
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after
 */
function follow(impl, state, out) {
  const { told } = state
  const active = navigation.active(state.navigation)
  /** @type {readonly ItemId[]} */
  const tracked = active === null ? [] : [active]
  if (tracked.length !== told.tracked.length || (tracked[0] ?? null) !== (told.tracked[0] ?? null)) {
    const [next, made] = toWindowing(
      impl,
      { ...state, told: { ...told, tracked } },
      { items: tracked, type: 'track' },
      out,
    )
    return follow(impl, next, made)
  }
  const ranks = visibleRanks.ranks(state.ranks)
  if (ranks.from !== told.ranks.from || ranks.to !== told.ranks.to) {
    const [next, made] = toWindowing(impl, { ...state, told: { ...told, ranks } }, { ...ranks, type: 'inView' }, out)
    return follow(impl, next, made)
  }
  const drawn = windowing.drawn(state.windowing).map((one) => one.item)
  if (drawn.length !== told.drawn.length || drawn.some((item, at) => item !== (told.drawn[at] ?? null))) {
    const [next, made] = toRangeSelection(
      impl,
      { ...state, told: { ...told, drawn } },
      { items: drawn, type: 'drawn' },
      out,
    )
    return follow(impl, next, made)
  }
  return [state, out]
}

/** The grid's wiring */
const WIRING = { commanded, navigate, ready }

/**
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {GridInput<C, M>} input - An input
 * @returns {Result<GridState<C, M, L>, GridEffect>} The state after, and what leaves the grid
 */
function step(impl, state, input) {
  /** @type {GridWiring<C, M, L>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [followed, told] = follow(impl, next, out)
  const [drained, made] = drain(w, impl, followed, told)
  // Once the commands that waited have all taken effect, typeahead is told the time it was held back from.
  if (next.waiting.length > 0 && drained.waiting.length === 0) {
    const [timed, more] = toTypeahead(w, impl, drained, { now: drained.now, type: 'time' }, made)
    return follow(impl, timed, more)
  }
  return follow(impl, drained, made)
}

/**
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridParams<C, M>} params - What it starts from
 * @returns {Result<GridState<C, M, L>, GridEffect>} The first state
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: params.count, end: params.end, start: params.start })
  const [menu] = menuInit(impl.menu, menuParamsOf(params, { menus: params.menus, owner: null }))
  /** @type {GridState<C, M, L>} */
  const state = {
    actions: params.actions,
    anchor: null,
    cell: 0,
    chosen: optimistic.init({ last: 0 })[0],
    columnWidth: params.columnWidth,
    count: params.count,
    end: params.end,
    focus: null,
    follows: [],
    last: 0,
    layout: params.layout,
    menu,
    multiple: params.multiple,
    navigation: navigation.init({ active: params.active })[0],
    now: 0,
    ranks,
    routes: [],
    runs: [],
    selected: params.selected,
    selection: rangeSelection.init({ intervals: params.selected })[0],
    shown: params.collection,
    start: params.start,
    told: { drawn: [], ranks: { from: 0, to: 0 }, tracked: [] },
    typeahead: typeahead.init({ pause: params.pause })[0],
    waiting: [],
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  const laid = { ...state, layout: laidFor(state) }
  /** @type {Result<GridState<C, M, L>, GridEffect>} */
  const initial = [laid, []]
  const [ranked, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  return follow(impl, ranked, out)
}

/**
 * @template C, M
 * @param {GridParams<C, M>} params - The grid's parameters
 * @param {HeldMenus<M>} collection - The menus, and the item whose menu is the first
 * @returns {MenuParams<HeldMenus<M>>} The menus' parameters
 */
function menuParamsOf(params, collection) {
  return heldMenuParams(collection, params.checked, params.direction, params.pause)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {string | null} Why the latest move or drawing failed, until the next; `null` if neither did
 */
function failed(state) {
  return navigation.failed(state.navigation) ?? windowing.failed(state.windowing)
}

/**
 * An item's own cell, and its actions cell where it has one (cellsIn). Columns count every item as having one where
 * the grid offers actions, so a cell's `aria-colindex` doesn't depend on its neighbors' menus
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {Placed} placed - A drawn item and its rank
 * @param {readonly Content[]} popups - The menus shown, which the actions cell of the item whose menu they are holds
 * @returns {readonly Content[]} Its cells' parts
 */
function cellsFor(impl, state, placed, popups) {
  const { item, rank } = placed
  const active = item === navigation.active(state.navigation)
  const disabled = impl.disabled(state.shown, item)
  const selected = rangeSelection.isSelected(state.selection, item)
  const column = (rank % columnsOf(state.layout)) * cellsOf(state) + 1
  const cell = cellAt(impl, state)
  /** @type {Part} */
  const own = {
    ...part(CELL, 'cell', item),
    aria: { colindex: column, disabled: disabled ? true : null, selected },
    content: [{ collection: ITEMS, item }],
    role: 'gridcell',
    states: { active: active && cell === 0, disabled, selected },
  }
  if (cellsIn(impl, state, item) === 1 || state.actions === null) {
    return [{ part: own }]
  }
  const open = heldMenuShown(state) === item
  const actions = actionsCell({
    active: active && cell === 1,
    column: (column + 1) | 0,
    disabled,
    item,
    label: state.actions,
    open,
    popups: open ? popups : [],
  })
  return [{ part: own }, { part: actions }]
}

/**
 * The rows drawn, each holding the cells of its items drawn, placed where the layout puts its first
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {readonly Content[]} popups - The menus shown
 * @returns {readonly Content[]} Their parts
 */
function rowParts(impl, state, popups) {
  const placed = windowing.drawn(state.windowing)
  return placed
    .filter((one, /** @type {i53} */ at) => at === 0 || rowOf(state, placed[at - 1] ?? null) !== rowOf(state, one))
    .map((first) => ({ part: rowPart(impl, state, placed, first, popups) }))
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @param {Placed | null} placed - A drawn item
 * @returns {number} The row it is in (-1: none)
 */
function rowOf(state, placed) {
  return placed === null ? -1 : Math.floor(placed.rank / columnsOf(state.layout))
}

/**
 * A row drawn, holding the cells of its items drawn, placed where the layout puts its first
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {readonly Placed[]} placed - The items drawn
 * @param {Placed} first - The first of them in the row
 * @param {readonly Content[]} popups - The menus shown
 * @returns {Part} The row's part
 */
function rowPart(impl, state, placed, first, popups) {
  const row = rowOf(state, first)
  return {
    ...part(ROW, 'row', first.item),
    aria: { rowindex: row + 1 },
    content: placed
      .filter((other) => rowOf(state, other) === row)
      .flatMap((member) => cellsFor(impl, state, member, popups)),
    geometry: { rect: impl.layout.place(state.layout, first.rank), span: null, translate: null },
    role: 'row',
  }
}

/**
 * The view: the grid, which has focus while it is focused and names the active cell as its active descendant,
 * holding a part as tall as every row together and the rows drawn; the menus shown are held by the actions cell of
 * the item whose menu they are, as a `grid` may own only rows, and have focus while they take it
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} impl - The implementations
 * @param {GridState<C, M, L>} state - The state
 * @param {GridParams<C, M>} params - What it started from: its label
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const shown = current !== null && windowing.drawn(state.windowing).some((one) => one.item === current)
  /** @type {Ref | null} */
  const activeRef = shown ? { item: current, part: cellAt(impl, state) > 0 ? ACTIONS : CELL } : null
  const columns = columnsOf(state.layout)
  const menus = heldMenuView(impl.menu, state, PLACE, menuParamsOf(params, state.menu.collection))
  /** @type {Part} */
  const sizer = {
    ...part('sizer', 'sizer', null),
    geometry: {
      rect: { height: impl.layout.extent(state.layout, state.count).height, width: 0, x: 0, y: 0 },
      span: null,
      translate: null,
    },
    role: 'none',
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'grid', null),
    aria: {
      activedescendant: activeRef,
      busy: windowing.asking(state.windowing) ? true : null,
      colcount: columns * cellsOf(state),
      label: params.label,
      multiselectable: state.multiple,
      rowcount: Math.ceil(state.count / columns),
    },
    content: [{ part: sizer }, ...rowParts(impl, state, menus.popups)],
    role: 'grid',
    states: { failed: failed(state) !== null, multiselectable: state.multiple, typing: typing(state) },
    tabindex: 0,
  }
  return { focus: menus.focus ?? state.focus, reveal: menus.reveal ?? activeRef, root }
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {ItemId | null} The active item
 */
function activeItem(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {readonly Interval[]} The selection as it shows, latest interval last
 */
function selectionOf(state) {
  return rangeSelection.intervals(state.selection)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @param {ItemId} item - An item
 * @returns {boolean | null} Whether it is selected; `null` while the comparisons that tell are missing
 */
function isSelected(state, item) {
  return rangeSelection.isSelected(state.selection, item)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {readonly Placed[]} The items drawn, with their ranks
 */
function drawnItems(state) {
  return windowing.drawn(state.windowing)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {boolean} Whether text is being typed for typeahead, as of the time last told
 */
function typingNow(state) {
  return typing(state)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {readonly ItemId[]} The menus' items checked, as they show
 */
function checkedItems(state) {
  return selection.selected(state.menu.selection)
}

/**
 * @template C, M, L
 * @param {GridState<C, M, L>} state - The state
 * @returns {ItemId | null} The item whose menu is shown, if one is
 */
function menuShown(state) {
  return heldMenuShown(state)
}

/**
 * A grid wired with implementations
 * @template C, M, L
 * @typedef {Readonly<{
 *   init: (params: GridParams<C, M>) => Result<GridState<C, M, L>, GridEffect>,
 *   step: (state: GridState<C, M, L>, input: GridInput<C, M>) => Result<GridState<C, M, L>, GridEffect>,
 *   view: (state: GridState<C, M, L>, params: GridParams<C, M>) => View,
 *   active: (state: GridState<C, M, L>) => ItemId | null,
 *   cell: (state: GridState<C, M, L>) => i32,
 *   drawn: (state: GridState<C, M, L>) => readonly Placed[],
 *   failed: (state: GridState<C, M, L>) => string | null,
 *   isSelected: (state: GridState<C, M, L>, item: ItemId) => boolean | null,
 *   selection: (state: GridState<C, M, L>) => readonly Interval[],
 *   typing: (state: GridState<C, M, L>) => boolean,
 *   checked: (state: GridState<C, M, L>) => readonly ItemId[],
 *   menuShown: (state: GridState<C, M, L>) => ItemId | null,
 * }>} Grid
 */

/**
 * The layout grid, wired with its implementations
 * @template C, M, L
 * @param {GridImplementations<C, M, L>} implementations - How each question is answered in place (`null`: it leaves the
 *   widget), the layout, and the `apply` of the selection
 * @returns {Grid<C, M, L>} The widget
 */
function grid(implementations) {
  return {
    active: activeItem,
    cell: (state) => cellAt(implementations, state),
    checked: checkedItems,
    drawn: drawnItems,
    failed,
    init: (params) => init(implementations, params),
    isSelected,
    menuShown,
    selection: selectionOf,
    step: (state, input) => step(implementations, state, input),
    typing: typingNow,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { grid }
