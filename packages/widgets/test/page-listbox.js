/**
 * C0's listbox in a browser page, for C1 in real browsers: drawn by the DOM renderer in light DOM or a shadow root,
 * with the browser's own layout, hit-testing and input. The test drives keys and the pointer with the browser's real
 * input, and the rest of the script's steps (focus, answers, the app settling, the clock) through here.
 */

import { shownOf, take } from './test-script.js'
import { domTarget } from './test-targets.js'

/** @import { Shown, Step } from './test-script.js' */
/** @import { Target } from './test-targets.js' */

/** The listbox drawn in this page, once started */
const drawn = /** @type {{ target: Target | null }} */ ({ target: null })

/**
 * @returns {Target} The listbox drawn
 * @throws {Error} If none is
 */
function running() {
  if (drawn.target === null) {
    throw new Error('start the listbox first')
  }
  return drawn.target
}

/**
 * Draws the listbox
 * @param {boolean} shadow - Whether in a shadow root
 * @returns {void}
 */
function start(shadow) {
  drawn.target = domTarget({ layout: true, shadow })
}

/**
 * Takes a step that isn't input from a device
 * @param {Step} step - The step
 * @returns {Shown} What shows after it
 */
function act(step) {
  take(running(), step)
  return shownOf(running())
}

/**
 * @returns {Shown} What shows now
 */
function shown() {
  return shownOf(running())
}

/**
 * Where a point in an option is, in the viewport
 * @param {string} item - The option
 * @param {number} down - How far down it, as a fraction of its height
 * @returns {Readonly<{ x: number, y: number }>} The point
 * @throws {Error} If it isn't drawn
 */
function pointIn(item, down) {
  const root = running().drawn()
  const holder = root instanceof Element || root instanceof ShadowRoot ? root : document
  const element = [...holder.querySelectorAll('[role="option"]')].find((one) => one.textContent === item)
  if (element === undefined) {
    throw new Error(`${item} isn't drawn`)
  }
  const box = element.getBoundingClientRect()
  return { x: box.left + 10, y: box.top + box.height * down }
}

export { act, pointIn, shown, start }
