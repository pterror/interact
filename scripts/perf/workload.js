/**
 * C11's step workloads (docs/architecture.md): a fixed input script for each ready widget over `count` named options,
 * indexed as the ready components index them (behavior's indexed-items.js), every question answered in place.
 *
 * The full listbox's moves the active option (by one, by pages, to the edges, by scrolling and picking what is in
 * view), types prefixes of names for typeahead with time passing, and selects (toggles, extends, picks, all, cleared by
 * the app); the app takes each selection change, sends its value back and confirms it. With `reorders`, it also moves
 * options, by commands and by dragging, and the app applies each move to its array, indexes it and sends it back, and
 * confirms it, or with `batch` holds that many moves before it takes them: the equivalence runs use that to reach the
 * order's paths, which the timed script leaves out.
 *
 * The plain listbox's, with any number of options selectable, moves the active option (by one, to the edges), toggles
 * and picks options, selects all and cancels; the app takes each selection change as the ready component does (with
 * applyIndexedSet), sends its value back and confirms it, clears the selection now and then, and sends its collection
 * again as it draws.
 *
 * Each script is the same in every runtime: names come from a seed, choices from another, and the app's answers follow
 * the changes the listbox makes, which the equivalence check holds the same in every implementation (the script is made
 * by running the handwritten reference). Making a script costs the app's side of it, not the listbox's: nothing in it
 * goes over every option for each input, but what selecting all makes the app hold.
 */

import { applyIndexedSet } from '../../packages/behavior/src/apply-indexed-set.js'
import { applyIntervals } from '../../packages/behavior/src/apply-intervals.js'
import { applyOrder } from '../../packages/behavior/src/apply-order.js'
import { indexItems } from '../../packages/behavior/src/indexed-items.js'
import { random } from '../../packages/codegen/src/test-data.js'
import { fullListboxReference } from './full-listbox-reference.js'
import { listboxReference } from './listbox-reference.js'

/** @import { OrderOp } from '../../packages/behavior/src/apply-order.js' */
/** @import { IndexedItems } from '../../packages/behavior/src/indexed-items.js' */
/** @import { Interval, IntervalOp } from '../../packages/behavior/src/range-selection.js' */
/** @import { SetOp } from '../../packages/behavior/src/selection.js' */
/** @import { ItemId } from '../../packages/behavior/src/view.js' */
/** @import { FullListboxCommand } from '../../packages/widgets/src/full-listbox.js' */
/** @import { ListboxCommand } from '../../packages/widgets/src/listbox.js' */
/** @import { ReferenceInput as FullInput, ReferenceParams as FullParams } from './full-listbox-reference.js' */
/** @import { ReferenceInput as PlainInput, ReferenceParams as PlainParams } from './listbox-reference.js' */

const SYLLABLES = ['ka', 'lo', 'mi', 'ra', 've', 'to', 'su', 'ne', 'pa', 'di', 'go', 'fe', 'bu', 'zi', 'ho', 'ja']
/** Each row's height, and the rows in view */
const ROW = 20
const ROWS = 20

/**
 * The options' names: a capitalized word of two or three syllables and the option's rank, so each is unique
 * @param {number} count - How many
 * @param {number} seed - The seed
 * @returns {string[]} The names
 */
function names(count, seed) {
  const pick = random(seed)
  /** @type {string[]} */
  const made = []
  for (let at = 0; at < count; at += 1) {
    const syllables = 2 + pick.int(2)
    let word = ''
    for (let one = 0; one < syllables; one += 1) {
      word += pick.pick(SYLLABLES)
    }
    made.push(`${word.slice(0, 1).toUpperCase()}${word.slice(1)} ${String(at)}`)
  }
  return made
}

/**
 * A script for a widget: what it starts from, and its inputs
 * @template P, I
 * @typedef {Readonly<{ params: P, inputs: readonly I[] }>} Script
 */

/** @typedef {Script<FullParams, FullInput>} FullWorkload */
/** @typedef {Script<PlainParams, PlainInput>} PlainWorkload */
/** @typedef {FullWorkload | PlainWorkload} Workload */

/**
 * The choices of a script
 * @typedef {Readonly<{ seed?: number, reorders?: boolean, batch?: number }>} WorkloadOptions
 */

/**
 * @param {IndexedItems} collection - The options, indexed
 * @param {number} count - How many
 * @returns {FullParams} What the full listbox starts from: rows of 20 pixels, 20 in view, a screen drawn each way
 */
function fullParams(collection, count) {
  return {
    active: null,
    collection,
    count,
    end: ROW * ROWS,
    groupLabels: {},
    label: 'Names',
    layout: { height: ROW },
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    threshold: 4,
    width: 300,
  }
}

/**
 * The full listbox's script
 * @param {number} count - How many options
 * @param {number} length - About how many inputs (the app's answers come on top)
 * @param {WorkloadOptions} [options] - The choices' seed; whether to move options, and how many moves the app takes at
 *   once
 * @returns {FullWorkload} The script
 */
function fullListboxWorkload(count, length, options = {}) {
  const pick = random(options.seed ?? 7)
  const collection = names(count, 11)
  const params = fullParams(indexItems(collection), count)
  /** @type {FullInput[]} */
  const inputs = []
  /** @type {{ id: number, op: IntervalOp }[]} */
  const chosen = []
  /** @type {{ id: number, op: OrderOp }[]} */
  const ordered = []
  const host = {
    announceMoved: () => {},
    announceSelectedAll: () => {},
    changeOrder: (/** @type {number} */ id, /** @type {OrderOp} */ op) => {
      ordered.push({ id, op })
    },
    changeSelection: (/** @type {number} */ id, /** @type {IntervalOp} */ op) => {
      chosen.push({ id, op })
    },
    setPointerCapture: () => {},
    setTimer: () => {},
    suppressActivation: () => {},
  }
  let state = fullListboxReference.init(params, host)
  /** @type {readonly Interval[]} */
  let selected = []
  /** @type {readonly ItemId[]} */
  let order = collection
  let now = 0
  /**
   * @param {FullInput} input - An input, which the listbox takes, and then the app's answers to what it changed
   */
  const give = (input) => {
    inputs.push(input)
    state = fullListboxReference.step(state, input, host)
    for (let change = chosen.shift(); change !== undefined; change = chosen.shift()) {
      selected = applyIntervals(selected, change.op)
      give({ intervals: selected, type: 'selected' })
      give({ id: change.id, type: 'confirmed', value: 'selection' })
    }
    if (ordered.length >= (options.batch ?? 1)) {
      const taken = ordered.splice(0)
      for (const change of taken) {
        order = applyOrder(order, change.op)
      }
      give({ collection: indexItems(order), count: order.length, type: 'collection' })
      for (const change of taken) {
        give({ id: change.id, type: 'confirmed', value: 'order' })
      }
    }
  }
  /**
   * @param {FullListboxCommand} name - A command
   * @param {ItemId | null} [item] - The option it hits
   * @param {string} [text] - The text it types
   */
  const command = (name, item = null, text = '') => {
    now += 30
    give({ command: name, item, now, text, type: 'command' })
  }
  /** @returns {number} The first rank in view */
  const top = () => Math.floor(state.start / ROW)
  const inView = () => order[Math.min(top() + pick.int(ROWS), order.length - 1)] ?? null
  while (inputs.length < length) {
    const roll = pick.int(100)
    if (roll < 30) {
      command('next')
    } else if (roll < 40) {
      command('previous')
    } else if (roll < 45) {
      command('pageNext')
    } else if (roll < 48) {
      command('pagePrevious')
    } else if (roll < 49) {
      command(pick.chance(50) ? 'first' : 'last')
    } else if (roll < 61) {
      const name = String(order[pick.int(order.length)] ?? '')
      const typed = 1 + pick.int(3)
      for (let at = 0; at < typed; at += 1) {
        command('type', null, name.slice(at, at + 1))
      }
    } else if (roll < 65) {
      now += 600
      give({ now, type: 'time' })
    } else if (roll < 73) {
      command('toggle')
    } else if (roll < 79) {
      command('extendNext')
    } else if (roll < 82) {
      command('extendPrevious')
    } else if (roll < 87) {
      command('pick', inView())
    } else if (roll < 92) {
      const y = pick.int(Math.max(order.length - ROWS, 1)) * ROW
      give({ byPerson: true, item: null, part: 'listbox', type: 'scrolled', x: 0, y })
    } else if (roll < 93) {
      command('selectAll')
    } else if (roll < 96) {
      command('extendPick', inView())
    } else if (roll < 97) {
      give({ intervals: [], type: 'selected' })
      selected = []
    } else if (options.reorders === true && roll < 99) {
      command(pick.pick(['moveNext', 'movePrevious', 'moveFirst', 'moveLast']))
    } else if (options.reorders === true) {
      const rank = top() + pick.int(ROWS)
      const item = order[rank] ?? null
      const y = rank * ROW - state.start + 5
      give({ button: 0, item, phase: 'down', pointer: 1, type: 'pointer', x: 10, y })
      give({ button: 0, item, phase: 'move', pointer: 1, type: 'pointer', x: 10, y: y + 10 })
      give({ button: 0, item, phase: 'move', pointer: 1, type: 'pointer', x: 10, y: y + 10 + pick.int(8) * 7 })
      give({ button: 0, item, phase: pick.chance(85) ? 'up' : 'cancel', pointer: 1, type: 'pointer', x: 10, y })
    } else {
      command('next')
    }
  }
  return { inputs, params }
}

/**
 * The plain listbox's script
 * @param {number} count - How many options
 * @param {number} length - About how many inputs (the app's answers come on top)
 * @param {WorkloadOptions} [options] - The choices' seed
 * @returns {PlainWorkload} The script
 */
function listboxWorkload(count, length, options = {}) {
  const pick = random(options.seed ?? 7)
  const collection = names(count, 11)
  const indexed = indexItems(collection)
  /** @type {PlainParams} */
  const params = {
    active: null,
    collection: indexed,
    count,
    groupLabels: {},
    label: 'Names',
    multiple: true,
    selected: [],
  }
  /** @type {PlainInput[]} */
  const inputs = []
  /** @type {{ id: number, op: SetOp }[]} */
  const chosen = []
  const host = {
    announceSelectedAll: () => {},
    changeSelection: (/** @type {number} */ id, /** @type {SetOp} */ op) => {
      chosen.push({ id, op })
    },
  }
  let state = listboxReference.init(params, host)
  /** @type {readonly ItemId[]} */
  let selected = []
  /**
   * @param {PlainInput} input - An input, which the listbox takes, and then the app's answers to what it changed
   */
  const give = (input) => {
    inputs.push(input)
    state = listboxReference.step(state, input, host)
    for (let change = chosen.shift(); change !== undefined; change = chosen.shift()) {
      selected = applyIndexedSet(selected, change.op)
      give({ items: selected, type: 'selected' })
      give({ id: change.id, type: 'confirmed', value: 'selection' })
    }
  }
  /**
   * @param {ListboxCommand} name - A command
   * @param {ItemId | null} [item] - The option it hits
   */
  const command = (name, item = null) => {
    give({ command: name, item, now: 0, text: '', type: 'command' })
  }
  while (inputs.length < length) {
    const roll = pick.int(200)
    if (roll < 70) {
      command('next')
    } else if (roll < 90) {
      command('previous')
    } else if (roll < 94) {
      command(pick.chance(50) ? 'first' : 'last')
    } else if (roll < 124) {
      command('toggle')
    } else if (roll < 154) {
      command('pick', collection[pick.int(count)] ?? null)
    } else if (roll < 155) {
      command('selectAll')
    } else if (roll < 165) {
      give({ items: [], type: 'selected' })
      selected = []
    } else if (roll < 180) {
      give({ collection: indexed, count, type: 'collection' })
    } else if (roll < 185) {
      command('cancel')
    } else if (roll < 190) {
      give({ part: pick.chance(50) ? null : { item: null, part: 'listbox' }, type: 'focused' })
    } else {
      command('next')
    }
  }
  return { inputs, params }
}

/**
 * Each ready widget's script, by the widget's name
 * @type {Readonly<Record<string, (count: number, length: number, options?: WorkloadOptions) => Workload>>}
 */
const WORKLOADS = { indexedFullListbox: fullListboxWorkload, indexedListbox: listboxWorkload }

/**
 * @param {string} widget - A ready widget's name
 * @param {number} count - How many options
 * @param {number} length - About how many inputs
 * @returns {Workload} Its script, with the timed choices
 */
function workloadOf(widget, count, length) {
  const made = WORKLOADS[widget]
  if (made === undefined) {
    throw new Error(`No workload for ${widget}`)
  }
  return made(count, length)
}

export { fullListboxWorkload, listboxWorkload, names, WORKLOADS, workloadOf }
