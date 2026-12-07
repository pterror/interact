/**
 * What the bindings tests share: bindings with their defaults filled in, where an input happens, and the bindings
 * module driven by normalized input on a clock of the test's own, which delivers the timers the module asks for.
 */

import { bindings, defaultTiming } from '../src/bindings.js'

/**
 * @import { Binding, BindingsEffect, BindingsState, DeviceInput, Scope, Table, Timing, Where } from '../src/bindings.js'
 * @import { KeySyntax } from '../src/key-parse.js'
 */

/** @type {KeySyntax} */
const SYNTAX = { aliases: false, mac: false, printable: false, symbols: false }

/**
 * A binding whose command is its id
 * @param {string} id - Its id
 * @param {Partial<Omit<Binding<string>, 'id'>>} [fields] - What it doesn't leave as none
 * @returns {Binding<string>} It
 */
function bind(id, fields = {}) {
  return {
    anyModifiers: false,
    command: id,
    id,
    keys: [],
    mouse: [],
    pad: [],
    typing: false,
    unless: [],
    when: [],
    ...fields,
  }
}

/**
 * A scope
 * @param {string} name - Its name
 * @param {Readonly<{ modal?: boolean, conditions?: readonly string[] }>} [fields] - Whether it is a modal popup, and
 *   the conditions that hold in it
 * @returns {Scope} It
 */
function scope(name, { conditions = [], modal = false } = {}) {
  return { conditions, modal, scope: name }
}

/** Where inputs happen unless a test says: in the app, typing no text */
const APP = { path: [scope('app')], text: false }

/**
 * A key's code as a US keyboard has it, for a letter or digit
 * @param {string} key - The key
 * @returns {string} Its code
 */
function codeOf(key) {
  if (/^[a-z]$/iu.test(key)) {
    return `Key${key.toUpperCase()}`
  }
  return /^\d$/u.test(key) ? `Digit${key}` : key
}

/**
 * @typedef {Readonly<{
 *   code?: string,
 *   alt?: boolean,
 *   ctrl?: boolean,
 *   meta?: boolean,
 *   shift?: boolean,
 *   repeat?: boolean,
 *   where?: Where,
 * }>} KeyOptions
 */

/**
 * The bindings module run on a clock: it hands inputs over, keeps the commands that ran (as `command:phase`), and
 * delivers each timer the module asks for once the clock reaches it
 * @param {readonly Table<string>[]} tables - The tables
 * @param {Readonly<{ syntax?: Partial<KeySyntax>, timing?: Partial<Timing> }>} [options] - Key syntax and timing to
 *   change
 * @returns {Readonly<{
 *   state: () => BindingsState<string>,
 *   ran: string[],
 *   send: (input: DeviceInput, where?: Where) => readonly BindingsEffect<string>[],
 *   down: (key: string, options?: KeyOptions) => readonly BindingsEffect<string>[],
 *   up: (key: string, options?: KeyOptions) => readonly BindingsEffect<string>[],
 *   tap: (key: string, options?: KeyOptions) => readonly BindingsEffect<string>[],
 *   wait: (ms: number) => readonly BindingsEffect<string>[],
 *   now: () => number,
 *   tables: (tables: readonly Table<string>[]) => void,
 *   effects: BindingsEffect<string>[],
 * }>} The run
 */
function run(tables, options = {}) {
  let [state] = bindings.init({
    ...defaultTiming,
    ...options.timing,
    syntax: { ...SYNTAX, ...options.syntax },
    tables,
  })
  let now = 0
  /** @type {number[]} */
  const timers = []
  /** @type {string[]} */
  const ran = []
  /** @type {BindingsEffect<string>[]} */
  const effects = []
  /**
   * @param {import('../src/bindings.js').BindingsInput<string>} input - An input
   * @returns {readonly BindingsEffect<string>[]} Its effects
   */
  const step = (input) => {
    const [next, made] = bindings.step(state, input)
    state = next
    for (const effect of made) {
      if (effect.type === 'command') {
        ran.push(`${effect.command}:${effect.phase}`)
      } else if (effect.type === 'setTimer') {
        timers.push(effect.at)
      }
    }
    effects.push(...made)
    return made
  }
  /**
   * @param {'keyDown' | 'keyUp'} type - Down or up
   * @param {string} name - The key
   * @param {KeyOptions} fields - The rest of it
   * @returns {readonly BindingsEffect<string>[]} Its effects
   */
  const key = (type, name, fields) =>
    step({
      input: {
        alt: fields.alt ?? false,
        code: fields.code ?? codeOf(name),
        ctrl: fields.ctrl ?? false,
        key: name,
        meta: fields.meta ?? false,
        now,
        repeat: fields.repeat ?? false,
        shift: fields.shift ?? false,
        type,
      },
      type: 'input',
      where: fields.where ?? APP,
    })
  return {
    down: (name, fields = {}) => key('keyDown', name, fields),
    effects,
    now: () => now,
    ran,
    send: (input, where = APP) => step({ input, type: 'input', where }),
    state: () => state,
    tables(next) {
      step({ tables: next, type: 'tables' })
    },
    tap(name, fields = {}) {
      const made = key('keyDown', name, fields)
      key('keyUp', name, fields)
      return made
    },
    up: (name, fields = {}) => key('keyUp', name, fields),
    wait(ms) {
      const until = now + ms
      /** @type {BindingsEffect<string>[]} */
      const made = []
      for (;;) {
        const next = timers.filter((at) => at <= until).toSorted((a, b) => a - b)[0]
        if (next === undefined) {
          break
        }
        timers.splice(timers.indexOf(next), 1)
        now = Math.max(now, next)
        made.push(...step({ now, type: 'time' }))
      }
      now = until
      return made
    },
  }
}

/**
 * @param {readonly BindingsEffect<string>[]} effects - Effects
 * @returns {boolean} Whether they consume the input
 */
function consumed(effects) {
  return effects.some((effect) => effect.type === 'consume')
}

export { APP, SYNTAX, bind, consumed, run, scope }
