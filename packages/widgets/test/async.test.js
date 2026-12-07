/**
 * C7 for the listbox: every answer may be late. C0's listbox, whose collection questions all leave it, runs against
 * behavior's adversary (late, partial, duplicated, reordered and failed answers, cancels honored only some of the
 * time); runs late reach what runs answered at once reach; and its two optimistic values show the app's value with the
 * changes not yet settled, whatever order they settle in.
 */

import { describe, expect, test } from 'bun:test'

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'

import { adversary } from '../../behavior/test/test-adversary.js'
import { below, pick, random } from '../../behavior/test/test-random.js'
import { arrayFullListbox } from '../src/array-full-listbox.js'
import { ITEMS, answerOf, canonical, lateListbox, paramsFor } from './test-listbox.js'

/** @import { Interval, Placement } from '@pterror/interact-behavior/range-selection' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/**
 * @import { AnswerValue, FullListboxChange, FullListboxCommand, FullListboxEffect, FullListboxInput, FullListboxState }
 *   from '../src/full-listbox.js'
 */

/** @typedef {readonly ItemId[]} Items */
/** @typedef {FullListboxState<Items, Readonly<{ height: number }>>} State */

const PARAMS = paramsFor(10, 100)

/** The commands a random run gives, and whether each names an option */
const COMMANDS = /** @type {readonly FullListboxCommand[]} */ ([
  'next',
  'previous',
  'first',
  'last',
  'pageNext',
  'toggle',
  'extendNext',
  'extendPrevious',
  'selectAll',
  'moveNext',
  'movePrevious',
  'pick',
  'type',
])

/**
 * A random command
 * @param {() => number} draw - Random numbers
 * @param {number} now - When it is given
 * @param {readonly FullListboxCommand[]} commands - The commands to choose from
 * @returns {FullListboxInput<Items>} The command
 */
function randomCommand(draw, now, commands) {
  const command = pick(draw, commands)
  return {
    command,
    item: command === 'pick' ? pick(draw, ITEMS) : null,
    now,
    text: command === 'type' ? pick(draw, ['a', 'b', 'c', 'm', 'p']) : '',
    type: 'command',
  }
}

/**
 * @param {unknown} value - A value
 * @returns {value is Readonly<{ from: number, items: readonly ItemId[] }>} Whether it is an ItemsAt's answer
 */
function isBlock(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    'from' in value &&
    typeof value.from === 'number' &&
    'items' in value &&
    Array.isArray(value.items) &&
    value.items.every((item) => typeof item === 'string' || typeof item === 'number')
  )
}

/**
 * @param {unknown} value - A value
 * @returns {value is readonly Placement[]} Whether it is a Compare's answer
 */
function isPlacements(value) {
  return (
    Array.isArray(value) &&
    value.every((one) => typeof one === 'object' && one !== null && 'item' in one && 'others' in one && 'orders' in one)
  )
}

/**
 * An answer's value, as the source made it, for one of the questions the listbox lets out
 * @param {unknown} value - The value
 * @returns {AnswerValue} It
 * @throws {Error} If it answers none of them
 */
function answerValue(value) {
  if (
    value === null ||
    typeof value === 'string' ||
    typeof value === 'number' ||
    isBlock(value) ||
    isPlacements(value)
  ) {
    return value
  }
  if (typeof value === 'object' && 'rank' in value && (value.rank === null || typeof value.rank === 'number')) {
    return { rank: value.rank }
  }
  throw new Error(`no question of the listbox's is answered by ${JSON.stringify(value)}`)
}

/**
 * Splits an answer's value into parts, each a whole answer so far for the kinds whose parts replace each other, and
 * blocks of the items for ItemsAt, whose parts each place their own
 * @param {unknown} value - The value
 * @param {() => number} draw - Random numbers
 * @returns {readonly unknown[]} The parts, in order
 */
function partsOf(value, draw) {
  if (isBlock(value)) {
    const { from, items } = value
    const cut = below(draw, items.length + 1)
    return draw() < 0.5
      ? [value]
      : [
          { from, items: items.slice(0, cut) },
          { from: from + cut, items: items.slice(cut) },
        ]
  }
  if (Array.isArray(value)) {
    const cut = below(draw, value.length + 1)
    return draw() < 0.5 ? [value] : [value.slice(0, cut), value.slice(cut)]
  }
  return draw() < 0.3 ? [value, value] : [value]
}

describe('C7: the adversary', () => {
  test('only the latest answers count, given-up ones change nothing, parts show, failures reach a reader', () => {
    /** @type {Map<number, string>} */
    const asker = new Map()
    let waited = 0
    adversary(
      {
        answer: (question) => answerOf(question, ITEMS),
        failure: (state) => lateListbox.failed(state),
        init: () => lateListbox.init(PARAMS),
        kind: (question, state) => {
          const module = state.routes.find((one) => one.id === question.id)?.module ?? ''
          asker.set(question.id, module)
          const item = question.question === 'locate' ? `:${String(question['item'])}` : ''
          return `${module}:${question.question}${item}`
        },
        module: {
          step: (/** @type {State} */ state, /** @type {FullListboxInput<Items>} */ input) => {
            waited = state.waiting.length
            return lateListbox.step(state, input)
          },
        },
        move: (draw, state) => randomCommand(draw, state.now + below(draw, 400), [...COMMANDS, 'cancel', 'retry']),
        parts: partsOf,
        reply: (reply) => ('answer' in reply ? { ...reply, value: answerValue(reply.value) } : reply),
        shows: (state, question, value) => {
          // Commands that waited for this answer take effect in the step that takes it, after it shows.
          const released = state.waiting.length < waited
          const module = asker.get(question.id)
          if (module === 'navigation') {
            return released || lateListbox.active(state) === value
          }
          if (module === 'typeahead') {
            return released || value === null || lateListbox.active(state) === value
          }
          if (module !== 'windowing' || !isBlock(value)) {
            return true
          }
          const { wanted } = state.windowing
          return value.items.every(
            (item, at) =>
              value.from + at < wanted.from ||
              value.from + at >= wanted.to ||
              lateListbox.drawn(state).some((one) => one.item === item && one.rank === value.from + at),
          )
        },
      },
      { inputs: 300, runs: 60 },
    )
  })
})

/**
 * Runs a script of commands with every question answered at once, or by a source that holds answers back, gives them
 * in any order and in parts, answers some twice, and answers some it was told to give up; once the script is done,
 * every question out is answered
 * @param {readonly FullListboxInput<Items>[]} script - The commands
 * @param {(() => number) | null} late - Random numbers for the late source; `null` answers at once
 * @returns {unknown} What shows at the end: the view, the order and the selection
 */
function settled(script, late) {
  let [state, effects] = lateListbox.init(PARAMS)
  /** @type {Readonly<{ question: Readonly<{ question: string, id: number }>, value: AnswerValue }>[]} */
  const out = []
  /** @param {readonly FullListboxEffect[]} made - Effects */
  const heard = (made) => {
    for (const effect of made) {
      if ('question' in effect) {
        out.push({ question: effect, value: answerOf(effect, ITEMS) })
      } else if ('cancel' in effect && (late === null || late() < 0.5)) {
        const at = out.findIndex((one) => one.question.id === effect.cancel)
        if (at !== -1) {
          out.splice(at, 1)
        }
      }
    }
  }
  /** @param {FullListboxInput<Items>} input - An input */
  const send = (input) => {
    ;[state, effects] = lateListbox.step(state, input)
    heard(effects)
  }
  /**
   * Answers one question out, or a part of its answer
   * @param {number} at - Which
   * @param {boolean} whole - Whether to answer it in full
   */
  const answer = (at, whole) => {
    const entry = out[at]
    if (entry === undefined) {
      return
    }
    const parts = whole || late === null ? [entry.value] : partsOf(entry.value, late)
    out.splice(at, 1)
    if (!whole && late !== null && late() < 0.2) {
      out.push(entry)
    }
    for (const [index, part] of parts.entries()) {
      send({ answer: entry.question.id, more: index < parts.length - 1, value: answerValue(part) })
    }
  }
  const drain = () => {
    for (let rounds = 0; out.length > 0 && rounds < 1000; rounds += 1) {
      answer(late === null ? 0 : below(late, out.length), true)
    }
  }
  heard(effects)
  for (const input of script) {
    send(input)
    if (late === null) {
      drain()
    } else {
      for (let times = below(late, 3); times > 0 && out.length > 0; times -= 1) {
        answer(below(late, out.length), false)
      }
    }
  }
  drain()
  return {
    order: lateListbox.order(state),
    selection: lateListbox.selection(state),
    view: canonical(lateListbox.view(state, PARAMS)),
  }
}

describe('C7: late answers', () => {
  test('a run whose answers come late, in parts, in any order and twice ends where answering at once does', () => {
    for (let seed = 1; seed <= 150; seed += 1) {
      const draw = random(seed)
      /** @type {FullListboxInput<Items>[]} */
      const script = []
      let now = 0
      for (let made = 0; made < 25; made += 1) {
        now += below(draw, 400)
        script.push(randomCommand(draw, now, COMMANDS))
        if (draw() < 0.2) {
          script.push({ now, type: 'time' })
        }
      }
      expect({ seed, shows: settled(script, random(seed + 1000)) }).toEqual({ seed, shows: settled(script, null) })
    }
  })
})

/**
 * @param {readonly FullListboxEffect[]} made - Effects
 * @returns {readonly FullListboxChange[]} The changes among them
 */
function changesIn(made) {
  return made.flatMap((one) => ('type' in one && one.type === 'change' ? [one] : []))
}

describe('C7: optimistic values', () => {
  test('what shows is the app’s value with the changes not yet settled applied, settled in any order', () => {
    for (let seed = 1; seed <= 100; seed += 1) {
      const draw = random(seed)
      let [state] = arrayFullListbox.init(PARAMS)
      /** @type {FullListboxEffect[]} */
      const made = []
      const commands = /** @type {readonly FullListboxCommand[]} */ ([
        'next',
        'pageNext',
        'toggle',
        'extendNext',
        'moveNext',
        'movePrevious',
        'moveLast',
      ])
      for (let count = 0; count < 12; count += 1) {
        const [next, effects] = arrayFullListbox.step(state, {
          command: pick(draw, commands),
          item: null,
          now: 0,
          text: '',
          type: 'command',
        })
        state = next
        made.push(...effects)
      }
      let order = /** @type {Items} */ (ITEMS)
      /** @type {readonly Interval[]} */
      let selected = []
      const unsettled = [...changesIn(made)]
      expect(unsettled.length).toBeGreaterThan(0)
      while (unsettled.length > 0) {
        const [change] = unsettled.splice(below(draw, unsettled.length), 1)
        if (change === undefined) {
          break
        }
        const confirm = draw() < 0.5
        /** @type {FullListboxInput<Items>[]} */
        const inputs = []
        if (confirm && change.value === 'order') {
          order = applyOrder(order, change.op)
          inputs.push({ collection: order, count: order.length, type: 'collection' })
        } else if (confirm && change.value === 'selection') {
          selected = applyIntervals(selected, change.op)
          inputs.push({ intervals: selected, type: 'selected' })
        }
        inputs.push({ id: change.id, type: confirm ? 'confirmed' : 'rejected', value: change.value })
        for (const input of inputs) {
          ;[state] = arrayFullListbox.step(state, input)
        }
        const orderShows = unsettled
          .flatMap((one) => (one.value === 'order' ? [one.op] : []))
          .reduce((value, op) => applyOrder(value, op), order)
        const selectionShows = unsettled
          .flatMap((one) => (one.value === 'selection' ? [one.op] : []))
          .reduce((value, op) => applyIntervals(value, op), selected)
        expect({ order: arrayFullListbox.order(state), seed }).toEqual({ order: orderShows, seed })
        expect({ seed, selection: arrayFullListbox.selection(state) }).toEqual({ seed, selection: selectionShows })
      }
      expect(arrayFullListbox.order(state)).toEqual(order)
      expect(arrayFullListbox.selection(state)).toEqual(
        applyIntervals(selected, { intervals: selected, type: 'replace' }),
      )
    }
  })
})
