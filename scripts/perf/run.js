/**
 * The performance checks' measurements of one widget in a JavaScript runtime other than the one scripts/bench.js runs
 * in: Node runs this file, and browsers run it bundled. `measure` makes the widget's script, times the widget over it,
 * and gives what scripts/bench.js compares.
 */

import { clockStep, latencies, startups, timeRuns } from './measure.js'
import { workloadOf } from './workload.js'

/** @import { Driven } from './measure.js' */

/**
 * What one runtime measured of a listbox over C11's script, and the smallest step its clock takes
 * @typedef {Readonly<{
 *   times: readonly number[],
 *   latencies: readonly number[],
 *   startups: readonly number[],
 *   clock: number,
 * }>} Measured
 */

/**
 * @param {Driven} module - The widget
 * @param {string} widget - Its name, which picks its script (workload.js)
 * @param {number} count - How many options
 * @param {number} length - How many inputs
 * @param {number} runs - How many timed runs
 * @param {number} warmup - How many untimed runs first
 * @returns {Measured} The step times, each input's latency to its view, and the startups
 */
function measure(module, widget, count, length, runs, warmup) {
  const script = workloadOf(widget, count, length)
  const [times = []] = timeRuns([module], script, runs, warmup)
  return { clock: clockStep(), latencies: latencies(module, script), startups: startups(module, script, runs), times }
}

export { measure }
