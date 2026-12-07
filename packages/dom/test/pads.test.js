import { describe, expect, test } from 'bun:test'

import { padButtons } from '../src/pads.js'

/** @import { PadButtonInput } from '../src/input.js' */
/** @import { PadWindow } from '../src/pads.js' */

/**
 * A window whose pads are set by the test, and whose animation frames run when the test says
 * @returns {Readonly<{
 *   window: PadWindow,
 *   press: (pad: number, buttons: readonly boolean[] | null) => void,
 *   frame: () => void,
 * }>} The window; setting a pad's buttons (`null`: it goes away); and running the frame asked for
 */
function fakeWindow() {
  /** @type {Map<number, readonly Readonly<{ pressed: boolean }>[]>} */
  const pads = new Map()
  /** @type {FrameRequestCallback | null} */
  let asked = null
  const events = new EventTarget()
  const navigator = {
    getGamepads: () => [...pads.keys()].map((index) => ({ buttons: pads.get(index) ?? [], index })),
  }
  const window = Object.assign(events, {
    cancelAnimationFrame: () => {
      asked = null
    },
    navigator,
    requestAnimationFrame: (/** @type {FrameRequestCallback} */ callback) => {
      asked = callback
      return 1
    },
  })
  return {
    frame: () => {
      const run = asked
      asked = null
      run?.(0)
    },
    press: (pad, buttons) => {
      const first = !pads.has(pad)
      if (buttons === null) {
        pads.delete(pad)
      } else {
        pads.set(
          pad,
          buttons.map((pressed) => ({ pressed })),
        )
      }
      if (first) {
        window.dispatchEvent(new Event('gamepadconnected'))
      }
    },
    window,
  }
}

describe('padButtons', () => {
  test('reports buttons going down and up, not those down at first, and lets go of a pad that goes away', () => {
    const it = fakeWindow()
    /** @type {PadButtonInput[]} */
    const sent = []
    let now = 0
    const stop = padButtons({
      now: () => now,
      reporting: () => true,
      send: (input) => {
        sent.push(input)
      },
      window: it.window,
    })
    it.press(0, [true, false])
    it.frame()
    now = 1
    it.press(0, [true, true])
    it.frame()
    now = 2
    it.press(0, [false, true])
    it.frame()
    now = 3
    it.press(0, null)
    it.frame()
    stop()
    expect(sent).toEqual([
      { button: 1, now: 1, pad: 0, pressed: true, type: 'padButton' },
      { button: 1, now: 3, pad: 0, pressed: false, type: 'padButton' },
    ])
  })
})
