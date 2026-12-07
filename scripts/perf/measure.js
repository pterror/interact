/**
 * What the performance checks measure, the same in every JavaScript runtime (Bun, Node, browsers): timed runs of a
 * listbox over a script, the latency of each input, startup, and the statistics the checks compare by. A listbox here
 * is a generated module or the handwritten reference: `init(params, host)`, `step(state, input, host)` returning the
 * state, `view(state, params)`, and `effects`, whose keys are the host's methods.
 */

import { random } from '../../packages/codegen/src/test-data.js'

/** @import { Workload } from './workload.js' */

/**
 * A listbox, as the checks drive it
 * @typedef {Readonly<{
 *   init: (params: never, host: never) => unknown,
 *   step: (state: never, input: never, host: never) => unknown,
 *   view: (state: never, params: never) => unknown,
 *   effects: Readonly<Record<string, unknown>>,
 * }>} Driven
 */

/**
 * Calls a listbox's function with arguments its type doesn't know: the checks give each the script it was made for
 * @param {Driven} module - The listbox
 * @param {'init' | 'step' | 'view'} name - The function
 * @param {readonly unknown[]} args - Its arguments
 * @returns {unknown} What it gives
 */
function call(module, name, args) {
  return Reflect.apply(module[name], module, args)
}

/**
 * @param {Driven} module - A listbox
 * @returns {Readonly<Record<string, () => void>>} A host that does nothing with its effects
 */
function quietHost(module) {
  return Object.fromEntries(Object.keys(module.effects).map((method) => [method, () => {}]))
}

/**
 * @param {Driven} module - A listbox
 * @param {Workload} script - The script
 * @returns {number} How long its inputs took, after `init`, in milliseconds
 */
function timeSteps(module, script) {
  const host = quietHost(module)
  let state = call(module, 'init', [script.params, host])
  const started = performance.now()
  for (const input of script.inputs) {
    state = call(module, 'step', [state, input, host])
  }
  return performance.now() - started
}

/**
 * Timed runs of listboxes over a script, taken in turn so that drift in the machine falls on each alike, after
 * `warmup` untimed runs of each
 * @param {readonly Driven[]} modules - The listboxes
 * @param {Workload} script - The script
 * @param {number} runs - How many timed runs of each
 * @param {number} warmup - How many untimed runs first
 * @returns {number[][]} Each listbox's times, in milliseconds
 */
function timeRuns(modules, script, runs, warmup) {
  for (let run = 0; run < warmup; run += 1) {
    for (const module of modules) {
      timeSteps(module, script)
    }
  }
  /** @type {number[][]} */
  const times = modules.map(() => [])
  for (let run = 0; run < runs; run += 1) {
    for (const [at, module] of modules.entries()) {
      times[at]?.push(timeSteps(module, script))
    }
  }
  return times
}

/**
 * The time from each input to the view after it, which is what a renderer draws from
 * @param {Driven} module - A listbox
 * @param {Workload} script - The script
 * @returns {number[]} Each input's, in milliseconds
 */
function latencies(module, script) {
  const host = quietHost(module)
  let state = call(module, 'init', [script.params, host])
  /** @type {number[]} */
  const made = []
  for (const input of script.inputs) {
    const started = performance.now()
    state = call(module, 'step', [state, input, host])
    call(module, 'view', [state, script.params])
    made.push(performance.now() - started)
  }
  return made
}

/**
 * How long `init` and the first view take. Each sample times a batch long enough for the runtime's clock to tell (a
 * browser's may tick only every millisecond), and gives its time per startup
 * @param {Driven} module - A listbox
 * @param {Workload} script - The script, whose parameters it starts from
 * @param {number} runs - How many samples
 * @returns {number[]} Each sample's time per startup, in milliseconds
 */
function startups(module, script, runs) {
  const host = quietHost(module)
  /**
   * @param {number} times - How many startups
   * @returns {number} How long they took
   */
  const batch = (times) => {
    const started = performance.now()
    for (let one = 0; one < times; one += 1) {
      call(module, 'view', [call(module, 'init', [script.params, host]), script.params])
    }
    return performance.now() - started
  }
  let size = 1
  while (batch(size) < 5 && size < 1_000_000) {
    size *= 2
  }
  /** @type {number[]} */
  const made = []
  for (let run = 0; run < runs; run += 1) {
    made.push(batch(size) / size)
  }
  return made
}

/**
 * @returns {number} The smallest step the runtime's clock takes, in milliseconds
 */
function clockStep() {
  let smallest = Number.POSITIVE_INFINITY
  let last = performance.now()
  for (let at = 0; at < 200_000; at += 1) {
    const now = performance.now()
    if (now > last) {
      smallest = Math.min(smallest, now - last)
      last = now
    }
  }
  return smallest
}

/**
 * @param {readonly number[]} values - Numbers
 * @param {number} share - Which, from 0 (the least) to 1 (the most)
 * @returns {number} The value at that share, by nearest rank
 */
function quantile(values, share) {
  const sorted = values.toSorted((a, b) => a - b)
  return sorted[Math.min(Math.max(Math.ceil(share * sorted.length) - 1, 0), sorted.length - 1)] ?? Number.NaN
}

/**
 * @param {readonly number[]} values - Numbers
 * @returns {number} Their median
 */
function median(values) {
  const sorted = values.toSorted((a, b) => a - b)
  const middle = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 1
    ? (sorted[middle] ?? Number.NaN)
    : ((sorted[middle - 1] ?? Number.NaN) + (sorted[middle] ?? Number.NaN)) / 2
}

/**
 * The ratio of two medians, with its 95% confidence interval by the percentile bootstrap (each sample resampled with
 * replacement, 2000 times, from a fixed seed)
 * @param {readonly number[]} one - The numerator's sample
 * @param {readonly number[]} other - The denominator's sample
 * @returns {Readonly<{ ratio: number, low: number, high: number }>} The ratio and the interval
 */
function ratioOfMedians(one, other) {
  const pick = random(4242)
  /**
   * @param {readonly number[]} sample - A sample
   * @returns {number[]} It, resampled
   */
  const resample = (sample) => sample.map(() => sample[pick.int(sample.length)] ?? Number.NaN)
  /** @type {number[]} */
  const ratios = []
  for (let at = 0; at < 2000; at += 1) {
    ratios.push(median(resample(one)) / median(resample(other)))
  }
  return { high: quantile(ratios, 0.975), low: quantile(ratios, 0.025), ratio: median(one) / median(other) }
}

/**
 * @param {unknown} value - A module's export
 * @returns {value is Driven} Whether it is a listbox the checks can drive
 */
function isDriven(value) {
  return (
    typeof value === 'object' &&
    value !== null &&
    'init' in value &&
    typeof value.init === 'function' &&
    'step' in value &&
    typeof value.step === 'function' &&
    'view' in value &&
    typeof value.view === 'function' &&
    'effects' in value &&
    typeof value.effects === 'object'
  )
}

/**
 * @param {unknown} value - A module's export
 * @returns {Driven} It, as a listbox the checks can drive
 */
function driven(value) {
  if (!isDriven(value)) {
    throw new TypeError('A listbox without init, step, view and effects')
  }
  return value
}
export { call, clockStep, driven, isDriven, latencies, median, quantile, quietHost, ratioOfMedians, startups, timeRuns }
