/**
 * Option groups, as the APG's grouped listbox has them: each run of options of one group, in the order shown, is a
 * `group` labelled by a header drawn above its first option (`''`: in no group, so no header). Over a windowed layout
 * a header takes a row of its own, the one before its run's first option, so a layout of rows makes room for the
 * headers without knowing of them: option ranks are turned into rows before the layout is asked.
 */

/** @import { Content, Part, Rect } from '@pterror/interact-behavior/view' */
/** @import { Placed } from '@pterror/interact-behavior/windowing' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */

import { part } from '@pterror/interact-behavior/view'

/** @typedef {number} i53 */

/**
 * A run of options of one group, in the order shown: its group (`''`: none) and its first option's rank
 * @typedef {Readonly<{ group: string, start: i53 }>} Run
 */

/**
 * A layout's questions, over its data `L` (listbox-windowing.js's Layout, its rows)
 * @template L
 * @typedef {Readonly<{
 *   ranksIn: (layout: L, start: number, end: number, count: i53) => Readonly<{ from: i53, to: i53 }>,
 *   place: (layout: L, rank: i53) => Rect,
 *   extent: (layout: L, count: i53) => Readonly<{ height: number }>,
 * }>} RowLayout
 */

/** The id of the part a run of a group's options is */
const GROUP = 'group'

/** The id of the part labelling a group */
const HEADER = 'header'

/**
 * @template C
 * @param {Readonly<{ group: (collection: C, item: ItemId) => string }>} impl - Each option's group (`''`: none)
 * @param {C} collection - The options
 * @param {readonly ItemId[]} items - The options, in the order shown
 * @returns {readonly Run[]} The runs of options of one group, each where its group changes
 */
function groupRuns(impl, collection, items) {
  const groups = items.map((item) => impl.group(collection, item))
  return groups.flatMap((group, /** @type {i53} */ start) =>
    start === 0 || (groups[start - 1] ?? '') !== group ? [{ group, start }] : [],
  )
}

/**
 * The runs of the options shown, found again: where they come from changed
 * @template C
 * @template {Readonly<{ shown: C, count: i53, runs: readonly Run[] }>} S
 * @param {Readonly<{
 *   itemsAt: ((collection: C, from: i53, to: i53) => readonly ItemId[]) | null,
 *   group: (collection: C, item: ItemId) => string,
 * }>} impl - The options in place (`null`: let out, and so in no group), and each one's group
 * @param {S} state - The state, its options shown the new ones
 * @returns {S} The state, with their runs
 */
function withRuns(impl, state) {
  const runs = impl.itemsAt === null ? [] : groupRuns(impl, state.shown, impl.itemsAt(state.shown, 0, state.count))
  return { ...state, runs: runs.some((run) => run.group !== '') ? runs : [] }
}

/**
 * @param {readonly Run[]} runs - The runs
 * @returns {readonly Run[]} Those with a header: the runs in a group
 */
function headed(runs) {
  return runs.filter((run) => run.group !== '')
}

/**
 * @param {readonly Run[]} runs - The runs
 * @param {i53} rank - An option's rank
 * @returns {i53} Its row: its rank, after the header rows before it
 */
function rowOf(runs, rank) {
  // Exact: there are fewer options and headers than 2^31 on every target
  return (rank + headed(runs).filter((run) => run.start <= rank).length) | 0
}

/**
 * @param {readonly Run[]} runs - The runs
 * @param {i53} row - A row
 * @returns {i53} How many options come before it: the rank of the first option at it or after it
 */
function optionsBefore(runs, row) {
  // Exact: as for rowOf
  return (row - headed(runs).filter((run, /** @type {i53} */ at) => run.start + at < row).length) | 0
}

/**
 * The ranks of the options whose rows lie in some pixels
 * @template L
 * @param {RowLayout<L>} layout - The layout
 * @param {L} data - Its data
 * @param {readonly Run[]} runs - The runs
 * @param {number} start - The first pixel
 * @param {number} end - The pixel after the last
 * @param {i53} count - How many options there are
 * @returns {Readonly<{ from: i53, to: i53 }>} The ranks, from `from` up to `to`
 */
function groupedRanksIn(layout, data, runs, start, end, count) {
  // Exact: as for rowOf
  const rows = layout.ranksIn(data, start, end, (count + headed(runs).length) | 0)
  return { from: optionsBefore(runs, rows.from), to: optionsBefore(runs, rows.to) }
}

/**
 * @template L
 * @param {RowLayout<L>} layout - The layout
 * @param {L} data - Its data
 * @param {readonly Run[]} runs - The runs
 * @param {i53} rank - An option's rank
 * @returns {Rect} Where the option goes
 */
function groupedPlace(layout, data, runs, rank) {
  return layout.place(data, rowOf(runs, rank))
}

/**
 * @template L
 * @param {RowLayout<L>} layout - The layout
 * @param {L} data - Its data
 * @param {readonly Run[]} runs - The runs
 * @param {i53} count - How many options there are
 * @returns {Readonly<{ height: number }>} How far the options and headers reach
 */
function groupedExtent(layout, data, runs, count) {
  // Exact: as for rowOf
  return layout.extent(data, (count + headed(runs).length) | 0)
}

/**
 * The options drawn, by run: each run's group (`''`: none), its place among the runs, its label, the row its header
 * takes (the one before its first option's), and its options drawn. A run in a group with none of its options drawn
 * is left out, its header with it
 * @typedef {Readonly<{ group: string, at: i53, label: string, row: i53, placed: readonly Placed[] }>} Piece
 */

/**
 * @param {readonly Run[]} runs - The runs (none: every option in no group)
 * @param {readonly Placed[]} placed - The options drawn
 * @param {Readonly<Record<string, string>>} labels - Each group's label, by its identity (one not there: its identity)
 * @returns {readonly Piece[]} The options drawn, by run
 */
function groupPieces(runs, placed, labels) {
  /** @type {readonly Run[]} */
  const all = runs.length === 0 ? [{ group: '', start: 0 }] : runs
  return all.flatMap((run, /** @type {i53} */ at) => {
    const end = all[at + 1]?.start ?? -1
    const own = placed.filter((one) => one.rank >= run.start && (end === -1 || one.rank < end))
    const { group } = run
    const label = Object.hasOwn(labels, group) ? (labels[group] ?? group) : group
    return group !== '' && own.length === 0 ? [] : [{ at, group, label, placed: own, row: rowOf(runs, run.start) - 1 }]
  })
}

/**
 * A run of a group's options: a `group` labelled by its header, the header first
 * @param {Piece} piece - The run
 * @param {Rect | null} rect - Where its header goes (`null`: the options aren't windowed)
 * @param {readonly Content[]} options - Its options' parts
 * @returns {Part} The group
 */
function groupPart(piece, rect, options) {
  /** @type {Part} */
  const header = {
    ...part(HEADER, 'header', piece.at),
    content: [{ text: piece.label }],
    geometry: rect === null ? null : { rect, span: null, translate: null },
    role: 'presentation',
  }
  return {
    ...part(GROUP, 'group', piece.at),
    aria: { labelledby: { item: piece.at, part: HEADER } },
    content: [{ part: header }, ...options],
    role: 'group',
  }
}

export { groupPart, groupPieces, groupRuns, groupedExtent, groupedPlace, groupedRanksIn, withRuns }
