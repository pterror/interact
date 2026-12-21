/**
 * Normalized input matched to commands. Bindings are data: each names its id, its command (whatever the app or a
 * widget acts on), what triggers it through each input ("ctrl+k", "g i", "k:up", "k:hold", "MiddleClick", "south"),
 * and when it applies. A table puts bindings in a scope: a part of the view (a widget, an overlay, the app).
 *
 * An input comes with where it happened (`Where`): the scopes from there outward, each with whether it is a shown
 * modal popup and the conditions that hold in it, and whether text is typed there. Bindings in those scopes run, from
 * the innermost outward, up to and including the innermost modal one: bindings outside an open overlay don't run (the
 * overlay rule), and bindings on the overlay or inside it do.
 *
 * Each input goes through sequences, releases, holds and presses, in that order:
 *
 * - A press that starts or continues a sequence ("g i", each step within `sequenceTimeout`) whose binding applies is
 *   the sequence's, and goes no further; one that completes it runs it. A press that goes on from no sequence is a
 *   press of its own.
 * - A press runs the first binding that applies, which takes it; its auto-repeat runs again, as the press it repeats.
 * - Release bindings (":up") run as the press comes up, found by what it was looked up by as it went down. A binding
 *   that took the press, or its hold, always gets its release, whatever its conditions or scope say, so a hold can't be
 *   left open; another runs only if it is the first that applies and the search comes to it before all of them, bound to
 *   a release or not: a key whose press an inner scope took has no release in an outer one.
 * - Hold bindings (":hold") run once a press has lasted `holdDelay`; tap bindings (":tap") when it comes up before.
 *
 * Scopes are searched innermost first, a scope's tables in their order. In a table, a binding to the exact press (its
 * lookups best first) comes before one bound with `anyModifiers`.
 * A command that runs is an effect; `consume` says the input was taken, so the input source keeps it from the
 * platform. Time is input: the module asks for a timer for holds, and catches up on any that are due before each
 * input, so the order of events is the order of their times.
 */

import { parseBinding } from './binding-parse.js'
import { keyQuery } from './key-parse.js'
import { NO_MODIFIERS, holdsAll, modifierPrefix } from './modifiers.js'
import { pointerButtonNames, wheelDirection } from './mouse-parse.js'
import { padButtonName } from './pad-parse.js'

/** @import { Field, Phase } from './binding-parse.js' */
/** @import { KeySyntax, Query } from './key-parse.js' */
/** @import { Modifiers } from './modifiers.js' */

/** @typedef {number} i53 */

/**
 * A key going down or coming up: UI Events `key` and `code`, the modifiers held, whether it is the platform's
 * auto-repeat, and when (ms, the host's clock)
 * @typedef {Readonly<{
 *   type: 'keyDown' | 'keyUp',
 *   key: string,
 *   code: string,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   repeat: boolean,
 *   now: number,
 * }>} KeyInput
 */

/**
 * A pointer: `button` as UI Events numbers it (0 main, 1 middle, 2 secondary, 3 back, 4 forward); `cancel` and `lost`
 * end every press of the pointer. The point, part and item hit are the renderer's; bindings read the button and
 * modifiers
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: i53,
 *   kind: string,
 *   button: number,
 *   x: number,
 *   y: number,
 *   part: string | null,
 *   item: string | number | null,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   now: number,
 * }>} PointerInput
 */

/**
 * A wheel turned: how far right and down it scrolls, in the renderer's units (px in the DOM, a line or page already
 * converted by the input source)
 * @typedef {Readonly<{
 *   type: 'wheel',
 *   dx: number,
 *   dy: number,
 *   part: string | null,
 *   item: string | number | null,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   now: number,
 * }>} WheelInput
 */

/**
 * A gamepad button going down or up: the pad, and the button's index in the standard layout
 * @typedef {Readonly<{ type: 'padButton', pad: number, button: number, pressed: boolean, now: number }>} PadButtonInput
 */

/**
 * The keyboard stopped reaching this input source (the window lost focus): every key down comes up
 * @typedef {Readonly<{ type: 'keyboardLost', now: number }>} KeyboardLost
 */

/** @typedef {KeyInput | PointerInput | WheelInput | PadButtonInput | KeyboardLost} DeviceInput */

/**
 * One scope an input happened in: its name (a table's `scope`), whether it is a shown modal popup, and the conditions
 * that hold in it now (bindings' `when` and `unless` name them)
 * @typedef {Readonly<{ scope: string, modal: boolean, conditions: readonly string[] }>} Scope
 */

/**
 * Where an input happened: the scopes from there outward (for keys and pads, from what has focus; for a pointer or
 * the wheel, from what it hit), and whether text is typed there
 * @typedef {Readonly<{ path: readonly Scope[], text: boolean }>} Where
 */

/**
 * A binding: a stable id (unique in its table), the command it gives, what triggers it through each input, the
 * conditions of its scope that must hold (`when`) and must not (`unless`), whether it also runs where text is typed,
 * and whether it matches whatever other modifiers are held (its own still required)
 * @template C
 * @typedef {Readonly<{
 *   id: string,
 *   command: C,
 *   keys: readonly string[],
 *   mouse: readonly string[],
 *   pad: readonly string[],
 *   when: readonly string[],
 *   unless: readonly string[],
 *   typing: boolean,
 *   anyModifiers: boolean,
 * }>} Binding
 */

/**
 * Bindings in a scope. Tables of one scope are found in their order: the app's own bindings before a scheme's
 * @template C
 * @typedef {Readonly<{ scope: string, bindings: readonly Binding<C>[] }>} Table
 */

/**
 * How long a press lasts before it is a hold, the most time between a sequence's steps, the pause that ends a wheel
 * gesture (all ms), and how far the wheel turns for one step (the renderer's units)
 * @typedef {Readonly<{ holdDelay: number, sequenceTimeout: number, wheelIdle: number, wheelStep: number }>} Timing
 */

/**
 * @template C
 * @typedef {Timing & Readonly<{ tables: readonly Table<C>[], syntax: KeySyntax }>} BindingsParams
 */

/**
 * An input and where it happened; the time, for a timer asked for; or the tables, changed (rebound, a scheme
 * reordered). Presses that are down keep what they took
 * @template C
 * @typedef {Readonly<{ type: 'input', input: DeviceInput, where: Where }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'tables', tables: readonly Table<C>[] }>} BindingsInput
 */

/**
 * A binding ran: its command, its id and scope, the phase it ran on, and the input and where it was
 * @template C
 * @typedef {Readonly<{
 *   type: 'command',
 *   command: C,
 *   binding: string,
 *   scope: string,
 *   phase: Phase,
 *   input: DeviceInput,
 *   where: Where,
 * }>} CommandEffect
 */

/**
 * The input being handled is the bindings': the input source prevents its default and passes it on no further
 * @typedef {Readonly<{ type: 'consume' }>} Consume
 */

/**
 * Asks the host for a `time` input at `at`
 * @typedef {Readonly<{ type: 'setTimer', at: number }>} SetTimer
 */

/**
 * @template C
 * @typedef {CommandEffect<C> | Consume | SetTimer} BindingsEffect
 */

/**
 * A binding string left out, and why
 * @typedef {Readonly<{ scope: string, binding: string, input: string, error: string }>} BindingError
 */

/**
 * One binding string parsed: its field and phase, its lookup (without modifiers for a binding with `anyModifiers`)
 * and the modifiers it needs, a sequence's steps (each as a lookup), the steps it starts with, and all of them
 * joined; or why it is left out (`error`, `null` when it isn't)
 * @typedef {Readonly<{
 *   input: string,
 *   device: Field,
 *   phase: Phase,
 *   lookup: string,
 *   mods: Modifiers,
 *   steps: readonly string[],
 *   prefixes: readonly string[],
 *   whole: string,
 *   error: string | null,
 * }>} Entry
 */

/**
 * A binding in its table, its strings parsed
 * @template C
 * @typedef {Readonly<{
 *   scope: string,
 *   id: string,
 *   command: C,
 *   when: readonly string[],
 *   unless: readonly string[],
 *   typing: boolean,
 *   loose: boolean,
 *   entries: readonly Entry[],
 * }>} CompiledBinding
 */

/**
 * @template C
 * @typedef {Readonly<{ scope: string, bindings: readonly CompiledBinding<C>[] }>} CompiledTable
 */

/**
 * A binding by its scope and id
 * @typedef {Readonly<{ scope: string, id: string }>} Ref
 */

/**
 * A press going down, or repeating: its id (until it comes up), the pointer it belongs to, what it is looked up by
 * @typedef {Readonly<{
 *   id: string,
 *   device: Field,
 *   pointer: i53 | null,
 *   query: Query,
 *   input: DeviceInput,
 *   where: Where,
 *   now: number,
 *   repeat: boolean,
 * }>} Press
 */

/**
 * A press that is down: what it was looked up by and where, when it went down, whether a sequence took it, the
 * bindings that took it and its hold, and whether it is still being timed for a hold
 * @typedef {Readonly<{
 *   id: string,
 *   device: Field,
 *   pointer: i53 | null,
 *   query: Query,
 *   input: DeviceInput,
 *   where: Where,
 *   at: number,
 *   sequenced: boolean,
 *   took: readonly Ref[],
 *   holding: Ref | null,
 *   timing: boolean,
 * }>} Down
 */

/**
 * A sequence under way: the steps so far, as lookups, and when the last came
 * @typedef {Readonly<{ device: Field, steps: string, at: number }>} Pending
 */

/**
 * A wheel gesture: how far it has turned toward the next step, when it last turned, and whether it is the bindings'
 * (a step no binding took gives the rest of the gesture to the platform)
 * @typedef {Readonly<{ lookup: string, amount: number, last: number, ours: boolean }>} Gesture
 */

/**
 * @template C
 * @typedef {Timing & Readonly<{
 *   tables: readonly CompiledTable<C>[],
 *   syntax: KeySyntax,
 *   downs: readonly Down[],
 *   sequence: Pending | null,
 *   wheels: readonly Gesture[],
 *   timer: number | null,
 * }>} BindingsState
 */

/**
 * @template C
 * @typedef {readonly [BindingsState<C>, readonly BindingsEffect<C>[]]} BindingsResult
 */

/**
 * A press as a step of a sequence: it started or continued one (`binding` null), completed one with a binding that
 * applies, or neither
 * @template C
 * @typedef {Readonly<{ kind: 'none' | 'step', steps: string, binding: CompiledBinding<C> | null }>} SequenceStep
 */

/**
 * Which bindings may run: those in `scopes` (in order) that are owed the input (`owed`), or that are in `open` and
 * apply where it happened
 * @typedef {Readonly<{ scopes: readonly string[], open: readonly string[], owed: readonly Ref[], where: Where }>}
 *   Runnable
 */

/** @type {Timing} */
const defaultTiming = { holdDelay: 500, sequenceTimeout: 1000, wheelIdle: 200, wheelStep: 50 }

/** @type {Consume} */
const CONSUME = { type: 'consume' }

/**
 * One binding string, parsed
 * @param {boolean} loose - Whether its binding has `anyModifiers`
 * @param {Field} device - The field the string is in
 * @param {string} input - The string
 * @param {KeySyntax} syntax - The key syntax on
 * @returns {Entry} It parsed, or why it is left out
 */
function compileInput(loose, device, input, syntax) {
  const parsed = parseBinding(device, input, syntax)
  const head = parsed.steps.at(0)
  const steps = parsed.steps.map((each) => each.lookup)
  const error =
    parsed.error ??
    (head === undefined ? `"${input}" has no steps` : null) ??
    (steps.length > 1 && loose ? `"${input}" is a sequence, which can't match any modifiers` : null)
  return {
    device,
    error,
    input,
    lookup: head === undefined ? '' : loose ? head.bare : head.lookup,
    mods: head === undefined ? NO_MODIFIERS : head.mods,
    phase: parsed.phase,
    prefixes: steps.slice(0, -1).map((_lookup, at) => steps.slice(0, at + 1).join(' ')),
    steps,
    whole: steps.join(' '),
  }
}

/**
 * A binding, its strings parsed
 * @template C
 * @param {string} scope - Its table's scope
 * @param {Binding<C>} binding - The binding
 * @param {KeySyntax} syntax - The key syntax on
 * @returns {CompiledBinding<C>} It parsed
 */
function compileBinding(scope, binding, syntax) {
  const loose = binding.anyModifiers
  return {
    command: binding.command,
    entries: [
      ...binding.keys.map((input) => compileInput(loose, 'keys', input, syntax)),
      ...binding.mouse.map((input) => compileInput(loose, 'mouse', input, syntax)),
      ...binding.pad.map((input) => compileInput(loose, 'pad', input, syntax)),
    ],
    id: binding.id,
    loose,
    scope,
    typing: binding.typing,
    unless: binding.unless,
    when: binding.when,
  }
}

/**
 * @param {Entry} entry - An entry
 * @param {Phase} phase - A phase
 * @param {Field} device - A field
 * @returns {boolean} Whether it is a single step of the phase through the field, and parsed
 */
function isSingle(entry, phase, device) {
  return entry.error === null && entry.phase === phase && entry.device === device && entry.steps.length === 1
}

/**
 * @param {Entry} entry - An entry
 * @param {Field} device - A field
 * @returns {boolean} Whether it is a sequence through the field, and parsed
 */
function isSequence(entry, device) {
  return entry.error === null && entry.phase === 'press' && entry.device === device && entry.steps.length > 1
}

/**
 * A sequence whose start is also a press binding of its own in its table is left out: neither could be told apart
 * @template C
 * @param {Entry} entry - An entry
 * @param {readonly CompiledBinding<C>[]} bindings - Its table's bindings
 * @returns {Entry} The entry, or why it is left out
 */
function withClash(entry, bindings) {
  if (!isSequence(entry, entry.device)) {
    return entry
  }
  const clash = entry.prefixes.find((prefix) =>
    bindings.some(
      (binding) =>
        !binding.loose &&
        binding.entries.some((other) => isSingle(other, 'press', entry.device) && other.lookup === prefix),
    ),
  )
  return clash === undefined ? entry : { ...entry, error: `"${clash}" is both a binding and the start of a sequence` }
}

/**
 * The tables, parsed
 * @template C
 * @param {readonly Table<C>[]} tables - The tables
 * @param {KeySyntax} syntax - The key syntax on
 * @returns {readonly CompiledTable<C>[]} The tables parsed
 */
function compile(tables, syntax) {
  return tables.map((table) => {
    const parsed = table.bindings.map((binding) => compileBinding(table.scope, binding, syntax))
    return {
      bindings: parsed.map((binding) => ({
        ...binding,
        entries: binding.entries.map((entry) => withClash(entry, parsed)),
      })),
      scope: table.scope,
    }
  })
}

/**
 * The scopes whose bindings may run for an input: from where it happened outward, up to and including the innermost
 * modal one
 * @param {Where} where - Where it happened
 * @returns {readonly string[]} The scopes, innermost first
 */
function scopesOf(where) {
  const modal = where.path.findIndex((scope) => scope.modal)
  return (modal === -1 ? where.path : where.path.slice(0, modal + 1)).map((scope) => scope.scope)
}

/**
 * Whether a binding applies where an input happened: its conditions hold in its scope, and it runs where text is
 * typed if text is typed there
 * @template C
 * @param {CompiledBinding<C>} binding - The binding
 * @param {Where} where - Where
 * @returns {boolean} Whether it does
 */
function applies(binding, where) {
  const scope = where.path.find((each) => each.scope === binding.scope)
  const conditions = scope === undefined ? [] : scope.conditions
  return (
    (!where.text || binding.typing) &&
    binding.when.every((condition) => conditions.includes(condition)) &&
    !binding.unless.some((condition) => conditions.includes(condition))
  )
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @param {readonly Ref[]} refs - Some bindings
 * @returns {boolean} Whether it is one of them
 */
function isAmong(binding, refs) {
  return refs.some((ref) => ref.scope === binding.scope && ref.id === binding.id)
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @param {Runnable} runnable - Which may run
 * @returns {boolean} Whether it may run
 */
function mayRun(binding, runnable) {
  return isAmong(binding, runnable.owed) || (runnable.open.includes(binding.scope) && applies(binding, runnable.where))
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @param {Phase} phase - A phase
 * @param {Field} device - A press's field
 * @param {string} lookup - One of the press's lookups (without modifiers, for a binding with `anyModifiers`)
 * @param {Modifiers} mods - The modifiers held
 * @returns {boolean} Whether the binding is bound to the press by that lookup
 */
function isBound(binding, phase, device, lookup, mods) {
  return binding.entries.some(
    (entry) =>
      isSingle(entry, phase, device) && entry.lookup === lookup && (!binding.loose || holdsAll(entry.mods, mods)),
  )
}

/**
 * The first binding of a table that a press runs: exact bindings by the press's lookups best first, then bindings
 * with `anyModifiers` whose own modifiers are held, each in the table's order
 * @template C
 * @param {CompiledTable<C>} table - The table
 * @param {Phase} phase - The phase
 * @param {Field} device - The press's field
 * @param {Query} query - What the press is looked up by
 * @param {Runnable} runnable - Which bindings may run
 * @returns {CompiledBinding<C> | null} The binding, or `null`
 */
function firstInTable(table, phase, device, query, runnable) {
  const exact = query.exact.find((lookup) =>
    table.bindings.some(
      (binding) => !binding.loose && isBound(binding, phase, device, lookup, query.mods) && mayRun(binding, runnable),
    ),
  )
  const loose = query.bare.find((lookup) =>
    table.bindings.some(
      (binding) => binding.loose && isBound(binding, phase, device, lookup, query.mods) && mayRun(binding, runnable),
    ),
  )
  if (exact !== undefined) {
    const found = table.bindings.find(
      (binding) => !binding.loose && isBound(binding, phase, device, exact, query.mods) && mayRun(binding, runnable),
    )
    return found ?? null
  }
  if (loose === undefined) {
    return null
  }
  const found = table.bindings.find(
    (binding) => binding.loose && isBound(binding, phase, device, loose, query.mods) && mayRun(binding, runnable),
  )
  return found ?? null
}

/**
 * The first binding a press runs: by scope, innermost first; in a scope, by table
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Phase} phase - The phase
 * @param {Field} device - The press's field
 * @param {Query} query - What the press is looked up by
 * @param {Runnable} runnable - Which bindings may run
 * @returns {CompiledBinding<C> | null} The binding, or `null`
 */
function firstRunning(state, phase, device, query, runnable) {
  const scope = runnable.scopes.find((name) =>
    state.tables.some((table) => table.scope === name && firstInTable(table, phase, device, query, runnable) !== null),
  )
  if (scope === undefined) {
    return null
  }
  const table = state.tables.find(
    (each) => each.scope === scope && firstInTable(each, phase, device, query, runnable) !== null,
  )
  return table === undefined ? null : firstInTable(table, phase, device, query, runnable)
}

/**
 * The first binding a press runs where it happened
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Phase} phase - The phase
 * @param {Field} device - The press's field
 * @param {Query} query - What the press is looked up by
 * @param {Where} where - Where it happened
 * @returns {CompiledBinding<C> | null} The binding, or `null`
 */
function firstThere(state, phase, device, query, where) {
  const scopes = scopesOf(where)
  return firstRunning(state, phase, device, query, { open: scopes, owed: [], scopes, where })
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Phase} phase - A phase
 * @param {Field} device - A press's field
 * @param {Query} query - What the press is looked up by
 * @param {readonly string[]} scopes - Some scopes
 * @returns {boolean} Whether a binding in those scopes is bound to the press in that phase, whether it applies or not
 */
function anyBound(state, phase, device, query, scopes) {
  return state.tables.some(
    (table) =>
      scopes.includes(table.scope) &&
      table.bindings.some((binding) =>
        (binding.loose ? query.bare : query.exact).some((lookup) =>
          isBound(binding, phase, device, lookup, query.mods),
        ),
      ),
  )
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Ref} ref - A binding
 * @returns {CompiledBinding<C> | null} It, or `null` if the tables no longer have it
 */
function bindingOf(state, ref) {
  const table = state.tables.find(
    (each) => each.scope === ref.scope && each.bindings.some((binding) => binding.id === ref.id),
  )
  if (table === undefined) {
    return null
  }
  const found = table.bindings.find((binding) => binding.id === ref.id)
  return found ?? null
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @returns {Ref} Its scope and id
 */
function refOf(binding) {
  return { id: binding.id, scope: binding.scope }
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - The binding that runs
 * @param {Phase} phase - The phase it runs on
 * @param {DeviceInput} input - The input
 * @param {Where} where - Where it happened
 * @returns {CommandEffect<C>} Its command, as an effect
 */
function commandOf(binding, phase, input, where) {
  return { binding: binding.id, command: binding.command, input, phase, scope: binding.scope, type: 'command', where }
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @param {Field} device - A press's field
 * @param {string} lookup - The press's lookup, after the steps so far
 * @returns {boolean} Whether a sequence of the binding starts with the steps
 */
function startsWith(binding, device, lookup) {
  return binding.entries.some((entry) => isSequence(entry, device) && entry.prefixes.includes(lookup))
}

/**
 * @template C
 * @param {CompiledBinding<C>} binding - A binding
 * @param {Field} device - A press's field
 * @param {string} lookup - The press's lookup, after the steps so far
 * @returns {boolean} Whether a sequence of the binding is the steps
 */
function completes(binding, device, lookup) {
  return binding.entries.some((entry) => isSequence(entry, device) && entry.whole === lookup)
}

/**
 * A press as a step of a sequence, its lookups each after the steps so far if there are any
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {readonly string[]} lookups - The lookups
 * @param {Press} press - The press
 * @param {readonly string[]} scopes - The scopes whose bindings may run
 * @returns {SequenceStep<C>} The steps it makes (it starts or continues a sequence whose binding applies), the binding
 *   it completes, or neither
 */
function sequenceStep(state, lookups, press, scopes) {
  const { device, where } = press
  const started = lookups.find((lookup) =>
    state.tables.some(
      (table) =>
        scopes.includes(table.scope) &&
        table.bindings.some((binding) => startsWith(binding, device, lookup) && applies(binding, where)),
    ),
  )
  if (started !== undefined) {
    return { binding: null, kind: 'step', steps: started }
  }
  const whole = lookups.find((lookup) =>
    state.tables.some(
      (table) =>
        scopes.includes(table.scope) &&
        table.bindings.some((binding) => completes(binding, device, lookup) && applies(binding, where)),
    ),
  )
  /** @type {SequenceStep<C>} */
  const none = { binding: null, kind: 'none', steps: '' }
  if (whole === undefined) {
    return none
  }
  const scope = scopes.find((name) =>
    state.tables.some(
      (table) =>
        table.scope === name &&
        table.bindings.some((binding) => completes(binding, device, whole) && applies(binding, where)),
    ),
  )
  if (scope === undefined) {
    return none
  }
  const table = state.tables.find(
    (each) =>
      each.scope === scope &&
      each.bindings.some((binding) => completes(binding, device, whole) && applies(binding, where)),
  )
  if (table === undefined) {
    return none
  }
  const completed = table.bindings.find((binding) => completes(binding, device, whole) && applies(binding, where))
  return completed === undefined ? none : { binding: completed, kind: 'step', steps: whole }
}

/**
 * @param {Press} press - A press going down
 * @param {boolean} sequenced - Whether a sequence took it
 * @param {boolean} timing - Whether it is timed for a hold
 * @param {readonly Ref[]} took - The bindings that took it
 * @returns {Down} It, down
 */
function downOf(press, sequenced, timing, took) {
  return {
    at: press.now,
    device: press.device,
    holding: null,
    id: press.id,
    input: press.input,
    pointer: press.pointer,
    query: press.query,
    sequenced,
    timing,
    took,
    where: press.where,
  }
}

/**
 * A press repeating: it runs as the press it repeats (its lookups, and whether text was typed where it went down)
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Down} down - The press it repeats
 * @param {Press} press - The repeat
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function repeated(state, down, press) {
  if (down.sequenced) {
    return [state, [CONSUME]]
  }
  const where = { ...press.where, text: down.where.text }
  const chosen = firstThere(state, 'press', down.device, down.query, where)
  if (chosen === null) {
    return [state, []]
  }
  const took = isAmong(chosen, down.took) ? down.took : [...down.took, refOf(chosen)]
  return [
    { ...state, downs: state.downs.map((each) => (each.id === down.id ? { ...each, took } : each)) },
    [commandOf(chosen, 'press', press.input, where), CONSUME],
  ]
}

/**
 * A press going down: as a step of a sequence, timed for its hold, and run
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Press} press - The press
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function pressDown(state, press) {
  const known = state.downs.find((down) => down.id === press.id)
  if (press.repeat && known !== undefined) {
    return repeated(state, known, press)
  }
  const scopes = scopesOf(press.where)
  const pending = state.sequence
  const mine = pending !== null && pending.device === press.device
  const before = pending !== null && mine && press.now - pending.at <= state.sequenceTimeout ? pending.steps : ''
  const cleared = {
    ...state,
    downs: state.downs.filter((down) => down.id !== press.id),
    sequence: mine ? null : pending,
  }
  const tries =
    before === '' ? [press.query.exact] : [press.query.exact.map((lookup) => `${before} ${lookup}`), press.query.exact]
  const stepped = tries
    .map((lookups) => sequenceStep(cleared, lookups, press, scopes))
    .find((each) => each.kind === 'step')
  if (stepped !== undefined) {
    const downs = [...cleared.downs, downOf(press, true, false, [])]
    if (stepped.binding === null) {
      return [{ ...cleared, downs, sequence: { at: press.now, device: press.device, steps: stepped.steps } }, [CONSUME]]
    }
    return [{ ...cleared, downs }, [commandOf(stepped.binding, 'press', press.input, press.where), CONSUME]]
  }
  const timing =
    anyBound(cleared, 'hold', press.device, press.query, scopes) ||
    anyBound(cleared, 'tap', press.device, press.query, scopes)
  const chosen = firstThere(cleared, 'press', press.device, press.query, press.where)
  const down = downOf(press, false, timing, chosen === null ? [] : [refOf(chosen)])
  return [
    { ...cleared, downs: [...cleared.downs, down] },
    chosen === null ? [] : [commandOf(chosen, 'press', press.input, press.where), CONSUME],
  ]
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {readonly string[]} scopes - The scopes searched, innermost first
 * @param {CompiledBinding<C>} binding - A binding
 * @param {readonly Ref[]} refs - Other bindings
 * @returns {boolean} Whether a search of those scopes, a scope's tables in their order, finds it before all of them,
 *   bound to the press or not
 */
function comesBefore(state, scopes, binding, refs) {
  const order = scopes.flatMap((scope) =>
    state.tables.filter((table) => table.scope === scope).flatMap((table) => table.bindings.map(refOf)),
  )
  const at = order.findIndex((ref) => ref.scope === binding.scope && ref.id === binding.id)
  return refs.every((ref) => {
    const other = order.findIndex((one) => one.scope === ref.scope && one.id === ref.id)
    return other === -1 || at < other
  })
}

/**
 * A press coming up: its release bindings, then its tap. Every binding that took the press or its hold runs, if it
 * has a release; another runs only if it comes before them all and applies where the press came up
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {string} id - The press
 * @param {DeviceInput} input - The input that ends it
 * @param {Where} where - Where it came up
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function release(state, id, input, where) {
  const down = state.downs.find((each) => each.id === id)
  if (down === undefined) {
    return [state, []]
  }
  const after = { ...state, downs: state.downs.filter((each) => each.id !== id) }
  if (down.sequenced) {
    return [after, []]
  }
  const at = down.device === 'keys' ? where : { ...where, text: false }
  const took = down.holding === null ? down.took : [...down.took, down.holding]
  const owed = took.filter(
    (ref, index) => took.findIndex((other) => other.scope === ref.scope && other.id === ref.id) === index,
  )
  const open = scopesOf(at)
  const owedScopes = owed.map((ref) => ref.scope).filter((scope) => !open.includes(scope))
  const scopes = [...open, ...owedScopes]
  const first = firstRunning(after, 'up', down.device, down.query, { open, owed, scopes, where: at })
  const leader = first === null || isAmong(first, owed) || !comesBefore(after, scopes, first, owed) ? null : first
  const releasing = owed
    .map((ref) => bindingOf(after, ref))
    .filter((binding) => binding !== null)
    .filter((binding) =>
      (binding.loose ? down.query.bare : down.query.exact).some((lookup) =>
        isBound(binding, 'up', down.device, lookup, down.query.mods),
      ),
    )
  const tap = down.timing ? firstThere(after, 'tap', down.device, down.query, at) : null
  const ran = [
    ...(leader === null ? [] : [commandOf(leader, 'up', input, at)]),
    ...releasing.map((binding) => commandOf(binding, 'up', input, at)),
    ...(tap === null ? [] : [commandOf(tap, 'tap', input, at)]),
  ]
  return [after, ran.length === 0 ? [] : [...ran, CONSUME]]
}

/**
 * Several presses coming up at once, each where it went down (a pointer lost, the keyboard lost): only their bindings'
 * commands, as there is no one input to consume
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {readonly Down[]} downs - The presses
 * @param {DeviceInput} input - The input that ends them
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function releaseAll(state, downs, input) {
  /** @type {Readonly<{ state: BindingsState<C>, effects: readonly BindingsEffect<C>[] }>} */
  const start = { effects: [], state }
  const ended = downs.reduce((made, down) => {
    const [next, effects] = release(made.state, down.id, input, { ...down.where, text: false })
    return { effects: [...made.effects, ...effects.filter((effect) => effect.type !== 'consume')], state: next }
  }, start)
  return [ended.state, ended.effects]
}

/**
 * A press's hold, once it has lasted `holdDelay`
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {Down} down - The press
 * @returns {Readonly<{ down: Down, effect: CommandEffect<C> | null }>} It, timed no longer, and its hold binding's
 *   command, if one applies
 */
function holdOf(state, down) {
  const chosen = firstThere(state, 'hold', down.device, down.query, down.where)
  return {
    down: { ...down, holding: chosen === null ? null : refOf(chosen), timing: false },
    effect: chosen === null ? null : commandOf(chosen, 'hold', down.input, down.where),
  }
}

/**
 * Runs the holds that are due
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {number} now - The time
 * @returns {BindingsResult<C>} The state after, and the holds that ran
 */
function due(state, now) {
  const timed = state.downs.map((down) =>
    down.timing && down.at + state.holdDelay <= now ? holdOf(state, down) : { down, effect: null },
  )
  return [
    { ...state, downs: timed.map((one) => one.down) },
    timed.map((one) => one.effect).filter((effect) => effect !== null),
  ]
}

/**
 * Asks for a timer at the next hold, if it hasn't asked for one then
 * @template C
 * @param {BindingsResult<C>} result - A step's result
 * @returns {BindingsResult<C>} The result, with the timer
 */
function withTimer(result) {
  const [state, effects] = result
  const deadlines = state.downs.filter((down) => down.timing).map((down) => down.at + state.holdDelay)
  const earliest = deadlines.at(0)
  const next = earliest === undefined ? null : deadlines.reduce((soonest, at) => Math.min(soonest, at), earliest)
  if (next === state.timer) {
    return result
  }
  return [{ ...state, timer: next }, next === null ? effects : [...effects, { at: next, type: 'setTimer' }]]
}

/**
 * @param {Readonly<{ alt: boolean, ctrl: boolean, meta: boolean, shift: boolean }>} input - An input with modifiers
 * @returns {Modifiers} The modifiers held
 */
function modifiersOf(input) {
  return { alt: input.alt, ctrl: input.ctrl, meta: input.meta, shift: input.shift }
}

/**
 * @param {readonly string[]} names - A mouse button or scroll direction, as lookups name it, first the most particular
 * @param {Modifiers} mods - The modifiers held
 * @returns {Query} Its lookups
 */
function mouseQuery(names, mods) {
  return { bare: names, exact: names.map((name) => `${modifierPrefix(mods)}${name}`), mods }
}

/**
 * Modifier keys alone never press: Shift, to type "G", mustn't break off a sequence
 * @param {string} key - A key, as UI Events' `key` names it
 * @returns {boolean} Whether it is a modifier key
 */
function isModifierKey(key) {
  return key === 'Alt' || key === 'Control' || key === 'Meta' || key === 'Shift'
}

/**
 * @param {KeyInput} input - A key input
 * @returns {string} The id of its press: its physical key, or its key where the platform gives no physical key
 */
function keyIdOf(input) {
  return `key:${input.code === '' ? input.key : input.code}`
}

/**
 * A pointer input: a button going down or up, or every button of the pointer ending
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {PointerInput} input - The input
 * @param {Where} where - Where it happened
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function pointer(state, input, where) {
  const names = pointerButtonNames(input.button, input.kind)
  const name = names.at(-1) ?? ''
  const id = `mouse:${String(input.pointer)}:${name}`
  const at = { ...where, text: false }
  switch (input.phase) {
    case 'down': {
      return name === ''
        ? [state, []]
        : pressDown(state, {
            device: 'mouse',
            id,
            input,
            now: input.now,
            pointer: input.pointer,
            query: mouseQuery(names, modifiersOf(input)),
            repeat: false,
            where: at,
          })
    }
    case 'up': {
      return name === '' ? [state, []] : release(state, id, input, at)
    }
    case 'move': {
      return [state, []]
    }
    case 'cancel':
    case 'lost': {
      return releaseAll(
        state,
        state.downs.filter((down) => down.pointer === input.pointer),
        input,
      )
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * The wheel as steps: a press and release for each `wheelStep` turned, one per input so a flick doesn't make a burst.
 * The platform holds still during a gesture a binding applies to, and a pause of `wheelIdle` ends it
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {WheelInput} input - The input
 * @param {Where} where - Where it happened
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function wheel(state, input, where) {
  const direction = wheelDirection(input.dx, input.dy)
  if (direction === '') {
    return [state, []]
  }
  const mods = modifiersOf(input)
  const query = mouseQuery([direction], mods)
  const lookup = `${modifierPrefix(mods)}${direction}`
  const at = { ...where, text: false }
  if (firstThere(state, 'press', 'mouse', query, at) === null) {
    return [state, []]
  }
  const going = state.wheels.find((gesture) => gesture.lookup === lookup)
  const gesture =
    going === undefined || input.now - going.last > state.wheelIdle
      ? { amount: 0, last: input.now, lookup, ours: true }
      : { ...going, last: input.now }
  const others = state.wheels.filter((each) => each.lookup !== lookup)
  if (!gesture.ours) {
    return [{ ...state, wheels: [...others, gesture] }, []]
  }
  const scrolled = gesture.amount + Math.abs(input.dy === 0 ? input.dx : input.dy)
  const amount = scrolled < state.wheelStep ? scrolled : Math.min(scrolled - state.wheelStep, state.wheelStep)
  if (scrolled < state.wheelStep) {
    return [{ ...state, wheels: [...others, { ...gesture, amount }] }, [CONSUME]]
  }
  const id = `wheel:${lookup}`
  const [pressed, down] = pressDown(state, {
    device: 'mouse',
    id,
    input,
    now: input.now,
    pointer: null,
    query,
    repeat: false,
    where: at,
  })
  const [released, up] = release(pressed, id, input, at)
  const ours = down.some((effect) => effect.type === 'consume')
  return [
    { ...released, wheels: [...others, { ...gesture, amount, ours }] },
    [...[...down, ...up].filter((effect) => effect.type !== 'consume'), CONSUME],
  ]
}

/**
 * An input, after the holds due by its time
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {DeviceInput} input - The input
 * @param {Where} where - Where it happened
 * @returns {BindingsResult<C>} The state after, and what ran
 */
function deviceStep(state, input, where) {
  switch (input.type) {
    case 'keyDown': {
      return isModifierKey(input.key)
        ? [state, []]
        : pressDown(state, {
            device: 'keys',
            id: keyIdOf(input),
            input,
            now: input.now,
            pointer: null,
            query: keyQuery(input, state.syntax),
            repeat: input.repeat,
            where,
          })
    }
    case 'keyUp': {
      return release(state, keyIdOf(input), input, where)
    }
    case 'pointer': {
      return pointer(state, input, where)
    }
    case 'wheel': {
      return wheel(state, input, where)
    }
    case 'padButton': {
      const name = padButtonName(input.button)
      const id = `pad:${String(input.pad)}:${String(input.button)}`
      const at = { ...where, text: false }
      if (name === '') {
        return [state, []]
      }
      return input.pressed
        ? pressDown(state, {
            device: 'pad',
            id,
            input,
            now: input.now,
            pointer: null,
            query: { bare: [name], exact: [name], mods: NO_MODIFIERS },
            repeat: false,
            where: at,
          })
        : release(state, id, input, at)
    }
    case 'keyboardLost': {
      return releaseAll(
        state,
        state.downs.filter((down) => down.device === 'keys'),
        input,
      )
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C
 * @param {BindingsParams<C>} params - The tables, the key syntax on, and the timing (`defaultTiming`)
 * @returns {BindingsResult<C>} The first state: no press down
 */
function init(params) {
  return [
    {
      downs: [],
      holdDelay: params.holdDelay,
      sequence: null,
      sequenceTimeout: params.sequenceTimeout,
      syntax: params.syntax,
      tables: compile(params.tables, params.syntax),
      timer: null,
      wheelIdle: params.wheelIdle,
      wheelStep: params.wheelStep,
      wheels: [],
    },
    [],
  ]
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {BindingsInput<C>} input - An input and where it happened, the time, or the tables changed
 * @returns {BindingsResult<C>} The state after, the commands that ran, and the input taken
 */
function step(state, input) {
  switch (input.type) {
    case 'input': {
      const [ready, holds] = due(state, input.input.now)
      const [after, made] = deviceStep(ready, input.input, input.where)
      return withTimer([after, [...holds, ...made]])
    }
    case 'time': {
      return withTimer(due(state, input.now))
    }
    case 'tables': {
      return withTimer([{ ...state, tables: compile(input.tables, state.syntax) }, []])
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {string} scope - A table's scope
 * @param {string} id - A binding in it
 * @returns {boolean} Whether a press the binding took, or whose hold it is, is down (a movement key held)
 */
function held(state, scope, id) {
  return state.downs.some((down) =>
    [...down.took, ...(down.holding === null ? [] : [down.holding])].some(
      (ref) => ref.scope === scope && ref.id === id,
    ),
  )
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {number} now - The time
 * @returns {string} The steps of the sequence under way, as lookups ("g", "ctrl+k"); `''` for none
 */
function pendingSequence(state, now) {
  const pending = state.sequence
  return pending !== null && now - pending.at <= state.sequenceTimeout ? pending.steps : ''
}

/**
 * @template C
 * @param {BindingsState<C>} state - The state
 * @param {string} scope - A table's scope
 * @param {string} id - A binding in it
 * @returns {readonly BindingError[]} The binding's strings left out of the tables, and why
 */
function errors(state, scope, id) {
  const binding = bindingOf(state, { id, scope })
  return (binding === null ? [] : binding.entries)
    .filter((entry) => entry.error !== null)
    .map((entry) => ({ binding: id, error: entry.error ?? '', input: entry.input, scope }))
}

const bindings = { errors, held, init, pendingSequence, step }

export { bindings, defaultTiming }
