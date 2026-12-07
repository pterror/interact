import { describe, expect, test } from 'bun:test'

import { drag } from '../src/drag.js'
import { halfGap } from '../src/half-gap.js'
import { drive } from './test-driver.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { DragEffect, DragInput, DragResult, DragState, GapQuestion, DropQuestion, PointerInput } from '../src/drag.js' */

/** @typedef {Readonly<{ target: string | number, after: boolean }>} ListLanding */
/** @typedef {Readonly<{ target: string | number, point: Readonly<{ x: number, y: number }> }>} PointLanding */

/**
 * Items a, b and c across a row, 20 wide from 0: the pointer over b from 20 and over c from 40
 * @type {readonly Readonly<{ item: string, x: number, y: number, width: number, height: number }>[]}
 */
const ROW = [
  { height: 10, item: 'a', width: 20, x: 0, y: 0 },
  { height: 10, item: 'b', width: 20, x: 20, y: 0 },
  { height: 10, item: 'c', width: 20, x: 40, y: 0 },
]

/**
 * @template {Readonly<{ target: string | number }>} L
 * @returns {ReturnType<typeof drive<DragState<L>, DragInput<L>, DragEffect<L>>>} A drag gesture for landings `L`, 4
 *   to start
 */
function run() {
  /** @type {Readonly<{ step: (state: DragState<L>, input: DragInput<L>) => DragResult<L> }>} */
  const gesture = drag
  /** @type {DragResult<L>} */
  const first = drag.init({ threshold: 4 })
  return drive(gesture, first)
}

/**
 * Pointer input from pointer 1, primary button, at `x` on the row
 * @param {PointerInput['phase']} phase - Which
 * @param {number} x - Where across
 * @param {Readonly<{ item?: string | null, pointer?: number, button?: number }>} [more] - The item hit (default: a),
 *   another pointer or button
 * @returns {PointerInput} The input
 */
function at(phase, x, more = {}) {
  return {
    button: more.button ?? 0,
    item: more.item === undefined ? 'a' : more.item,
    phase,
    pointer: more.pointer ?? 1,
    type: 'pointer',
    x,
    y: 5,
  }
}

/**
 * @template {Readonly<{ target: string | number }>} L
 * @param {ReturnType<typeof run<L>>} it - The run
 * @returns {readonly GapQuestion[]} The Gap questions out
 */
function gaps(it) {
  return it.questions().flatMap((one) => ('question' in one && one.question === 'gap' ? [one] : []))
}

/**
 * @template {Readonly<{ target: string | number }>} L
 * @param {ReturnType<typeof run<L>>} it - The run
 * @returns {readonly DropQuestion<L>[]} The Drop questions out
 */
function drops(it) {
  return it.questions().flatMap((one) => ('question' in one && one.question === 'drop' ? [one] : []))
}

/**
 * Answers the Gap question out by halves along the row
 * @param {ReturnType<typeof run<ListLanding>>} it - The run
 * @returns {void}
 */
function answerByHalves(it) {
  for (const question of gaps(it)) {
    it.send({ answer: question.id, more: false, value: halfGap(ROW, 'x', question.point) })
  }
}

describe('drag', () => {
  test('a press becomes a drag past the threshold, asks where it lands, and drops there', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    expect(it.send(at('down', 5))).toEqual([{ pointer: 1, type: 'setPointerCapture' }])
    expect(drag.phase(it.state())).toBe('pressed')
    expect(it.send(at('move', 7))).toEqual([])
    expect(drag.dragged(it.state())).toBe(null)
    it.send(at('move', 15))
    expect(drag.phase(it.state())).toBe('moving')
    expect(drag.dragged(it.state())).toBe('a')
    expect(gaps(it)).toEqual([
      { drag: 1, from: { x: 5, y: 5 }, id: 1, item: 'a', point: { x: 15, y: 5 }, question: 'gap' },
    ])
    answerByHalves(it)
    expect(drag.landing(it.state())).toBe(null)
    it.send(at('move', 35))
    answerByHalves(it)
    expect(drag.landing(it.state())).toEqual({ after: true, target: 'b' })
    expect(drag.pointerAt(it.state())).toEqual({ x: 35, y: 5 })
    expect(drag.pressedAt(it.state())).toEqual({ x: 5, y: 5 })
    expect(it.send(at('up', 35))).toEqual([
      { pointer: 1, type: 'suppressActivation' },
      { id: 3, item: 'a', landing: { after: true, target: 'b' }, question: 'drop' },
    ])
    expect(drag.phase(it.state())).toBe('dropping')
    it.send({ answer: 3, more: false, value: true })
    expect(drag.phase(it.state())).toBe('idle')
    expect(drag.dragged(it.state())).toBe(null)
    expect(drag.landing(it.state())).toBe(null)
  })

  test('a press and release with no drag is left as it is; a canceled drag moves nothing', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    expect(it.send(at('up', 0))).toEqual([])
    expect(drag.phase(it.state())).toBe('idle')
    it.send(at('down', 0))
    it.send(at('move', 50))
    expect(it.send(at('cancel', 50))).toEqual([{ cancel: 1 }, { pointer: 1, type: 'suppressActivation' }])
    expect(drag.phase(it.state())).toBe('idle')
    expect(drops(it)).toEqual([])
  })

  test('drags only while the press is held', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('up', 0, { item: null }))
    it.send(at('move', 60))
    expect(drag.phase(it.state())).toBe('idle')
    it.send(at('down', 0))
    it.send(at('lost', 0))
    it.send(at('move', 60))
    expect(drag.phase(it.state())).toBe('idle')
    it.send(at('down', 0))
    it.send(at('move', 30))
    answerByHalves(it)
    it.send(at('lost', 30))
    it.send(at('up', 30))
    expect(drag.phase(it.state())).toBe('idle')
    expect(drops(it)).toEqual([])
  })

  test('takes no press but the primary button on an item, and no other pointer during one', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    expect(it.send(at('down', 0, { button: 2 }))).toEqual([])
    expect(it.send(at('down', 0, { item: null }))).toEqual([])
    expect(drag.phase(it.state())).toBe('idle')
    it.send(at('down', 0))
    expect(it.send(at('down', 0, { item: 'b', pointer: 2 }))).toEqual([])
    it.send(at('move', 60, { pointer: 2 }))
    expect(drag.phase(it.state())).toBe('pressed')
    it.send(at('move', 30))
    expect(drag.dragged(it.state())).toBe('a')
  })

  test('holds the drag through a late drop, and ends it on any answer', () => {
    for (const settle of /** @type {const} */ (['moved', 'refused', 'failed', 'ended'])) {
      /** @type {ReturnType<typeof run<ListLanding>>} */
      const it = run()
      it.send(at('down', 0))
      it.send(at('move', 55))
      answerByHalves(it)
      it.send(at('up', 55))
      const [question] = drops(it)
      if (question === undefined) {
        throw new Error('no drop asked')
      }
      expect(question.landing).toEqual({ after: true, target: 'c' })
      it.send(at('move', 10))
      expect(drag.phase(it.state())).toBe('dropping')
      expect(drag.dragged(it.state())).toBe('a')
      expect(drag.landing(it.state())).toEqual({ after: true, target: 'c' })
      if (settle === 'failed') {
        it.send({ error: 'offline', failed: question.id })
        expect(drag.failed(it.state())).toBe('offline')
      } else if (settle === 'ended') {
        it.send({ ended: question.id })
      } else {
        it.send({ answer: question.id, more: false, value: settle === 'moved' })
      }
      expect(drag.phase(it.state())).toBe('idle')
      expect(drag.dragged(it.state())).toBe(null)
    }
  })

  test('a new press while a drop is out gives it up, and ignores its answer', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('move', 50))
    answerByHalves(it)
    it.send(at('up', 50))
    const [first] = drops(it)
    expect(it.send(at('down', 0))).toEqual([{ cancel: first?.id ?? 0 }, { pointer: 1, type: 'setPointerCapture' }])
    it.send(at('move', 30))
    answerByHalves(it)
    it.send({ answer: first?.id ?? 0, more: false, value: true })
    expect(drag.phase(it.state())).toBe('moving')
    expect(drag.landing(it.state())).toEqual({ after: false, target: 'b' })
  })

  test('stop ends a drag or a drop out, giving up its questions', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const moving = run()
    moving.send(at('down', 0))
    moving.send(at('move', 30))
    const [asked] = gaps(moving)
    expect(moving.send({ type: 'stop' })).toEqual([
      { cancel: asked?.id ?? 0 },
      { pointer: 1, type: 'suppressActivation' },
    ])
    expect(drag.phase(moving.state())).toBe('idle')
    moving.send(at('move', 60))
    moving.send(at('up', 60))
    expect(drag.phase(moving.state())).toBe('idle')
    expect(drops(moving)).toEqual([])

    /** @type {ReturnType<typeof run<ListLanding>>} */
    const dropping = run()
    dropping.send(at('down', 0))
    dropping.send(at('move', 50))
    answerByHalves(dropping)
    dropping.send(at('up', 50))
    const [dropped] = drops(dropping)
    expect(dropping.send({ type: 'stop' })).toEqual([{ cancel: dropped?.id ?? 0 }])
    expect(drag.phase(dropping.state())).toBe('idle')
  })

  test('asks again, with the pointer where it is, on a scroll or when told what is under it changed', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('move', 30))
    const [first] = gaps(it)
    const effects = it.send({ type: 'scroll' })
    expect(effects).toEqual([
      { cancel: first?.id ?? 0 },
      { drag: 1, from: { x: 0, y: 5 }, id: 2, item: 'a', point: { x: 30, y: 5 }, question: 'gap' },
    ])
    it.send({ answer: 2, more: false, value: { after: true, target: 'c' } })
    expect(drag.landing(it.state())).toEqual({ after: true, target: 'c' })
    expect(gaps(it)).toEqual([])
    it.send({ type: 'aim' })
    expect(gaps(it).map((one) => one.point)).toEqual([{ x: 30, y: 5 }])
    expect(run().send({ type: 'scroll' })).toEqual([])
  })

  test('keeps only the latest answer, shows each part, and keeps the landing on no answer', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('move', 30))
    const [old] = gaps(it)
    it.send(at('move', 50))
    const [latest] = gaps(it)
    expect(gaps(it)).toHaveLength(1)
    it.send({ answer: old?.id ?? 0, more: false, value: { after: false, target: 'b' } })
    expect(drag.landing(it.state())).toBe(null)
    it.send({ answer: latest?.id ?? 0, more: true, value: { after: false, target: 'c' } })
    expect(drag.landing(it.state())).toEqual({ after: false, target: 'c' })
    it.send({ answer: latest?.id ?? 0, more: false, value: { after: true, target: 'c' } })
    expect(drag.landing(it.state())).toEqual({ after: true, target: 'c' })
    it.send(at('move', 200))
    answerByHalves(it)
    expect(drag.landing(it.state())).toEqual({ after: true, target: 'c' })
    it.send(at('move', 5))
    answerByHalves(it)
    expect(drag.landing(it.state())).toBe(null)
    expect(it.send(at('up', 5))).toEqual([{ pointer: 1, type: 'suppressActivation' }])
    expect(drag.phase(it.state())).toBe('idle')
  })

  test('keeps a failed question as state, and asks again on the next move', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('move', 30))
    const [asked] = gaps(it)
    it.send({ error: 'offline', failed: asked?.id ?? 0 })
    expect(drag.failed(it.state())).toBe('offline')
    expect(drag.phase(it.state())).toBe('moving')
    it.send(at('move', 31))
    expect(gaps(it)).toHaveLength(1)
  })

  test('asks with one drag id per drag', () => {
    /** @type {ReturnType<typeof run<ListLanding>>} */
    const it = run()
    it.send(at('down', 5))
    it.send(at('move', 15))
    it.send(at('move', 45))
    it.send(at('up', 45))
    it.send(at('down', 5))
    it.send(at('move', 45))
    const asked = it.effects.flatMap((one) => ('question' in one && one.question === 'gap' ? [one.drag] : []))
    expect(asked).toEqual([1, 1, 2])
  })

  test('lands anywhere its Gap says, by any target', () => {
    /** @type {ReturnType<typeof run<PointLanding>>} */
    const it = run()
    it.send(at('down', 0))
    it.send(at('move', 30))
    for (const question of gaps(it)) {
      it.send({ answer: question.id, more: false, value: { point: { x: 30, y: 5 }, target: 'a' } })
    }
    expect(drag.landing(it.state())).toBe(null)
    it.send(at('move', 80))
    for (const question of gaps(it)) {
      it.send({ answer: question.id, more: false, value: { point: { x: 30, y: 5 }, target: 'canvas' } })
    }
    it.send(at('up', 80))
    expect(drops(it).map((one) => one.landing)).toEqual([{ point: { x: 30, y: 5 }, target: 'canvas' }])
  })
})

describe('drag is pure (C2)', () => {
  test('step and readers', () => {
    const items = ['a', 'b', 'c', null]
    checkPure(
      drag,
      () => drag.init({ threshold: 4 }),
      (draw, state) => {
        const id = 1 + below(draw, state.last + 1)
        const phase = pick(draw, /** @type {const} */ (['down', 'move', 'move', 'move', 'up', 'cancel', 'lost']))
        /** @type {readonly DragInput<ListLanding>[]} */
        const inputs = [
          {
            button: below(draw, 4) === 0 ? 1 : 0,
            item: pick(draw, items),
            phase,
            pointer: 1 + below(draw, 2),
            type: 'pointer',
            x: below(draw, 60),
            y: below(draw, 10),
          },
          { type: 'scroll' },
          { type: 'aim' },
          { type: 'stop' },
          { answer: id, more: draw() < 0.3, value: halfGap(ROW, 'x', { x: below(draw, 70), y: 5 }) },
          { answer: id, more: false, value: draw() < 0.5 },
          { error: 'offline', failed: id },
          { ended: id },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        dragged: drag.dragged(state),
        failed: drag.failed(state),
        landing: drag.landing(state),
        phase: drag.phase(state),
        pointerAt: drag.pointerAt(state),
        pressedAt: drag.pressedAt(state),
      }),
      { inputs: 60, runs: 60 },
    )
  })
})
