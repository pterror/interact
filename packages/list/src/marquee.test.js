import { afterEach, describe, expect, test } from 'bun:test'

import { marquee } from './marquee.js'

/** @type {(() => void)[]} */
const cleanups = []

afterEach(() => {
  for (const cleanup of cleanups.splice(0)) {
    cleanup()
  }
})

/**
 * A pointer event at a point
 * @param {EventTarget} target - Where
 * @param {string} type - Its type
 * @param {number} x - Where across
 * @param {number} y - Where down
 * @returns {void}
 */
function point(target, type, x, y) {
  target.dispatchEvent(new PointerEvent(type, { bubbles: true, button: 0, clientX: x, clientY: y, pointerId: 1 }))
}

/**
 * A container with one item, and a marquee over it noting what it hears
 * @param {AbortSignal} [signal] - The signal of its pending work
 * @returns {Readonly<{ element: HTMLElement, item: HTMLElement, heard: unknown[] }>} The container, its item, and what
 *   was heard
 */
function boxed(signal) {
  const element = document.createElement('div')
  const item = document.createElement('div')
  element.append(item)
  document.body.append(element)
  /** @type {unknown[]} */
  const heard = []
  const stop = marquee({
    element,
    hits: (box) => (box.right >= 50 ? ['far'] : []),
    itemOf: (target) => (target === item ? 'item' : undefined),
    onBox: (box, keys, phase) => {
      heard.push([phase, box?.right, keys])
    },
    ...(signal === undefined
      ? {}
      : {
          start: () => ({ done: () => undefined, signal }),
        }),
  })
  cleanups.push(stop, () => {
    element.remove()
  })
  return { element, heard, item }
}

describe('marquee', () => {
  test('selects what a box drawn on the container meets', () => {
    const { element, heard } = boxed()
    point(element, 'pointerdown', 10, 10)
    point(element, 'pointermove', 12, 12)
    point(element, 'pointermove', 30, 30)
    point(element, 'pointermove', 60, 30)
    point(element, 'pointerup', 60, 30)
    expect(heard).toEqual([
      ['moving', 30, []],
      ['moving', 60, ['far']],
      ['ended', undefined, ['far']],
    ])
  })

  test('draws no box from a press on an item', () => {
    const { heard, item } = boxed()
    point(item, 'pointerdown', 10, 10)
    point(item, 'pointermove', 60, 30)
    expect(heard).toEqual([])
  })

  test('selects nothing when its pending work is cancelled', () => {
    const work = new AbortController()
    const { element, heard } = boxed(work.signal)
    point(element, 'pointerdown', 10, 10)
    point(element, 'pointermove', 60, 30)
    work.abort()
    point(element, 'pointerup', 60, 30)
    expect(heard).toEqual([
      ['moving', 60, ['far']],
      ['cancelled', undefined, []],
    ])
  })
})
