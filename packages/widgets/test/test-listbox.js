/**
 * What the listbox's tests share: C0's listbox (every question about the collection leaves the widget, for a source
 * that answers when the test says), that source, an app that keeps the values and settles the changes, a clock the
 * test moves, and the canonical form of a view that every target is compared by.
 */

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { arrayCompare } from '@pterror/interact-behavior/array-compare'
import { arrayDrop } from '@pterror/interact-behavior/array-drop'
import { arrayItemsAt } from '@pterror/interact-behavior/array-items-at'
import { arrayLocate } from '@pterror/interact-behavior/array-locate'
import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { halfGap } from '@pterror/interact-behavior/half-gap'
import { idPrefixFind } from '@pterror/interact-behavior/id-prefix-find'
import { noneDisabled } from '@pterror/interact-behavior/none-disabled'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'
import { rows } from '@pterror/interact-behavior/rows'

import { fullListbox } from '../src/full-listbox.js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { Interval } from '@pterror/interact-behavior/range-selection' */
/** @import { AriaValue, ItemId, Part, Ref, View } from '@pterror/interact-behavior/view' */
/** @import { AnswerValue, FullListboxChange, FullListboxInput, FullListboxParams } from '../src/full-listbox.js' */

/** The options: 40, so the window (five in view, a screen more each way) leaves most of them undrawn */
const ITEMS = [
  'apple',
  'apricot',
  'banana',
  'blueberry',
  'cherry',
  'clementine',
  'date',
  'damson',
  'elderberry',
  'fig',
  'gooseberry',
  'grape',
  'guava',
  'honeydew',
  'jackfruit',
  'kiwi',
  'kumquat',
  'lemon',
  'lime',
  'lychee',
  'mango',
  'melon',
  'mulberry',
  'nectarine',
  'olive',
  'orange',
  'papaya',
  'peach',
  'pear',
  'persimmon',
  'pineapple',
  'plum',
  'pomelo',
  'quince',
  'raspberry',
  'redcurrant',
  'satsuma',
  'strawberry',
  'tangerine',
  'watermelon',
]

/**
 * C0's listbox: the collection's questions (Neighbor, Find, Compare, ItemsAt, Locate) leave the widget; the layout, the
 * Gap and the Drop are local
 */
const lateListbox = fullListbox({
  applyOrder,
  applySelection: applyIntervals,
  compare: null,
  disabled: noneDisabled,
  group: noneGrouped,
  drop: arrayDrop,
  find: null,
  gap: halfGap,
  itemsAt: null,
  layout: rows,
  locate: null,
  neighbor: null,
})

/**
 * The listbox's parameters on a platform: its rows' height and the view, five rows, in that platform's units
 * @param {number} height - A row's height
 * @param {number} width - The listbox's width
 * @returns {FullListboxParams<readonly ItemId[], Readonly<{ height: number }>>} The parameters
 */
function paramsFor(height, width) {
  return {
    active: null,
    collection: ITEMS,
    count: ITEMS.length,
    end: 5 * height,
    groupLabels: {},
    label: 'Fruit',
    layout: { height },
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    threshold: height / 4,
    width,
  }
}

/**
 * @param {unknown} value - A question's field
 * @returns {ItemId | null} It, as an item
 */
function itemOf(value) {
  return typeof value === 'string' || typeof value === 'number' ? value : null
}

/**
 * @param {unknown} value - A question's field
 * @returns {readonly ItemId[]} It, as items
 */
function itemsOf(value) {
  return Array.isArray(value) ? value.map((one) => itemOf(one)).filter((one) => one !== null) : []
}

/**
 * @param {unknown} value - A question's field
 * @returns {number} It, as a number
 */
function numberOf(value) {
  return typeof value === 'number' ? value : 0
}

/**
 * The answer to a question about a collection, from the collection as it is
 * @param {Readonly<{ question: string, [field: string]: unknown }>} question - The question
 * @param {readonly ItemId[]} items - The collection
 * @returns {AnswerValue} The answer's value
 */
function answerOf(question, items) {
  switch (question.question) {
    case 'neighbor': {
      return arrayNeighbor(items, itemOf(question['from']), numberOf(question['by']))
    }
    case 'find': {
      return idPrefixFind(
        items,
        typeof question['prefix'] === 'string' ? question['prefix'] : '',
        itemOf(question['from']),
        question['next'] === true,
      )
    }
    case 'compare': {
      const others = itemsOf(question['others'])
      return itemsOf(question['items']).map((item) => ({
        item,
        orders: others.map((other) => arrayCompare(items, item, other) ?? 0),
        others,
      }))
    }
    case 'itemsAt': {
      const from = numberOf(question['from'])
      return { from, items: arrayItemsAt(items, from, numberOf(question['to'])) }
    }
    case 'locate': {
      const item = itemOf(question['item'])
      return { rank: item === null ? null : arrayLocate(items, item) }
    }
    default: {
      return null
    }
  }
}

/**
 * A source over the app's collection that answers each question only when the test says, from the collection as it is
 * then; a canceled question is never answered
 * @param {() => readonly ItemId[]} collection - The app's collection now
 * @returns {Readonly<{
 *   implementations: Readonly<{ [question: string]: Implementation<FullListboxInput<never>> }>,
 *   deliver: (kind: string | null) => void,
 *   asked: readonly string[],
 * }>} The implementations by question; answering the questions out of one kind, in the order asked, or (`null`)
 *   every question until none is out, those its answers ask too; and every question asked, as `kind:id`
 */
function fakeSource(collection) {
  /**
   * @type {Readonly<{
   *   question: Readonly<{ question: string, id: number, [field: string]: unknown }>,
   *   reply: (input: FullListboxInput<never>) => void,
   * }>[]}
   */
  const out = []
  /** @type {string[]} */
  const asked = []
  /** @type {Implementation<FullListboxInput<never>>} */
  const later = (question, reply) => {
    const entry = { question, reply }
    out.push(entry)
    asked.push(`${question.question}:${String(question.id)}`)
    return () => {
      const at = out.indexOf(entry)
      if (at !== -1) {
        out.splice(at, 1)
      }
    }
  }
  /** @param {string | null} kind - The kind to answer, or every kind */
  const deliver = (kind) => {
    for (const entry of out.filter((one) => kind === null || one.question.question === kind)) {
      const at = out.indexOf(entry)
      if (at === -1) {
        continue
      }
      out.splice(at, 1)
      entry.reply({ answer: entry.question.id, more: false, value: answerOf(entry.question, collection()) })
    }
    if (kind === null && out.length > 0) {
      deliver(null)
    }
  }
  return {
    asked,
    deliver,
    implementations: { compare: later, find: later, itemsAt: later, locate: later, neighbor: later },
  }
}

/**
 * @param {unknown} effect - An effect
 * @returns {effect is FullListboxChange} Whether it is a change for the app (the listbox's changes are its only effects
 *   of that type)
 */
function isChange(effect) {
  return typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'change'
}

/**
 * The app: it keeps the order and the selection, takes the listbox's changes, and settles them all when the test says,
 * applying each to its values and confirming it
 * @returns {Readonly<{
 *   order: () => readonly ItemId[],
 *   take: (effect: unknown) => void,
 *   settle: (send: (input: FullListboxInput<readonly ItemId[]>) => void) => void,
 * }>} The app
 */
function fakeApp() {
  let order = /** @type {readonly ItemId[]} */ (ITEMS)
  /** @type {readonly Interval[]} */
  let selected = []
  /** @type {FullListboxChange[]} */
  const changes = []
  return {
    order: () => order,
    settle(send) {
      for (const change of changes.splice(0)) {
        if (change.value === 'order') {
          order = applyOrder(order, change.op)
          send({ collection: order, count: order.length, type: 'collection' })
        } else {
          selected = applyIntervals(selected, change.op)
          send({ intervals: selected, type: 'selected' })
        }
        send({ id: change.id, type: 'confirmed', value: change.value })
      }
    },
    take(effect) {
      if (isChange(effect)) {
        changes.push(effect)
      }
    },
  }
}

/**
 * A clock that moves only when the test moves it, and runs what is scheduled once it is due
 * @returns {Readonly<{
 *   now: () => number,
 *   schedule: (at: number, run: () => void) => () => void,
 *   advance: (by: number) => void,
 * }>} The clock
 */
function fakeClock() {
  let now = 0
  /** @type {Readonly<{ at: number, run: () => void }>[]} */
  const timers = []
  return {
    advance(by) {
      now += by
      for (const timer of timers.filter((one) => one.at <= now)) {
        timers.splice(timers.indexOf(timer), 1)
        timer.run()
      }
    },
    now: () => now,
    schedule(at, run) {
      const timer = { at, run }
      timers.push(timer)
      return () => {
        const index = timers.indexOf(timer)
        if (index !== -1) {
          timers.splice(index, 1)
        }
      }
    },
  }
}

/**
 * A part as every target is compared by: its reference, name and role; its ARIA and states as attribute text
 * (references as `part/item`); tabindex and whether it is hidden; and what it holds, with an item as its identity's
 * text. Geometry is left out: it is in each platform's units
 * @typedef {Readonly<{
 *   ref: string,
 *   name: string,
 *   role: string | null,
 *   aria: Readonly<{ [name: string]: string }>,
 *   states: Readonly<{ [name: string]: string }>,
 *   tabindex: string | null,
 *   hidden: boolean,
 *   content: readonly (Canonical | string)[],
 * }>} Canonical
 */

/**
 * @param {Ref} ref - A part
 * @returns {string} It as text
 */
function refText(ref) {
  return `${ref.part}/${ref.item === null ? '' : String(ref.item)}`
}

/**
 * @param {AriaValue} value - An ARIA value
 * @returns {value is readonly Ref[]} Whether it is references to several parts
 */
function isRefs(value) {
  return Array.isArray(value)
}

/**
 * @param {Part} part - A part
 * @returns {Canonical} Its canonical form
 */
function canonicalPart(part) {
  /** @type {Record<string, string>} */
  const aria = {}
  for (const [name, value] of Object.entries(part.aria)) {
    if (value === null) {
      continue
    }
    if (isRefs(value)) {
      aria[name] = value.map((one) => refText(one)).join(' ')
    } else if (typeof value === 'object') {
      if ('part' in value) {
        aria[name] = refText(value)
      }
    } else {
      aria[name] = String(value)
    }
  }
  /** @type {Record<string, string>} */
  const states = {}
  for (const [name, value] of Object.entries(part.states)) {
    if (value !== false && value !== null) {
      states[name] = value === true ? '' : String(value)
    }
  }
  return {
    aria,
    content: part.content.map((one) => {
      if ('part' in one) {
        return canonicalPart(one.part)
      }
      return 'text' in one ? one.text : 'item' in one ? String(one.item) : `slot ${one.slot}`
    }),
    hidden: part.hidden,
    name: part.name,
    ref: refText({ item: part.item, part: part.id }),
    role: part.role,
    states,
    tabindex: part.tabindex === null ? null : String(part.tabindex),
  }
}

/**
 * @param {View} view - A view
 * @returns {Readonly<{ focus: string | null, reveal: string | null, root: Canonical }>} Its canonical form
 */
function canonical(view) {
  return {
    focus: view.focus === null ? null : refText(view.focus),
    reveal: view.reveal === null ? null : refText(view.reveal),
    root: canonicalPart(view.root),
  }
}

export { ITEMS, answerOf, canonical, fakeApp, fakeClock, fakeSource, lateListbox, paramsFor, refText }
