/**
 * C7's adversary: runs a module against an implementation that answers as badly as the protocol allows. Each answer is
 * late by a random amount, may come in random parts (`more: true`), may come twice (two sources answering one
 * question), may fail, and answers to different questions arrive in a random order; a `cancel` is honored only some of
 * the time. Seeded, so every failure reproduces.
 *
 * It checks the protocol's rules at every input:
 * - a question superseded by a later one of the same kind is canceled in the same step that asks the later one (a
 *   question's kind is its name, unless the subject says otherwise: a widget's questions of one name may come from
 *   several of its modules, each with its own latest);
 * - an answer, part, failure or end for a question that is canceled, superseded or already settled changes nothing;
 * - each part of the latest question's answer shows at once (the module says how it shows, `shows`);
 * - a failure of the latest question reaches a reader (`failure`), and asking again works (later answers still show).
 */

import { expect } from 'bun:test'

import { below, random } from './test-random.js'

/**
 * @typedef {Readonly<{ question: string, id: number, [field: string]: unknown }>} Question
 */

/**
 * An answer or a part of one, a failure, or an end, as the adversary sends them
 * @typedef {Readonly<{ answer: number, value: unknown, more: boolean }>
 *   | Readonly<{ failed: number, error: string }>
 *   | Readonly<{ ended: number }>} Reply
 */

/**
 * @template S, I
 * @typedef {Readonly<{
 *   step: (state: S, input: I) => readonly [S, readonly unknown[]],
 * }>} Module
 */

/**
 * How the adversary treats one module. `kind`, if given, is a question's kind, from the state that asked it
 * @template S, I
 * @typedef {Readonly<{
 *   module: Module<S, I>,
 *   kind?: (question: Question, state: S) => string,
 *   init: () => readonly [S, readonly unknown[]],
 *   move: (draw: () => number, state: S) => I,
 *   answer: (question: Question) => unknown,
 *   parts: (value: unknown, draw: () => number) => readonly unknown[],
 *   shows: (state: S, question: Question, value: unknown) => boolean,
 *   failure: (state: S) => unknown,
 *   reply: (reply: Reply) => I,
 * }>} Subject
 */

/**
 * @param {unknown} value - A value
 * @returns {value is Question} Whether it is a question
 */
function isQuestion(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    'question' in value &&
    typeof value.question === 'string' &&
    'id' in value &&
    typeof value.id === 'number'
  )
}

/**
 * @param {unknown} value - A value
 * @returns {number | null} The id it cancels, if it is a cancel
 */
function canceled(value) {
  return typeof value === 'object' && value !== null && 'cancel' in value && typeof value.cancel === 'number'
    ? value.cancel
    : null
}

/**
 * Runs the adversary
 * @template S, I
 * @param {Subject<S, I>} subject - The module and how to treat it
 * @param {Readonly<{ runs: number, inputs: number }>} size - How many seeded runs, and inputs per run
 * @returns {void}
 */
function adversary(subject, size) {
  for (const seed of Array.from({ length: size.runs }, (_, at) => at + 1)) {
    const draw = random(seed)
    let [state, effects] = subject.init()
    /** @type {Map<number, Question>} */
    const asked = new Map()
    /** @type {Map<string, number>} */
    const latest = new Map()
    /** @type {Set<number>} */
    const dead = new Set()
    /** @type {Readonly<{ question: Question, reply: Reply, last: boolean }>[]} */
    const replies = []

    /** @type {Map<number, string>} */
    const kinds = new Map()
    /**
     * @param {Question} question - A question
     * @returns {string} Its kind
     */
    const kindOf = (question) => kinds.get(question.id) ?? question.question
    /** @param {readonly unknown[]} made - Effects a step made */
    const heard = (made) => {
      const cancels = new Set(made.map((effect) => canceled(effect)).filter((id) => id !== null))
      for (const id of cancels) {
        dead.add(id)
        if (draw() < 0.5) {
          replies.splice(0, replies.length, ...replies.filter((one) => one.question.id !== id))
        }
      }
      for (const effect of made) {
        if (!isQuestion(effect)) {
          continue
        }
        kinds.set(effect.id, subject.kind?.(effect, state) ?? effect.question)
        const before = latest.get(kindOf(effect))
        if (before !== undefined && !dead.has(before)) {
          expect({ cancels: cancels.has(before), superseded: before }).toEqual({ cancels: true, superseded: before })
        }
        latest.set(kindOf(effect), effect.id)
        asked.set(effect.id, effect)
        const value = subject.answer(effect)
        const sources = draw() < 0.2 ? 2 : 1
        for (let source = 0; source < sources; source += 1) {
          if (draw() < 0.15) {
            replies.push({ last: true, question: effect, reply: { error: 'adversary', failed: effect.id } })
            continue
          }
          if (draw() < 0.05) {
            replies.push({ last: true, question: effect, reply: { ended: effect.id } })
            continue
          }
          const parts = subject.parts(value, draw)
          for (const [at, part] of parts.entries()) {
            const last = at === parts.length - 1
            replies.push({ last, question: effect, reply: { answer: effect.id, more: !last, value: part } })
          }
        }
      }
    }
    heard(effects)

    for (let made = 0; made < size.inputs; made += 1) {
      if (replies.length === 0 || draw() < 0.4) {
        ;[state, effects] = subject.module.step(state, subject.move(draw, state))
        heard(effects)
        continue
      }
      // Replies to one question keep their order; replies to different questions arrive in any order.
      const questions = [...new Set(replies.map((one) => one.question.id))]
      const id = questions[below(draw, questions.length)]
      const at = replies.findIndex((one) => one.question.id === id)
      const [next] = replies.splice(at, 1)
      if (next === undefined) {
        continue
      }
      const { question, reply } = next
      const stale = dead.has(question.id) || latest.get(kindOf(question)) !== question.id
      const before = structuredClone(state)
      ;[state, effects] = subject.module.step(state, subject.reply(reply))
      if (stale) {
        expect({ stale: question.id, state }).toEqual({ stale: question.id, state: before })
        continue
      }
      if (next.last) {
        dead.add(question.id)
        replies.splice(0, replies.length, ...replies.filter((one) => one.question.id !== question.id))
      }
      heard(effects)
      if ('answer' in reply) {
        expect({ question, shows: subject.shows(state, question, reply.value) }).toEqual({ question, shows: true })
      }
      if ('failed' in reply) {
        expect(subject.failure(state)).not.toBeNull()
      }
    }
  }
}

export { adversary }
