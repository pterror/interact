/**
 * The generator: reads a package's widgets, checks them against the source subset, and gives each widget's in-place
 * JavaScript (with declarations typing it as its source is typed) and LuaJIT, or why the Lua can't be made exactly.
 *
 * Two contracts are generated for. The core's (`core`): widgets and `compose` composites, whose effects reach the host
 * with the path they came from. The behavior modules' (`behavior`): modules and hand-written widgets, records of
 * `init`, `step`, readers and a view, whose effects reach the host as they are made.
 */

import { effectsOf, factoryKnown } from './effects.js'
import { printJs } from './js.js'
import { lower } from './lower.js'
import { printLua } from './lua.js'
import { plan } from './plan.js'
import { load, placeOf } from './program.js'
import { checkWidths } from './widths.js'

/** @import { Source } from './program.js' */

/**
 * Where a package's widgets are, and where the generated modules find what they import
 * @typedef {Readonly<{
 *   tsconfig: string,
 *   index: string,
 *   root: string,
 *   header: string,
 *   source: (module: string) => string,
 *   contract?: Contract,
 * }>} Options
 */

/** @typedef {'core' | 'behavior'} Contract */

/**
 * One widget, generated
 * @typedef {Readonly<{ name: string, js: string, dts: string, lua: string | null, luaErrors: readonly string[] }>} Generated
 */

/**
 * @typedef {Readonly<{
 *   diagnostics: readonly string[],
 *   widgets: readonly Generated[],
 *   unplanned: readonly Readonly<{ name: string, reason: string }>[],
 * }>} Generation
 */

/**
 * Checks a package's widgets against the source subset
 * @param {Pick<Options, 'tsconfig' | 'index' | 'root' | 'contract'>} options - Where they are, and their contract
 * @returns {readonly string[]} Every rule broken, as `file:line:column: message`
 */
function check(options) {
  const source = load(options.tsconfig)
  const lowered = lower(source, options.index, options.root, options.contract)
  return [
    ...lowered.diagnostics,
    ...checkWidths(lowered.widgets, source.checker, options.root, lowered.implementations).diagnostics,
  ]
}

/**
 * Generates every widget a package's index exports
 * @param {Options} options - Where they are, and where the output imports from
 * @returns {Generation} What the subset check found (nothing is generated if
 *   it found anything), each widget, and the widgets in the subset the planner can't plan yet, with why
 */
function generate(options) {
  return generateFrom(load(options.tsconfig), options)
}

/**
 * Generates every widget an index exports, from a program already read
 * @param {Source} source - The program
 * @param {Omit<Options, 'tsconfig'>} options - Where the widgets are, and where the output imports from
 * @returns {Generation} As `generate` gives
 */
function generateFrom(source, options) {
  const lowered = lower(source, options.index, options.root, options.contract)
  const widths = checkWidths(lowered.widgets, source.checker, options.root, lowered.implementations)
  if (lowered.diagnostics.length > 0 || widths.diagnostics.length > 0) {
    return { diagnostics: [...lowered.diagnostics, ...widths.diagnostics], unplanned: [], widgets: [] }
  }
  /** @type {{ name: string, reason: string }[]} */
  const unplanned = []
  const plans = lowered.widgets.flatMap((widget) => {
    try {
      return [plan(widget, source.checker)]
    } catch (error) {
      unplanned.push({ name: widget.name, reason: error instanceof Error ? error.message : String(error) })
      return []
    }
  })
  const changing = plans.flatMap((planned) =>
    planned.widget.readers.flatMap(({ fn, name }) =>
      (planned.infos.get(fn)?.consumes.size ?? 0) > 0
        ? [
            `${placeOf(fn.at, options.root)}: the reader \`${name}\` makes records from what it reads: a reader only reads`,
          ]
        : [],
    ),
  )
  if (changing.length > 0) {
    return { diagnostics: changing, unplanned, widgets: [] }
  }
  const effects = new Map(
    plans.map((planned) => [planned.widget.name, effectsOf(planned, factoryKnown(planned), source.checker)]),
  )
  const widgets = plans.map((planned) => {
    const { widget } = planned
    const contract = options.contract ?? 'core'
    const { dts, js } = printJs(planned, { ...options, checker: source.checker, contract }, effects)
    const header = options.header
      .split('\n')
      .map((line) => line.replace(/^\/\/ ?/u, '-- '))
      .join('\n')
    const lua = printLua(planned, source.checker, { contract, header, ranges: widths.ranges }, effects)
    return {
      dts,
      js,
      lua: 'lua' in lua ? lua.lua : null,
      name: widget.name,
      luaErrors: 'refused' in lua ? lua.refused : [],
    }
  })
  return { diagnostics: [], unplanned, widgets }
}

export { check, generate, generateFrom }
