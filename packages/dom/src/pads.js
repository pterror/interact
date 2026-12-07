/**
 * Gamepad buttons as normalized input. Gamepads have no events for their buttons, so the pads are read every animation
 * frame, but only while one is connected. A button going down is a press, and its coming up ends it; buttons already
 * down when a pad is first read are where it starts, not presses, and a pad that goes away lets go of what it held.
 * Presses are reported only while `reporting` says so (focus is in what the source listens on, as for keys); a release
 * is reported when its press was.
 */

/** @import { PadButtonInput } from './input.js' */

/**
 * As much of a window as the pads are read through
 * @typedef {Readonly<{
 *   navigator: Readonly<{
 *     getGamepads?: () => readonly (Readonly<{
 *       index: number,
 *       buttons: readonly Readonly<{ pressed: boolean }>[],
 *     }> | null)[],
 *   }>,
 *   addEventListener: (type: string, listener: () => void) => void,
 *   removeEventListener: (type: string, listener: () => void) => void,
 *   requestAnimationFrame: (callback: () => void) => number,
 *   cancelAnimationFrame: (handle: number) => void,
 * }>} PadWindow
 */

/**
 * What the pads are read from, and where their input goes
 * @typedef {Readonly<{
 *   window: PadWindow,
 *   now: () => number,
 *   reporting: () => boolean,
 *   send: (input: PadButtonInput) => void,
 * }>} PadOptions
 */

/**
 * @param {PadWindow} window - A window
 * @returns {ReadonlyMap<number, readonly boolean[]>} Each pad connected to it, by index, with whether each of its
 *   buttons is down
 */
function read(window) {
  /** @type {Map<number, readonly boolean[]>} */
  const pads = new Map()
  const { navigator } = window
  if (typeof navigator.getGamepads !== 'function') {
    return pads
  }
  for (const pad of navigator.getGamepads()) {
    if (pad !== null) {
      pads.set(
        pad.index,
        pad.buttons.map((button) => button.pressed),
      )
    }
  }
  return pads
}

/**
 * Reads a window's gamepads and reports their buttons
 * @param {PadOptions} options - The window, the host's clock, whether presses are reported now, and where input goes
 * @returns {() => void} Stopping
 */
function padButtons(options) {
  const { window } = options
  /** @type {Map<number, readonly boolean[]>} */
  let seen = new Map()
  /** @type {Set<string>} */
  const reported = new Set()
  /** @type {number | null} */
  let frame = null

  /**
   * @param {number} pad - A pad
   * @param {number} button - One of its buttons
   * @param {boolean} pressed - Whether it went down
   */
  const changed = (pad, button, pressed) => {
    const id = `${String(pad)}:${String(button)}`
    if (pressed) {
      if (!options.reporting()) {
        return
      }
      reported.add(id)
    } else if (!reported.delete(id)) {
      return
    }
    options.send({ button, now: options.now(), pad, pressed, type: 'padButton' })
  }

  const poll = () => {
    frame = null
    const now = read(window)
    for (const [pad, buttons] of now) {
      const before = seen.get(pad) ?? buttons
      for (const [button, down] of buttons.entries()) {
        if (down !== (before[button] ?? false)) {
          changed(pad, button, down)
        }
      }
    }
    for (const [pad, buttons] of seen) {
      if (!now.has(pad)) {
        for (const [button, down] of buttons.entries()) {
          if (down) {
            changed(pad, button, false)
          }
        }
      }
    }
    seen = new Map(now)
    if (now.size > 0) {
      frame = window.requestAnimationFrame(poll)
    }
  }

  const start = () => {
    frame ??= window.requestAnimationFrame(poll)
  }

  window.addEventListener('gamepadconnected', start)
  if (read(window).size > 0) {
    start()
  }
  return () => {
    window.removeEventListener('gamepadconnected', start)
    if (frame !== null) {
      window.cancelAnimationFrame(frame)
    }
    frame = null
  }
}

export { padButtons }
