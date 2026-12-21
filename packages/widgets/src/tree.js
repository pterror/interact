/**
 * The tree view of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/treeview/), drawn as the full
 * listbox's windowed rows: the nodes shown (the top level's, and the children of each branch open, in reading order)
 * are rows of a layout, and only those near the view are drawn, each `treeitem` carrying its level, its place among
 * its siblings and whether it is open, as ARIA has a tree whose nodes aren't all in the DOM. A branch's children are
 * read a page at a time after a cursor (behavior's cursor-pages.js), when it is first shown open and again as its last
 * child read comes into view, and held (tree-cache.js); closing a branch that holds the active node makes the branch
 * active first (collapse.js). The nodes open and the nodes selected (one at most, or any number) are optimistic values
 * the app settles.
 *
 * With `columns`, it is the APG's treegrid (https://www.w3.org/WAI/ARIA/apg/patterns/treegrid/) instead: each node a
 * `row` of `gridcell`s, one per column, each cell's content the host's drawing of the node in the collection the column
 * names. Focus is on a row (`cell` -1) or on one of its cells, and the arrows, Home and End move by the APG's treegrid
 * table: Right and Left go into and out of the cells, and open and close a branch from its row.
 *
 * This file is the wiring: which part each input goes to, which parts follow which, and the view. Navigation,
 * typeahead and windowing are the listbox's wirings (listbox-navigation.js, listbox-typeahead.js,
 * listbox-windowing.js) over the nodes shown, indexed (behavior's indexed-items.js) each time they change. Every
 * implementation is a parameter (`tree(implementations)`): one given answers its questions in place, and one `null`
 * lets them out, under an id unique among the questions the widget has out. Commands are the tree's moves
 * (`TreeCommand`); which input makes which is the bindings' (tree-bindings.js), and nothing here names a key.
 */

import { collapse } from '@pterror/interact-behavior/collapse'
import { cursorPages } from '@pterror/interact-behavior/cursor-pages'
import { indexOptions } from '@pterror/interact-behavior/indexed-items'
import { navigation } from '@pterror/interact-behavior/navigation'
import { optimistic } from '@pterror/interact-behavior/optimistic'
import { selection } from '@pterror/interact-behavior/selection'
import { treeCache } from '@pterror/interact-behavior/tree-cache'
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
import { LISTBOX_START, groupedExtent, groupedPlace, measuredFrom, groupedRow } from './listbox-groups.js'
import { navigationReady, navigationReply, toNavigation } from './listbox-navigation.js'
import { selectionSettled, selectionShown, toSelection } from './listbox-selection.js'
import { toTypeahead, typeaheadReady, typeaheadReply, typing } from './listbox-typeahead.js'
import { pageOf, ranksEffect, ranksReply, toRanks, toWindowing, windowingReply } from './listbox-windowing.js'
import { menuInit } from './menu.js'
import { route, taken } from './routes.js'

/** @import { CollapseEffect, CollapseInput, CollapseState } from '@pterror/interact-behavior/collapse' */
/**
 * @import { Cursor, CursorPagesEffect, CursorPagesInput, CursorPagesState, Page } from '@pterror/interact-behavior/cursor-pages'
 */
/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { NavigationEffect, NavigationInput, NavigationState } from '@pterror/interact-behavior/navigation' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/** @import { SelectionInput, SelectionState, SetOp } from '@pterror/interact-behavior/selection' */
/** @import { BranchOf, Pages } from '@pterror/interact-behavior/nested-children' */
/** @import { Contains, TreeCacheState, TreeNode } from '@pterror/interact-behavior/tree-cache' */
/** @import { TypeaheadState } from '@pterror/interact-behavior/typeahead' */
/** @import { Content, ItemId, Part, Rect, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { VisibleRanksState } from '@pterror/interact-behavior/visible-ranks' */
/** @import { ItemsAtValue, LocateValue, Placed, WindowingState } from '@pterror/interact-behavior/windowing' */
/** @import { HeldMenuCommand, HeldMenuEffect, HeldMenus, HeldPlace } from './held-menus.js' */
/** @import { MenuImplementations, MenuParams, MenuState } from './menu.js' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Run } from './listbox-groups.js' */
/** @import { SelectionChangeEffect } from './listbox-selection.js' */
/** @import { TypeaheadOut } from './listbox-typeahead.js' */
/** @import { Layout, Ranks, WindowingOut } from './listbox-windowing.js' */
/** @import { PointerInput } from './run-with-bindings.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a tree over the app's data `C`, laid out by data `L`, is wired with; `null` lets that question
 * leave the widget, for the host to answer. `children` reads a branch's children (`null`: the top level's) a page at a
 * time, from a cursor (`null`: the first page), at most `count` pages at once. `contains` says whether an item is
 * under a branch, over the nodes held. `neighbor`, `find`, `itemsAt` and `locate` answer over the nodes shown,
 * indexed in reading order. `applySelection` and `applyExpansion` are the `apply` of the nodes selected and the nodes
 * open. `menu` is the menus' over the app's menus `M` (each menu a collection `N`), whose first menu is the one a
 * treegrid's actions cell opens
 * @template C, L, M, N
 * @typedef {Readonly<{
 *   children: Pages<BranchOf<C>, TreeNode> | null,
 *   contains: Contains<TreeCacheState> | null,
 *   neighbor: ((shown: IndexedItems, from: ItemId | null, by: i32) => ItemId | null) | null,
 *   find: ((shown: IndexedItems, prefix: string, from: ItemId | null, next: boolean) => ItemId | null) | null,
 *   itemsAt: ((shown: IndexedItems, from: i53, to: i53) => readonly ItemId[]) | null,
 *   locate: ((shown: IndexedItems, item: ItemId) => i53 | null) | null,
 *   layout: Layout<L>,
 *   applySelection: (items: readonly ItemId[], op: SetOp) => readonly ItemId[],
 *   applyExpansion: (items: readonly ItemId[], op: SetOp) => readonly ItemId[],
 *   menu: MenuImplementations<HeldMenus<M>, N>,
 * }>} TreeImplementations
 */

/**
 * What a tree starts from. `collection` is the app's data its children are read from in place; `selected` and
 * `expanded` the app's nodes selected and open; `active` the node active at first; `multiple` whether any number of
 * nodes can be selected (one at most otherwise). `layout` is the layout's data; `start`, `end` and `width` the pixels
 * in view along the tree and its width, until the renderer measures them; `overscan` how many screens to draw beyond
 * the view each way; `pause` how long typed text is kept (on the clock of the inputs' `now`). `label` is the tree's
 * accessible name, if it has no visible one. `columns` names the collection each column's cells draw the nodes from,
 * in order: with none it is a tree, with any a treegrid; `columnHeaders` a treegrid's column headers' text, by column
 * (none: it has no header row); `actions` the text of a treegrid's actions cell, after its columns' (`null`: it has
 * none, and a tree never has one), a menu button opening the node's submenu of `menus`, the app's menus, with the
 * items `checked` in them; `direction` the writing direction, which the menus' moves into and out of submenus follow
 * (their typeahead keeps typed text for `pause` too). `branchAction` is what Enter does on a branch, its
 * node or row: `toggle` opens or closes it, `activate` tells the app as on any other node (Right and Left still open
 * and close it)
 * @template C, L, M
 * @typedef {Readonly<{
 *   collection: C,
 *   selected: readonly ItemId[],
 *   expanded: readonly ItemId[],
 *   active: ItemId | null,
 *   multiple: boolean,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   overscan: i53,
 *   pause: number,
 *   label: string | null,
 *   columns: readonly string[],
 *   columnHeaders: readonly string[],
 *   actions: string | null,
 *   menus: M,
 *   checked: readonly ItemId[],
 *   direction: 'ltr' | 'rtl',
 *   branchAction: 'toggle' | 'activate',
 * }>} TreeParams
 */

/**
 * The tree's moves, which bindings give it. `next`, `previous`, `first`, `last`, `pageNext` and `pagePrevious` move
 * the active node among the nodes shown; `firstRow` and `lastRow` move it to the ends too. `open` opens the active
 * branch, or, open, moves to its first child; `close` closes it, or moves from any other node to its parent.
 * `activate` opens or closes the active branch (with `branchAction` `toggle`), and selects any other node (in a tree
 * selecting one at most) and tells the app (`action`). In a treegrid with focus on a cell, `next`, `previous`, the pages, `firstRow` and `lastRow` keep
 * the column; `first` and `last` go to the row's first and last cells; `open` moves a cell on, and from a row that is
 * open or no branch into its first cell; `close` moves a cell back, from the first cell to the row; `activate` tells
 * the app the cell's node and column (`action`), and on the actions cell opens the node's menu or closes it. A press
 * on a cell focuses it; `pickActions` makes the command's node active, on its actions cell, and opens its menu or
 * closes it. `toggle` selects or unselects the active
 * node; `toggleOpen` opens or closes the command's node, or the active one. `pick` makes the command's node active and
 * toggles it; `extendPick` makes it active and selects from the anchor (the node last toggled) to it. `extendNext` and
 * `extendPrevious` move the active node and toggle the node moved to; `extendToActive` selects from the anchor to the
 * active node; `extendFirst` and `extendLast` select from the active node to an end and move there; `selectAll`
 * selects every node shown. `expandSiblings` opens every branch beside the active node. `type` types the command's
 * text for typeahead; `cancel` calls off the moves and typing under way; `retry` asks again what failed.
 * `toggleMoved` is how `extendNext` and `extendPrevious` go on once their move lands: it toggles the active node
 * unless it is still the command's. The moves of the menu shown go to the menus; while it is shown the tree's own do
 * nothing, as focus is in the menu and a key its bindings leave reaches the tree's, but for `pickActions`, a press on
 * an actions cell, which closes the menu on its own cell and opens another's.
 *
 * Commands take effect in the order they are given, whenever answers come: one that reads the active node waits while
 * a move, a find or a close is out, and every command after it waits behind it
 * @typedef {'next'
 *   | 'previous'
 *   | 'first'
 *   | 'last'
 *   | 'firstRow'
 *   | 'lastRow'
 *   | 'pageNext'
 *   | 'pagePrevious'
 *   | 'open'
 *   | 'close'
 *   | 'activate'
 *   | 'toggle'
 *   | 'toggleOpen'
 *   | 'pick'
 *   | 'extendPick'
 *   | 'extendNext'
 *   | 'extendPrevious'
 *   | 'extendToActive'
 *   | 'extendFirst'
 *   | 'extendLast'
 *   | 'selectAll'
 *   | 'expandSiblings'
 *   | 'type'
 *   | 'cancel'
 *   | 'retry'
 *   | 'toggleMoved'
 *   | 'pickActions'
 *   | HeldMenuCommand} TreeCommand
 */

/**
 * What an answer to a question the tree let out holds, by the question: a `children` question's pages, a `contains`
 * question's verdict, a `neighbor`'s or `find`'s item, an `itemsAt`'s items, a `locate`'s rank, a `ranksIn`'s ranks
 * @typedef {readonly Page<TreeNode>[] | boolean | ItemId | null | ItemsAtValue | LocateValue | Ranks} AnswerValue
 */

/**
 * The tree's input: a command; pointer input (which the tree leaves to its bindings, but for the part a press goes
 * down on, which says which cell a press focuses, and a press outside or on an actions cell, for the menus); the
 * renderer's facts; the time;
 * the app's values when they change (its data, the nodes selected, the nodes open, the menus' items checked); a change settled, by the value it
 * changed and its id; new parameters; `stop`, which gives up every question out; text input, which the tree has none
 * of; and replies
 * @template C, L, M
 * @typedef {CommandInput<TreeCommand>
 *   | PointerInput
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'collection', collection: C }>
 *   | Readonly<{ type: 'selected', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'expanded', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'checked', items: readonly ItemId[] }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: 'selection' | 'expanded' | 'checked', id: i53 }>
 *   | Readonly<{ type: 'params', params: TreeParams<C, L, M> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Readonly<{ type: 'edited' | 'composing' | 'textSelected' }>
 *   | Reply<AnswerValue>} TreeInput
 */

/**
 * The children of `branch` (`null`: the top level), a page at a time, from `from` (`null`: the first page), at most
 * `count` pages
 * @typedef {Readonly<{ question: 'children', id: i53, branch: ItemId | null, from: Cursor | null, count: i53 }>}
 *   ChildrenQuestion
 */

/**
 * Whether `item` is under `branch`, at any depth
 * @typedef {Readonly<{ question: 'contains', id: i53, branch: ItemId, item: ItemId }>} ContainsQuestion
 */

/**
 * A change to the nodes open, for the app, with its id
 * @typedef {Readonly<{ type: 'change', value: 'expanded', id: i53, op: SetOp }>} ExpansionChangeEffect
 */

/**
 * What leaves the tree: the questions it lets out and their cancels (ids are the tree's), the changes to the nodes
 * selected and open, typeahead's timer, a node activated (in a treegrid, from a cell: with the cell's column), and
 * announcements, by message id (tree-messages.js words them); and the menus' (held-menus.js): their changes to the
 * items checked, and an item of a node's menu activated (`menuAction`)
 * @typedef {NavigationEffect
 *   | TypeaheadOut
 *   | WindowingOut
 *   | ChildrenQuestion
 *   | ContainsQuestion
 *   | Readonly<{ cancel: i53 }>
 *   | SelectionChangeEffect
 *   | ExpansionChangeEffect
 *   | Readonly<{ type: 'action', item: ItemId }>
 *   | Readonly<{ type: 'action', item: ItemId, column: string }>
 *   | HeldMenuEffect
 *   | Readonly<{ type: 'announce', message: 'selectedAll', values: Readonly<{ count: i53 }> }>} TreeEffect
 */

/**
 * A node shown: its item, label and whether it is disabled, whether it is a branch and open, its level (1 at the top),
 * its place among its siblings read and how many they are (-1 while more are to be read), its parent (`null`: the
 * top level), whether it is its branch's last child read with more to read (`tail`), and whether it is a branch open
 * with none of its children read and more to read (`bare`)
 * @typedef {Readonly<{
 *   item: ItemId,
 *   label: string,
 *   disabled: boolean,
 *   branch: boolean,
 *   open: boolean,
 *   level: i32,
 *   posinset: i53,
 *   setsize: i53,
 *   parent: ItemId | null,
 *   tail: boolean,
 *   bare: boolean,
 * }>} Row
 */

/**
 * A branch whose children have been asked for, and the reading of them
 * @typedef {Readonly<{ branch: ItemId, pages: CursorPagesState<TreeNode> }>} Branch
 */

/**
 * A read let out: the id it left under, the branch it reads (`null`: the top level), and its id in that branch's
 * reading
 * @typedef {Readonly<{ id: i53, branch: ItemId | null, inner: i53 }>} Reading
 */

/**
 * What the parts that follow others were last told: the items windowing tracks, and the ranks in view it draws around
 * @typedef {Readonly<{ tracked: readonly ItemId[], ranks: Ranks }>} Told
 */

/**
 * Each module's state by field: navigation, typeahead, visible ranks and windowing; the selection, its changes not
 * settled and the app's; the nodes open, the same; collapse; the nodes held, and the reading of the top level and of
 * each branch, by its text, with the branches read in the order first asked for; the reads let out. Then the app's data, the nodes shown as rows and indexed, how many, the
 * layout's data and the pixels in view, whether any number of nodes can be selected, the anchor of a range, the
 * commands waiting, focus, the time last told, the questions let out, and what the following parts were last told.
 * Then a treegrid's columns, the active node's cell (-1: its row; one past the columns: its actions cell), and the cell
 * a press last went down on (-1: none); the actions cell's text; what Enter does on a branch; and the menus' state
 * @template C, L, M, N
 * @typedef {Readonly<{
 *   navigation: NavigationState,
 *   typeahead: TypeaheadState,
 *   ranks: VisibleRanksState,
 *   windowing: WindowingState,
 *   selection: SelectionState,
 *   chosen: OptimisticState<SetOp>,
 *   selected: readonly ItemId[],
 *   expansion: SelectionState,
 *   opened: OptimisticState<SetOp>,
 *   expanded: readonly ItemId[],
 *   collapse: CollapseState,
 *   cache: TreeCacheState,
 *   top: CursorPagesState<TreeNode>,
 *   branches: Readonly<Record<string, readonly Branch[]>>,
 *   held: readonly ItemId[],
 *   reading: readonly Reading[],
 *   collection: C,
 *   rows: readonly Row[],
 *   shown: IndexedItems,
 *   runs: readonly Run[],
 *   count: i53,
 *   layout: L,
 *   start: number,
 *   end: number,
 *   width: number,
 *   multiple: boolean,
 *   anchor: ItemId | null,
 *   waiting: readonly CommandInput<TreeCommand>[],
 *   focus: Ref | null,
 *   now: number,
 *   routes: readonly Route[],
 *   last: i53,
 *   told: Told,
 *   columns: readonly string[],
 *   actions: string | null,
 *   branchAction: 'toggle' | 'activate',
 *   cell: i32,
 *   pressed: i32,
 *   menu: MenuState<HeldMenus<M>, N>,
 * }>} TreeState
 */

/**
 * The tree's wiring: where its parts hand on
 * @template C, L, M, N
 * @typedef {Readonly<{
 *   navigate(
 *     w: TreeWiring<C, L, M, N>,
 *     impl: TreeImplementations<C, L, M, N>,
 *     state: TreeState<C, L, M, N>,
 *     input: NavigationInput,
 *     out: readonly TreeEffect[],
 *   ): Result<TreeState<C, L, M, N>, TreeEffect>,
 *   ready(state: TreeState<C, L, M, N>, input: CommandInput<TreeCommand>): boolean,
 *   commanded(
 *     w: TreeWiring<C, L, M, N>,
 *     impl: TreeImplementations<C, L, M, N>,
 *     state: TreeState<C, L, M, N>,
 *     input: CommandInput<TreeCommand>,
 *   ): Result<TreeState<C, L, M, N>, TreeEffect>,
 * }>} TreeWiring
 */

/** The id of the root part, which is the tree */
const ROOT = 'tree'
/** The id of the nodes, one drawn per item */
const ITEM = 'treeitem'
/** The id of a treegrid's nodes, one row drawn per item */
const ROW = 'row'
/** What a treegrid's cell's id starts with, its column's name following */
const CELL = 'cell-'
/** The prefix of a treegrid's column headers' ids, before the column's collection */
const HEADER = 'header-'
/** The id of the column header over a treegrid's actions cells, which no column's header can have */
const ACTIONS_HEADER = 'actions-header'
/**
 * A treegrid's menu buttons are its actions cells; the treegrid, whose active descendant an actions cell is, takes
 * focus back from a menu
 * @type {HeldPlace}
 */
const PLACE = { home: ROOT, owned: true, owner: ACTIONS }
/** The id of a treegrid's row group of its header row, which takes the layout's first row, and the one of its nodes */
const HEAD = 'head'
const BODY = 'body'
/** The collection the host draws nodes' content from */
const ITEMS = 'items'
/** The parts that ask collapse's and the branches' readings' questions, in the routes */
const COLLAPSE = 'collapse'
const CHILDREN = 'children'

/** @type {readonly Row[]} */
const NO_ROWS = []

/**
 * @param {IndexedItems} shown - The nodes shown, indexed
 * @param {ItemId} item - An item
 * @returns {i53} Its rank among them, or -1 if it isn't shown
 */
function rankIn(shown, item) {
  const { items, ranks } = shown
  /** @type {i53} */
  const at = Object.hasOwn(ranks, item) ? (ranks[item] ?? -1) : -1
  return at === -1 || (items[at] ?? null) === item ? at : items.indexOf(item)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} item - An item
 * @returns {Row | null} Its row, if it is shown
 */
function rowOf(state, item) {
  if (item === null) {
    return null
  }
  const at = rankIn(state.shown, item)
  return at === -1 ? null : (state.rows[at] ?? null)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @returns {CursorPagesState<TreeNode> | null} The reading of its children, if they have been asked for
 */
function pagesOf(state, branch) {
  if (branch === null) {
    return state.top
  }
  const text = String(branch)
  const { branches } = state
  const all = Object.hasOwn(branches, text) ? (branches[text] ?? []) : []
  const found = all.find((one) => one.branch === branch) ?? null
  return found === null ? null : found.pages
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @param {CursorPagesState<TreeNode>} pages - The reading of its children
 * @returns {TreeState<C, L, M, N>} The state with it
 */
function withPages(state, branch, pages) {
  if (branch === null) {
    return { ...state, top: pages }
  }
  const text = String(branch)
  const { branches } = state
  const all = Object.hasOwn(branches, text) ? (branches[text] ?? []) : []
  const others = all.filter((one) => one.branch !== branch)
  return {
    ...state,
    branches: { ...branches, [text]: [...others, { branch, pages }] },
    held: others.length === all.length ? [...state.held, branch] : state.held,
  }
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId} item - An item
 * @returns {boolean} Whether it shows open
 */
function isOpen(state, item) {
  return selection.isSelected(state.expansion, item)
}

/**
 * The rows of a branch's children shown, in reading order, each followed by its own children's while it is open. A
 * node is an item once in the tree; one read again under itself, as a host's data may have it, is left out there, so
 * the rows end
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - The branch, or `null` for the top level
 * @param {readonly ItemId[]} path - The branch and those it is under, from the top: none for the top level
 * @returns {readonly Row[]} The rows
 */
function rowsUnder(state, branch, path) {
  const pages = pagesOf(state, branch)
  if (pages === null) {
    return NO_ROWS
  }
  const nodes = cursorPages.items(pages).filter((node) => !path.includes(node.item))
  const more = !cursorPages.ended(pages)
  const level = (path.length + 1) | 0
  const lastAt = nodes.length - 1
  return nodes.flatMap((node, /** @type {i53} */ at) => {
    const open = node.branch && isOpen(state, node.item)
    const own = open ? pagesOf(state, node.item) : null
    /** @type {Row} */
    const row = {
      bare: open && (own === null || (!cursorPages.ended(own) && cursorPages.items(own).length === 0)),
      branch: node.branch,
      disabled: node.disabled,
      item: node.item,
      label: node.label,
      level,
      open,
      parent: branch,
      posinset: at + 1,
      setsize: more ? -1 : nodes.length,
      tail: more && at === lastAt,
    }
    return open ? [row, ...rowsUnder(state, node.item, [...path, node.item])] : [row]
  })
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId} item - An item
 * @returns {ItemId | null} The nearest of it and its ancestors held that is shown, if any
 */
function shownAncestor(state, item) {
  /** @type {ItemId | null} */
  let at = item
  /** @type {i53} */
  let left = state.rows.length + 1
  while (at !== null && left > 0) {
    if (rankIn(state.shown, at) !== -1) {
      return at
    }
    at = treeCache.parent(state.cache, at)
    left -= 1
  }
  return null
}

/**
 * The nodes shown may have changed (a branch read, opened or closed): they are laid out as rows again, windowing asks
 * again, and an active node no longer shown gives way to its nearest ancestor shown
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function rowsChanged(w, impl, state, out) {
  const rows = rowsUnder(state, null, [])
  const shown = indexOptions(rows.map((row) => ({ disabled: row.disabled, id: row.item, label: row.label })))
  const laid = { ...state, count: rows.length, rows, shown }
  const [counted, made] = toRanks(impl, laid, { count: rows.length, type: 'count' }, out)
  const [windowed, asked] = toWindowing(impl, counted, { type: 'changed' }, made)
  const active = navigation.active(windowed.navigation)
  if (active === null || rankIn(shown, active) !== -1 || navigation.moving(windowed.navigation)) {
    return [windowed, asked]
  }
  const nearest = shownAncestor(windowed, active)
  return nearest === null ? [windowed, asked] : w.navigate(w, impl, windowed, { item: nearest, type: 'toItem' }, asked)
}

/**
 * @param {readonly TreeNode[]} one - Nodes
 * @param {readonly TreeNode[]} other - Nodes
 * @returns {boolean} Whether they say the same of the same items, in the same order
 */
function sameNodes(one, other) {
  return (
    one.length === other.length &&
    one.every((node, at) => {
      const was = other[at] ?? null
      return (
        was !== null &&
        was.item === node.item &&
        was.label === node.label &&
        was.branch === node.branch &&
        was.disabled === node.disabled
      )
    })
  )
}

/**
 * Hands a branch's reading an input: its questions are answered in place or let out, and what it holds goes to the
 * nodes held, and so to the rows
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - The branch, or `null` for the top level
 * @param {CursorPagesInput<TreeNode>} input - The input
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function toPages(w, impl, state, branch, input, out) {
  /** @type {CursorPagesState<TreeNode>} */
  const fresh = cursorPages.init({ last: 0 })[0]
  const before = pagesOf(state, branch) ?? fresh
  const [pages, effects] = cursorPages.step(before, input)
  const nodes = cursorPages.items(pages)
  const kept = withPages(state, branch, pages)
  const [shown, made] =
    sameNodes(nodes, cursorPages.items(before)) && cursorPages.ended(pages) === cursorPages.ended(before)
      ? [kept, out]
      : rowsChanged(
          w,
          impl,
          { ...kept, cache: treeCache.step(state.cache, { node: branch, nodes, type: 'children' })[0] },
          out,
        )
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const initial = [shown, made]
  return effects.reduce((handled, effect) => pagesEffect(w, impl, handled[0], branch, effect, handled[1]), initial)
}

/**
 * A branch's reading's effect: a question is answered in place or let out, a cancel reaches the host for one let out
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - The branch read
 * @param {CursorPagesEffect} effect - The effect
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function pagesEffect(w, impl, state, branch, effect, out) {
  if ('cancel' in effect) {
    const found = state.reading.find((one) => one.branch === branch && one.inner === effect.cancel) ?? null
    if (found === null) {
      return [state, out]
    }
    return [
      {
        ...state,
        reading: state.reading.filter((one) => one.id !== found.id),
        routes: state.routes.filter((one) => one.id !== found.id),
      },
      [...out, { cancel: found.id }],
    ]
  }
  const local = impl.children
  if (local !== null) {
    const value = local({ branch, collection: state.collection }, effect.from, effect.count)
    return toPages(w, impl, state, branch, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, CHILDREN, effect.id)
  return [
    { ...routed, reading: [...routed.reading, { branch, id, inner: effect.id }] },
    [...out, { branch, count: effect.count, from: effect.from, id, question: 'children' }],
  ]
}

/**
 * Hands collapse an input: Contains is answered in place or let out, and what it makes changes the nodes open and the
 * active node
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {CollapseInput} input - The input
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function toCollapse(w, impl, state, input, out) {
  const [next, effects] = collapse.step(state.collapse, input)
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const initial = [{ ...state, collapse: next }, out]
  return effects.reduce((handled, effect) => collapseEffect(w, impl, handled[0], effect, handled[1]), initial)
}

/**
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {CollapseEffect} effect - A collapse effect
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function collapseEffect(w, impl, state, effect, out) {
  if ('cancel' in effect) {
    const found = state.routes.find((one) => one.module === COLLAPSE && one.inner === effect.cancel) ?? null
    return found === null
      ? [state, out]
      : [{ ...state, routes: state.routes.filter((one) => one.id !== found.id) }, [...out, { cancel: found.id }]]
  }
  if ('question' in effect) {
    const local = impl.contains
    if (local !== null) {
      const value = local(state.cache, effect.branch, effect.item)
      return toCollapse(w, impl, state, { answer: effect.id, more: false, value }, out)
    }
    const [routed, id] = route(state, COLLAPSE, effect.id)
    return [routed, [...out, { ...effect, id }]]
  }
  if (effect.type === 'activate') {
    return w.navigate(w, impl, state, { item: effect.item, type: 'toItem' }, out)
  }
  const open = isOpen(state, effect.branch)
  if (open === (effect.type === 'opened')) {
    return [state, out]
  }
  return toExpansion(w, impl, state, { item: effect.branch, type: 'toggle' }, out)
}

/**
 * Hands the nodes open an input: each change it makes becomes optimistic and goes to the app, and the rows follow
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {SelectionInput} input - The input
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function toExpansion(w, impl, state, input, out) {
  const [next, effects] = selection.step(state.expansion, input)
  const [opened, made] = expansionChanges(
    state.opened,
    effects.map((effect) => effect.op),
    [],
  )
  return rowsChanged(w, impl, { ...state, expansion: next, opened }, [...out, ...made])
}

/**
 * The changes to the nodes open become optimistic, in order
 * @param {OptimisticState<SetOp>} opened - The changes not yet settled
 * @param {readonly SetOp[]} ops - The changes made
 * @param {readonly ExpansionChangeEffect[]} made - The changes for the app so far
 * @returns {readonly [OptimisticState<SetOp>, readonly ExpansionChangeEffect[]]} The changes not yet settled after,
 *   and every change for the app
 */
function expansionChanges(opened, ops, made) {
  const [op] = ops
  if (op === undefined) {
    return [opened, made]
  }
  const [next, changes] = optimistic.step(opened, { op, type: 'change' })
  /** @type {readonly ExpansionChangeEffect[]} */
  const changed = changes.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'expanded' }))
  return expansionChanges(next, ops.slice(1), [...made, ...changed])
}

/**
 * The nodes open as they show changed (the app's, or a change settled): the expansion is told it, and the rows follow
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function expansionShown(w, impl, state, out) {
  const items = optimistic
    .unsettled(state.opened)
    .reduce((value, change) => impl.applyExpansion(value, change.op), state.expanded)
  const [expansion] = selection.step(state.expansion, { items, type: 'value' })
  return rowsChanged(w, impl, { ...state, expansion }, out)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId} one - A node shown
 * @param {ItemId} other - Another
 * @returns {readonly ItemId[]} The nodes shown from one to the other, either way round, but those disabled
 */
function between(state, one, other) {
  const from = rankIn(state.shown, one)
  const to = rankIn(state.shown, other)
  if (from === -1 || to === -1) {
    return []
  }
  return state.rows.slice(Math.min(from, to), Math.max(from, to) + 1).flatMap((row) => (row.disabled ? [] : [row.item]))
}

/**
 * Selects nodes as well as those selected
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {readonly ItemId[]} items - The nodes to select
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function selectAlso(state, items, out) {
  const now = selection.selected(state.selection)
  const more = items.filter((item) => !selection.isSelected(state.selection, item))
  return toSelection(state, { items: [...now, ...more], type: 'replace' }, out)
}

/**
 * Toggles a node's selection, unless it is disabled; it becomes the anchor
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} item - The node
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function toggled(state, item, out) {
  const row = rowOf(state, item)
  if (item === null || row === null || row.disabled) {
    return [state, out]
  }
  return toSelection({ ...state, anchor: item }, { item, type: 'toggle' }, out)
}

/**
 * Opens a closed branch, or closes an open one
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {Row} row - The branch's row
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function flipped(w, impl, state, row) {
  if (!row.branch) {
    return [state, []]
  }
  /** @type {CollapseInput} */
  const input = row.open
    ? { active: navigation.active(state.navigation), branch: row.item, type: 'close' }
    : { branch: row.item, type: 'open' }
  return toCollapse(w, impl, state, input, [])
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {boolean} Whether focus is on one of the active node's cells, not on a node or row
 */
function onCell(state) {
  return state.cell >= 0 && state.cell < cellsOf(state)
}

/**
 * @param {Readonly<{ columns: readonly string[], actions: string | null }>} state - The columns, and the actions cell's
 *   text
 * @returns {i32} How many cells a row has: one per column, and the actions cell after them where a treegrid has one
 */
function cellsOf(state) {
  return (state.columns.length > 0 && state.actions !== null ? state.columns.length + 1 : state.columns.length) | 0
}

/**
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} item - A node
 * @returns {i32} How many cells its row has: one per column, and the actions cell after them where the treegrid offers
 *   actions and the node's menu has items
 */
function cellsIn(impl, state, item) {
  const offered = item !== null && cellsOf(state) > state.columns.length && heldMenuOffered(impl.menu, state, item)
  return offered ? (state.columns.length + 1) | 0 : state.columns.length | 0
}

/**
 * The active node's cell (-1: its row). A move keeps the cell as it goes to another row, so the cell kept may be an
 * actions cell that row hasn't; then it is the row's last
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {i32} The cell
 */
function cellAt(impl, state) {
  return Math.min(state.cell, cellsIn(impl, state, navigation.active(state.navigation)) - 1) | 0
}

/**
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {boolean} Whether focus is on the active node's actions cell
 */
function onActions(impl, state) {
  return state.columns.length > 0 && cellAt(impl, state) === state.columns.length
}

/**
 * Focus goes to one of the active node's cells, or its row (-1)
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {number} cell - The cell, which it keeps to the row's
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function toCell(impl, state, cell) {
  const cells = cellsIn(impl, state, navigation.active(state.navigation))
  return [{ ...state, cell: Math.max(-1, Math.min(cell, cells - 1)) | 0 }, []]
}

/**
 * @param {readonly string[]} columns - A treegrid's columns
 * @param {string | null} id - A part's id
 * @returns {i32} The column of the cell it is (-1: no cell)
 */
function columnOf(columns, id) {
  return columns.findIndex((name) => `${CELL}${name}` === id) | 0
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {TreeCommand} command - A command
 * @returns {boolean} Whether it moves the active node, which queues in navigation itself; `first` and `last` from a
 *   cell move only within its row
 */
function moves(state, command) {
  return (
    command === 'next' ||
    command === 'previous' ||
    command === 'firstRow' ||
    command === 'lastRow' ||
    command === 'pageNext' ||
    command === 'pagePrevious' ||
    ((command === 'first' || command === 'last') && !onCell(state))
  )
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {CommandInput<TreeCommand>} input - A command
 * @returns {boolean} Whether it can take effect now (`cancel` and `retry` never wait)
 */
function ready(state, input) {
  const { command } = input
  return (
    command === 'cancel' ||
    heldMenuMove(command) !== null ||
    command === 'retry' ||
    (typeaheadReady(state) && navigationReady(state, moves(state, command)) && !collapse.closing(state.collapse))
  )
}

/**
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state, told the command's time
 * @param {CommandInput<TreeCommand>} input - The command
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function timedCommand(w, impl, state, input) {
  const active = navigation.active(state.navigation)
  const row = rowOf(state, active)
  switch (input.command) {
    case 'next':
    case 'previous': {
      return w.navigate(w, impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'first':
    case 'last': {
      if (onCell(state)) {
        return toCell(impl, state, input.command === 'first' ? 0 : cellsOf(state) - 1)
      }
      return w.navigate(w, impl, state, { edge: input.command === 'first' ? 1 : -1, type: 'edge' }, [])
    }
    case 'firstRow':
    case 'lastRow': {
      return w.navigate(w, impl, state, { edge: input.command === 'firstRow' ? 1 : -1, type: 'edge' }, [])
    }
    case 'pageNext':
    case 'pagePrevious': {
      return w.navigate(w, impl, state, { by: pageOf(state, input.command === 'pageNext'), type: 'by' }, [])
    }
    case 'open': {
      if (row !== null && onCell(state)) {
        return toCell(impl, state, cellAt(impl, state) + 1)
      }
      if (row !== null && row.branch && !row.open) {
        return flipped(w, impl, state, row)
      }
      if (row !== null && state.columns.length > 0) {
        return toCell(impl, state, 0)
      }
      if (row === null || !row.branch) {
        return [state, []]
      }
      const child = state.rows[rankIn(state.shown, row.item) + 1] ?? null
      return child !== null && child.parent === row.item
        ? w.navigate(w, impl, state, { item: child.item, type: 'toItem' }, [])
        : [state, []]
    }
    case 'close': {
      if (row === null) {
        return [state, []]
      }
      if (onCell(state)) {
        return toCell(impl, state, cellAt(impl, state) - 1)
      }
      if (row.branch && row.open) {
        return flipped(w, impl, state, row)
      }
      return row.parent === null ? [state, []] : w.navigate(w, impl, state, { item: row.parent, type: 'toItem' }, [])
    }
    case 'activate': {
      if (row === null) {
        return [state, []]
      }
      if (onActions(impl, state)) {
        return row.disabled ? [state, []] : openHeldMenu(impl.menu, PLACE, state, row.item, 'press', [])
      }
      const column = onCell(state) ? (state.columns[cellAt(impl, state)] ?? null) : null
      if (column !== null) {
        return row.disabled ? [state, []] : [state, [{ column, item: row.item, type: 'action' }]]
      }
      if (row.branch && state.branchAction === 'toggle') {
        return flipped(w, impl, state, row)
      }
      if (row.disabled) {
        return [state, []]
      }
      /** @type {readonly TreeEffect[]} */
      const told = [{ item: row.item, type: 'action' }]
      return state.multiple
        ? [state, told]
        : toSelection({ ...state, anchor: row.item }, { items: [row.item], type: 'replace' }, told)
    }
    case 'toggle': {
      return toggled(state, active, [])
    }
    case 'toggleOpen': {
      const hit = rowOf(state, input.item ?? active)
      return hit === null ? [state, []] : flipped(w, impl, state, hit)
    }
    case 'pick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = w.navigate(
        w,
        impl,
        { ...state, cell: state.pressed },
        { item: input.item, type: 'toItem' },
        [],
      )
      return toggled(moved, input.item, made)
    }
    case 'pickActions': {
      if (input.item === null || cellsIn(impl, state, input.item) === state.columns.length) {
        return [state, []]
      }
      const cell = state.columns.length | 0
      const [moved, made] = w.navigate(w, impl, { ...state, cell }, { item: input.item, type: 'toItem' }, [])
      const hit = rowOf(moved, input.item)
      return hit === null || hit.disabled
        ? [moved, made]
        : openHeldMenu(impl.menu, PLACE, moved, hit.item, 'press', made)
    }
    case 'extendPick': {
      if (input.item === null) {
        return [state, []]
      }
      const [moved, made] = w.navigate(
        w,
        impl,
        { ...state, cell: state.pressed },
        { item: input.item, type: 'toItem' },
        [],
      )
      const anchor = state.anchor ?? input.item
      return state.multiple ? selectAlso(moved, between(moved, anchor, input.item), made) : [moved, made]
    }
    case 'extendNext':
    case 'extendPrevious': {
      const [moved, made] = w.navigate(w, impl, state, { by: input.command === 'extendNext' ? 1 : -1, type: 'by' }, [])
      /** @type {CommandInput<TreeCommand>} */
      const then = { command: 'toggleMoved', item: active, now: input.now, text: '', type: 'command' }
      return [{ ...moved, waiting: [then, ...moved.waiting] }, made]
    }
    case 'toggleMoved': {
      return active === input.item ? [state, []] : toggled(state, active, [])
    }
    case 'extendToActive': {
      if (active === null) {
        return [state, []]
      }
      return selectAlso(state, between(state, state.anchor ?? active, active), [])
    }
    case 'extendFirst':
    case 'extendLast': {
      const end = input.command === 'extendFirst' ? state.rows[0] : state.rows.at(-1)
      if (active === null || end === undefined) {
        return [state, []]
      }
      const [selected, made] = selectAlso(state, between(state, active, end.item), [])
      return w.navigate(w, impl, selected, { item: end.item, type: 'toItem' }, made)
    }
    case 'selectAll': {
      const items = state.rows.flatMap((one) => (one.disabled ? [] : [one.item]))
      return toSelection(state, { items, type: 'replace' }, [
        { message: 'selectedAll', type: 'announce', values: { count: items.length } },
      ])
    }
    case 'expandSiblings': {
      if (row === null) {
        return [state, []]
      }
      const closed = treeCache
        .children(state.cache, row.parent)
        .filter((item) => (treeCache.node(state.cache, item)?.branch ?? false) && !isOpen(state, item))
      if (closed.length === 0) {
        return [state, []]
      }
      return toExpansion(
        w,
        impl,
        state,
        { items: [...selection.selected(state.expansion), ...closed], type: 'replace' },
        [],
      )
    }
    case 'type': {
      return toTypeahead(w, impl, state, { from: active, now: input.now, text: input.text, type: 'type' }, [])
    }
    case 'cancel': {
      const [navigated, made] = w.navigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
      return toTypeahead(w, impl, navigated, { type: 'stop' }, made)
    }
    case 'retry': {
      return retried(w, impl, state)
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
 * Every reading that failed asks again, and windowing asks everything again
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function retried(w, impl, state) {
  const [ranked, made] = toRanks(impl, state, { type: 'retry' }, [])
  const [windowed, asked] = toWindowing(impl, ranked, { type: 'retry' }, made)
  const [top, out] = toPages(w, impl, windowed, null, { type: 'retry' }, asked)
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const first = [top, out]
  return heldBranches(top).reduce(
    (handled, branch) => toPages(w, impl, handled[0], branch, { type: 'retry' }, handled[1]),
    first,
  )
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly ItemId[]} Every branch whose children have been asked for
 */
function heldBranches(state) {
  return state.held
}

/**
 * Gives a command effect, the tree told its time first
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {CommandInput<TreeCommand>} input - The command
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function commanded(w, impl, state, input) {
  const timed = { ...state, now: Math.max(state.now, input.now) }
  return heldMenuOpen(timed) && heldMenuMove(input.command) === null && input.command !== 'pickActions'
    ? [timed, []]
    : timedCommand(w, impl, timed, input)
}

/**
 * Hands navigation an input
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {NavigationInput} input - The input
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function navigate(w, impl, state, input, out) {
  return toNavigation(w, impl, state, input, out)
}

/**
 * Every part gives up its questions out and what it has queued, and no command waits
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function stopAll(w, impl, state) {
  const [navigated, one] = w.navigate(w, impl, { ...state, waiting: [] }, { type: 'stop' }, [])
  const [typed, two] = toTypeahead(w, impl, navigated, { type: 'stop' }, one)
  const [windowed, three] = toWindowing(impl, typed, { type: 'stop' }, two)
  const [closed, four] = toCollapse(w, impl, windowed, { type: 'stop' }, three)
  const [menus, held] = toHeldMenus(impl.menu, PLACE, closed, { type: 'stop' }, four)
  const [top, five] = toPages(w, impl, menus, null, { type: 'stop' }, held)
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const first = [top, five]
  return heldBranches(top).reduce(
    (handled, branch) => toPages(w, impl, handled[0], branch, { type: 'stop' }, handled[1]),
    first,
  )
}

/**
 * The app's data changed: the top level and every branch asked for are read again
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state, with the app's data now
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function readAgain(w, impl, state) {
  const branches = heldBranches(state)
  const [top, out] = toPages(w, impl, state, null, { type: 'changed' }, [])
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const first = [top, out]
  return branches.reduce(
    (handled, branch) => toPages(w, impl, handled[0], branch, { type: 'changed' }, handled[1]),
    first,
  )
}

/**
 * Hands a reply to the part whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {Reply<AnswerValue>} input - The reply
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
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
  if (collapseReply(found, reply)) {
    return toCollapse(w, impl, routed.state, reply, [])
  }
  const reading = routed.state.reading.find((one) => one.id === found.id) ?? null
  if (!pagesReply(found, reply) || reading === null) {
    return [state, []]
  }
  const settles = !('answer' in input) || !input.more
  const kept = settles ? routed.state.reading.filter((one) => one.id !== found.id) : routed.state.reading
  return toPages(w, impl, { ...routed.state, reading: kept }, reading.branch, reply, [])
}

/**
 * Whether a reply is to a question collapse asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & CollapseInput} Whether collapse asked it
 */
function collapseReply(found, _reply) {
  return found.module === COLLAPSE
}

/**
 * Whether a reply is to a question a branch's reading asked (as navigationReply in listbox-navigation.js)
 * @template V
 * @param {Route} found - The route of the question it replies to
 * @param {Reply<V>} _reply - The reply
 * @returns {_reply is Reply<V> & CursorPagesInput<TreeNode>} Whether a reading asked it
 */
function pagesReply(found, _reply) {
  return found.module === CHILDREN
}

/**
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {TreeInput<C, L, M>} input - An input
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after, before the commands waiting take effect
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
      const first = (at?.part ?? null) === ROOT ? focusedOn(state) : null
      const [moved, made] =
        first === null ? [focused, []] : w.navigate(w, impl, focused, { item: first, type: 'toItem' }, [])
      return toHeldMenus(impl.menu, PLACE, moved, { part: inMenus, type: 'focused' }, made)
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
      return toRanks(impl, view, { end: view.end, start: view.start, type: 'visible' }, [])
    }
    case 'time': {
      const timed = { ...state, now: Math.max(state.now, input.now) }
      const [menus, held] = toHeldMenus(impl.menu, PLACE, timed, input, [])
      return menus.waiting.length > 0
        ? [menus, held]
        : toTypeahead(w, impl, menus, { now: input.now, type: 'time' }, held)
    }
    case 'collection': {
      return readAgain(w, impl, { ...state, collection: input.collection })
    }
    case 'selected': {
      return selectionShown(impl, { ...state, selected: input.items }, [])
    }
    case 'expanded': {
      return expansionShown(w, impl, { ...state, expanded: input.items }, [])
    }
    case 'checked': {
      return toHeldMenus(impl.menu, PLACE, state, { items: input.items, type: 'selected' }, [])
    }
    case 'confirmed':
    case 'rejected': {
      const settle = { id: input.id, type: input.type }
      if (input.value === 'checked') {
        return toHeldMenus(impl.menu, PLACE, state, { ...settle, value: 'checked' }, [])
      }
      if (input.value === 'selection') {
        return selectionSettled(impl, state, settle, [])
      }
      const [opened] = optimistic.step(state.opened, settle)
      return expansionShown(w, impl, { ...state, opened }, [])
    }
    case 'params': {
      const { params } = input
      const told = {
        ...state,
        actions: params.actions,
        branchAction: params.branchAction,
        columns: sameColumns(params.columns, state.columns) ? state.columns : params.columns,
      }
      const [menus, made] = toHeldMenus(
        impl.menu,
        PLACE,
        told,
        { collection: { menus: params.menus, owner: state.menu.collection.owner }, type: 'collection' },
        [],
      )
      // An actions cell gone takes the menu button with it
      const owner = heldMenuShown(menus)
      const [celled, held] =
        owner !== null && cellsIn(impl, menus, owner) === told.columns.length
          ? toHeldMenus(impl.menu, PLACE, menus, { part: null, type: 'focused' }, made)
          : [menus, made]
      const columned = { ...celled, cell: Math.min(state.cell, cellsOf(celled) - 1) | 0 }
      const runs = headRuns(params)
      const [laid, out] =
        runs.length === state.runs.length
          ? [columned, held]
          : toRanks(impl, { ...columned, runs }, { type: 'relaid' }, held)
      if (params.multiple === state.multiple) {
        return [laid, out]
      }
      const [chosen] = selection.init({ multiple: params.multiple, selected: selection.selected(state.selection) })
      return [{ ...laid, multiple: params.multiple, selection: chosen }, out]
    }
    case 'stop': {
      return stopAll(w, impl, state)
    }
    case 'pointer': {
      const pressed = input.phase === 'down' ? { ...state, pressed: columnOf(state.columns, input.part) } : state
      const at = heldMenusRef(state, PLACE, input.part, input.item)
      return toHeldMenus(
        impl.menu,
        PLACE,
        pressed,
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
 * A treegrid's header row takes a row of the layout before every node's, as a group's header takes the row before its
 * options' (listbox-groups.js): the nodes are one run, headed by it
 * @param {Readonly<{ columns: readonly string[], columnHeaders: readonly string[] }>} params - The columns, and their
 *   headers' text
 * @returns {readonly Run[]} The run of every node under the header row, or none for no header row
 */
function headRuns(params) {
  return params.columns.length > 0 && params.columnHeaders.length > 0 ? [{ group: HEAD, start: 0 }] : []
}

/**
 * @param {readonly string[]} one - Columns
 * @param {readonly string[]} other - Columns
 * @returns {boolean} Whether they are the same, in the same order
 */
function sameColumns(one, other) {
  return one.length === other.length && one.every((name, at) => name === (other[at] ?? null))
}

/**
 * The APG's rule for focus coming to the tree with no node active: the first node selected that shows, or else the
 * first node
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {ItemId | null} The node to make active, or `null` to leave it as it is
 */
function focusedOn(state) {
  if (navigation.active(state.navigation) !== null) {
    return null
  }
  const chosen = state.rows.find((row) => selection.isSelected(state.selection, row.item)) ?? state.rows.at(0) ?? null
  return chosen === null ? null : chosen.item
}

/**
 * @param {Row | null} row - A row drawn
 * @returns {readonly Readonly<{ branch: ItemId | null }>[]} The branches it asks more of
 */
function wantedBy(row) {
  if (row === null) {
    return []
  }
  return [...(row.bare ? [{ branch: row.item }] : []), ...(row.tail ? [{ branch: row.parent }] : [])]
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly Readonly<{ branch: ItemId | null }>[]} The branches the rows drawn ask more of (`null` for the top level): a branch open with none of its
 *   children read, and the branch of a last child read with more to read
 */
function wanted(state) {
  return windowing.drawn(state.windowing).flatMap((placed) => wantedBy(rowOf(state, placed.item)))
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @returns {boolean} Whether its reading takes a `more` now: nothing out, its end not read, nothing failed
 */
function reads(state, branch) {
  const pages = pagesOf(state, branch)
  return (
    pages === null || (!cursorPages.reading(pages) && !cursorPages.ended(pages) && cursorPages.failed(pages) === null)
  )
}

/**
 * Tells the parts that follow others what changed in what they follow, until nothing more changes: windowing tracks
 * the active node and draws around the ranks in view, and the branches the rows drawn want more of are read on
 * @template C, L, M, N
 * @param {TreeWiring<C, L, M, N>} w - The wiring
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {readonly TreeEffect[]} out - Effects so far
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after
 */
function follow(w, impl, state, out) {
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
    return follow(w, impl, next, made)
  }
  const ranks = visibleRanks.ranks(state.ranks)
  if (ranks.from !== told.ranks.from || ranks.to !== told.ranks.to) {
    const [next, made] = toWindowing(impl, { ...state, told: { ...told, ranks } }, { ...ranks, type: 'inView' }, out)
    return follow(w, impl, next, made)
  }
  const owner = heldMenuShown(state)
  if (owner !== null && rowOf(state, owner) === null) {
    const [closed, made] = toHeldMenus(impl.menu, PLACE, state, { part: null, type: 'focused' }, out)
    return follow(w, impl, closed, made)
  }
  const found = wanted(state).find((one) => reads(state, one.branch))
  if (found === undefined) {
    return [state, out]
  }
  const [next, made] = toPages(w, impl, state, found.branch, { type: 'more' }, out)
  return follow(w, impl, next, made)
}

/** The tree's wiring */
const WIRING = { commanded, navigate, ready }

/**
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {TreeInput<C, L, M>} input - An input
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The state after, and what leaves the tree
 */
function step(impl, state, input) {
  /** @type {TreeWiring<C, L, M, N>} */
  const w = WIRING
  const [next, out] = stepped(w, impl, state, input)
  const [drained, made] = drain(w, impl, next, out)
  // Once the commands that waited have all taken effect, typeahead is told the time it was held back from.
  if (next.waiting.length > 0 && drained.waiting.length === 0) {
    const [timed, told] = toTypeahead(w, impl, drained, { now: drained.now, type: 'time' }, made)
    return follow(w, impl, timed, told)
  }
  return follow(w, impl, drained, made)
}

/**
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeParams<C, L, M>} params - What it starts from
 * @returns {Result<TreeState<C, L, M, N>, TreeEffect>} The first state, reading the top level
 */
function init(impl, params) {
  const [ranks, asked] = visibleRanks.init({ count: 0, end: params.end, start: params.start })
  const [menu] = menuInit(impl.menu, menuParamsOf(params, { menus: params.menus, owner: null }))
  /** @type {TreeState<C, L, M, N>} */
  const state = {
    anchor: null,
    branches: {},
    cache: treeCache.init({})[0],
    cell: -1,
    columns: params.columns,
    actions: params.actions,
    branchAction: params.branchAction,
    pressed: -1,
    held: [],
    chosen: optimistic.init({ last: 0 })[0],
    collapse: collapse.init({ last: 0 })[0],
    collection: params.collection,
    count: 0,
    end: params.end,
    expanded: params.expanded,
    expansion: selection.init({ multiple: true, selected: params.expanded })[0],
    focus: null,
    last: 0,
    layout: params.layout,
    menu,
    multiple: params.multiple,
    navigation: navigation.init({ active: params.active })[0],
    now: 0,
    opened: optimistic.init({ last: 0 })[0],
    ranks,
    reading: [],
    routes: [],
    rows: [],
    runs: headRuns(params),
    selected: params.selected,
    selection: selection.init({ multiple: params.multiple, selected: params.selected })[0],
    shown: indexOptions([]),
    start: params.start,
    told: { ranks: { from: 0, to: 0 }, tracked: [] },
    top: cursorPages.init({ last: 0 })[0],
    typeahead: typeahead.init({ pause: params.pause })[0],
    waiting: [],
    width: params.width,
    windowing: windowing.init({ overscan: params.overscan })[0],
  }
  /** @type {TreeWiring<C, L, M, N>} */
  const w = WIRING
  /** @type {Result<TreeState<C, L, M, N>, TreeEffect>} */
  const initial = [state, []]
  const [ranked, out] = asked.reduce((handled, effect) => ranksEffect(impl, handled[0], effect, handled[1]), initial)
  const [read, made] = toPages(w, impl, ranked, null, { type: 'more' }, out)
  return follow(w, impl, read, made)
}

/**
 * @template C, L, M
 * @param {TreeParams<C, L, M>} params - The tree's parameters
 * @param {HeldMenus<M>} collection - The menus, and the node whose menu is the first
 * @returns {MenuParams<HeldMenus<M>>} The menus' parameters
 */
function menuParamsOf(params, collection) {
  return heldMenuParams(collection, params.checked, params.direction, params.pause)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId} branch - A branch whose children were asked for
 * @returns {readonly string[]} Why its read failed, if it did
 */
function failedUnder(state, branch) {
  const pages = pagesOf(state, branch)
  const error = pages === null ? null : cursorPages.failed(pages)
  return error === null ? [] : [error]
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {string | null} Why the latest question of any part failed, until it is asked again; `null` if none did
 */
function failed(state) {
  const branch = state.held.flatMap((one) => failedUnder(state, one)).at(0)
  return (
    navigation.failed(state.navigation) ??
    typeahead.failed(state.typeahead) ??
    visibleRanks.failed(state.ranks) ??
    windowing.failed(state.windowing) ??
    collapse.failed(state.collapse) ??
    cursorPages.failed(state.top) ??
    branch ??
    null
  )
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {ItemId | null} branch - A branch, or `null` for the top level
 * @returns {boolean} Whether its children are being read
 */
function readingOf(state, branch) {
  const pages = pagesOf(state, branch)
  return pages !== null && cursorPages.reading(pages)
}

/**
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {Placed} placed - A drawn node and its rank
 * @param {Readonly<{ x: number, y: number }>} origin - Where the part holding it is placed, from the tree's start edges
 * @param {readonly Content[]} popups - The menus shown, which the actions cell of the node whose menu they are holds
 * @returns {Part} Its part
 */
function itemOf(impl, state, placed, origin, popups) {
  const { item, rank } = placed
  const row = state.rows[rank] ?? null
  const branch = row?.branch ?? false
  const open = row?.open ?? false
  const disabled = row?.disabled ?? false
  const chosen = selection.isSelected(state.selection, item)
  const loading = open && readingOf(state, item)
  const active = item === navigation.active(state.navigation)
  /** @type {readonly Content[]} */
  const toggle = branch
    ? [
        {
          part: {
            ...part('toggle', 'toggle', item),
            aria: { hidden: true },
            states: { expanded: open },
          },
        },
      ]
    : []
  const grid = state.columns.length > 0
  const cell = cellAt(impl, state)
  /** @type {readonly Content[]} */
  const cells = state.columns.map((name, /** @type {i32} */ at) => ({
    part: {
      ...part(`${CELL}${name}`, 'cell', item),
      aria: { colindex: at + 1 },
      content: [...(at === 0 ? toggle : []), { collection: name, item }],
      role: 'gridcell',
      states: { active: active && cell === at, column: name },
    },
  }))
  /** @type {readonly Content[]} */
  const actions =
    cellsIn(impl, state, item) > state.columns.length
      ? [
          {
            part: actionsCell({
              active: active && cell === state.columns.length,
              column: (state.columns.length + 1) | 0,
              disabled,
              item,
              label: state.actions ?? '',
              open: heldMenuShown(state) === item,
              popups: heldMenuShown(state) === item ? popups : [],
            }),
          },
        ]
      : []
  return {
    ...part(grid ? ROW : ITEM, grid ? 'row' : 'treeitem', item),
    aria: {
      busy: loading ? true : null,
      disabled: disabled ? true : null,
      expanded: branch ? open : null,
      level: row === null ? 1 : row.level,
      posinset: row === null ? rank + 1 : row.posinset,
      rowindex: grid ? groupedRow(state.runs, rank) + 1 : null,
      selected: state.multiple || chosen ? chosen : null,
      setsize: row === null ? state.count : row.setsize,
    },
    content: grid ? [...cells, ...actions] : [...toggle, { collection: ITEMS, item }],
    geometry: {
      rect: measuredFrom(groupedPlace(impl.layout, state.layout, state.runs, rank), origin),
      span: null,
      translate: null,
    },
    role: grid ? 'row' : 'treeitem',
    states: {
      active: active && (!grid || state.cell === -1),
      branch,
      disabled,
      expanded: open,
      level: row === null ? 1 : row.level,
      loading,
      selected: chosen,
    },
  }
}

/**
 * A treegrid's header row: a column header per column, holding its text, and one over the actions cells, holding the
 * header text after the columns' or else the actions cells' text, so it is never empty (a header with no name is an
 * accessibility failure)
 * @param {readonly string[]} columns - The columns
 * @param {readonly string[]} headers - The headers' text, by column, and the actions cells' after them
 * @param {string | null} actions - The actions cells' text (`null`: the rows have none)
 * @returns {Part} The row
 */
function headerRowOf(columns, headers, actions) {
  /** @type {readonly Content[]} */
  const over =
    actions === null
      ? []
      : [
          {
            part: {
              ...part(ACTIONS_HEADER, 'columnheader', null),
              aria: { colindex: (columns.length + 1) | 0 },
              content: [{ text: headers[columns.length] ?? actions }],
              role: 'columnheader',
            },
          },
        ]
  return {
    ...part('header', 'header', null),
    aria: { rowindex: 1 },
    content: [
      ...columns.map((name, /** @type {i32} */ at) => {
        const text = headers[at] ?? ''
        return {
          part: {
            ...part(`${HEADER}${name}`, 'columnheader', null),
            aria: { colindex: at + 1 },
            content: text === '' ? [] : [{ text }],
            role: 'columnheader',
            states: { column: name },
          },
        }
      }),
      ...over,
    ],
    role: 'row',
  }
}

/**
 * The view: the tree, which has focus while it is focused and names the active node as its active descendant, holding
 * a part as tall as every node shown together and the nodes drawn, each where the layout places it. A treegrid with
 * column headers holds two row groups instead: its header row (`head`), the row placed in the layout's first row, and the
 * rows with the part as tall as them (`body`), placed over the rows after it, which the rows are measured from. The
 * menus shown are held by the actions cell of the node whose menu they are, as a `treegrid` may own only rows and
 * row groups, and have focus while they take it
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} impl - The implementations
 * @param {TreeState<C, L, M, N>} state - The state
 * @param {TreeParams<C, L, M>} params - What it started from: its label, and a treegrid's column headers
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const current = navigation.active(state.navigation)
  const placed = windowing.drawn(state.windowing)
  const shown = current !== null && placed.some((one) => one.item === current)
  const grid = state.columns.length > 0
  const headed = state.runs.length > 0
  const column = onCell(state) ? (state.columns[cellAt(impl, state)] ?? null) : null
  const cellPart = onActions(impl, state) ? ACTIONS : column === null ? null : `${CELL}${column}`
  /** @type {Ref | null} */
  const activeRef = shown ? { item: current, part: cellPart ?? (grid ? ROW : ITEM) } : null
  const menus = heldMenuView(impl.menu, state, PLACE, menuParamsOf(params, state.menu.collection))
  const extent = groupedExtent(impl.layout, state.layout, state.runs, state.count).height
  const top = headed ? groupedPlace(impl.layout, state.layout, state.runs, 0).y : 0
  /** @type {Rect} */
  const bodyRect = { height: extent - top, width: null, x: 0, y: top }
  const origin = headed ? bodyRect : LISTBOX_START
  /** @type {Part} */
  const sizer = {
    ...part('sizer', 'sizer', null),
    geometry: { rect: { height: extent - origin.y, width: 0, x: 0, y: 0 }, span: null, translate: null },
    role: 'none',
  }
  /** @type {readonly Content[]} */
  const rows = [{ part: sizer }, ...placed.map((one) => ({ part: itemOf(impl, state, one, origin, menus.popups) }))]
  /** @type {Part} */
  const head = {
    ...part(HEAD, 'head', null),
    content: [
      {
        part: {
          ...headerRowOf(
            state.columns,
            params.columnHeaders,
            cellsOf(state) > state.columns.length ? state.actions : null,
          ),
          geometry: { rect: impl.layout.place(state.layout, 0), span: null, translate: null },
        },
      },
    ],
    role: 'rowgroup',
  }
  /** @type {Part} */
  const body = {
    ...part(BODY, 'body', null),
    content: rows,
    geometry: { rect: bodyRect, span: null, translate: null },
    role: 'rowgroup',
  }
  /** @type {Part} */
  const root = {
    ...part(ROOT, 'tree', null),
    aria: {
      activedescendant: activeRef,
      busy: windowing.asking(state.windowing) || readingOf(state, null) ? true : null,
      colcount: grid ? cellsOf(state) : null,
      label: params.label,
      multiselectable: state.multiple ? true : null,
      rowcount: grid ? (cursorPages.ended(state.top) ? state.count + (headed ? 1 : 0) : -1) : null,
    },
    content: headed ? [{ part: head }, { part: body }] : rows,
    role: grid ? 'treegrid' : 'tree',
    states: {
      failed: failed(state) !== null,
      multiselectable: state.multiple,
      typing: typing(state),
    },
    tabindex: 0,
  }
  return { focus: menus.focus ?? state.focus, reveal: menus.reveal ?? activeRef, root }
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {ItemId | null} The active node
 */
function activeNode(state) {
  return navigation.active(state.navigation)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly ItemId[]} The nodes selected, as they show
 */
function selectedShown(state) {
  return selection.selected(state.selection)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly ItemId[]} The nodes open, as they show
 */
function expandedShown(state) {
  return selection.selected(state.expansion)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly ItemId[]} The nodes shown, in reading order
 */
function shownNodes(state) {
  return state.rows.map((row) => row.item)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly Placed[]} The nodes drawn, each with its rank, in rank order
 */
function drawnNodes(state) {
  return windowing.drawn(state.windowing)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {boolean} Whether text is being typed for typeahead, as of the time last told
 */
function typingNow(state) {
  return typing(state)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {readonly ItemId[]} The menus' items checked, as they show
 */
function checkedItems(state) {
  return selection.selected(state.menu.selection)
}

/**
 * @template C, L, M, N
 * @param {TreeState<C, L, M, N>} state - The state
 * @returns {ItemId | null} The node whose menu is shown, if one is
 */
function menuShown(state) {
  return heldMenuShown(state)
}

/**
 * A tree wired with implementations
 * @template C, L, M, N
 * @typedef {Readonly<{
 *   init: (params: TreeParams<C, L, M>) => Result<TreeState<C, L, M, N>, TreeEffect>,
 *   step: (state: TreeState<C, L, M, N>, input: TreeInput<C, L, M>) => Result<TreeState<C, L, M, N>, TreeEffect>,
 *   view: (state: TreeState<C, L, M, N>, params: TreeParams<C, L, M>) => View,
 *   active: (state: TreeState<C, L, M, N>) => ItemId | null,
 *   drawn: (state: TreeState<C, L, M, N>) => readonly Placed[],
 *   expanded: (state: TreeState<C, L, M, N>) => readonly ItemId[],
 *   failed: (state: TreeState<C, L, M, N>) => string | null,
 *   selected: (state: TreeState<C, L, M, N>) => readonly ItemId[],
 *   shown: (state: TreeState<C, L, M, N>) => readonly ItemId[],
 *   typing: (state: TreeState<C, L, M, N>) => boolean,
 *   checked: (state: TreeState<C, L, M, N>) => readonly ItemId[],
 *   menuShown: (state: TreeState<C, L, M, N>) => ItemId | null,
 * }>} Tree
 */

/**
 * The tree, wired with its implementations
 * @template C, L, M, N
 * @param {TreeImplementations<C, L, M, N>} implementations - How each question is answered in place (`null`: it leaves the
 *   widget), the layout, and the `apply` of the nodes selected and open
 * @returns {Tree<C, L, M, N>} The widget
 */
function tree(implementations) {
  return {
    active: activeNode,
    checked: checkedItems,
    drawn: drawnNodes,
    expanded: expandedShown,
    failed,
    init: (params) => init(implementations, params),
    menuShown,
    selected: selectedShown,
    shown: shownNodes,
    step: (state, input) => step(implementations, state, input),
    typing: typingNow,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { tree }
