/**
 * Control schemes as starting guesses, resolved per input in context by what the person turns out to mean. A scheme
 * is bindings by command id (CUA, the Mac's, vim, emacs, the app's own). What is learned is not which scheme a person
 * "is" but what they mean by each input where they press it, so a person who mixes vim and emacs is no special case.
 *
 * - `schemeTable` makes the bindings: one per meaning of each input (a scheme's command bound to it), each with its
 *   command's conditions, so an input whose native meaning doesn't apply falls to another scheme's. Their command is a
 *   `SchemeCommand` holding every meaning of the input. A disabled scheme means nothing, native included. Custom
 *   bindings are configured, never inferred: the app puts its own table ahead of this one in the scope.
 * - The `schemes` module chooses among the meanings that apply when one of these runs. The native scheme (the
 *   platform's) wins by default: it starts `margin` ahead. Where both have a meaning, another wins only through
 *   evidence: each time a meaning runs, carrying on counts for it (the next choice, or `settle` ms with nothing), and a
 *   revert right after (a `reverts` command, or a `reverted` input for one bound elsewhere) counts against it. A
 *   scheme's evidence over its other inputs counts a little (`cohesion`), as a scheme is a guess about which bindings
 *   go together; one distinctive input counts for little on its own. It keeps adapting: each record in a context
 *   multiplies an older record's weight by `keep`, so recent evidence outweighs old. Evidence is plain data the app
 *   keeps (each change is a `keep` effect).
 */

/** @import { Field } from './binding-parse.js' */
/** @import { Binding, Where } from './bindings.js' */

/** @typedef {number} i53 */

/**
 * One scheme's bindings of one command
 * @typedef {Readonly<{ id: string, keys: readonly string[], mouse: readonly string[], pad: readonly string[] }>}
 *   SchemeBinding
 */

/**
 * A scheme: its name, and its bindings by command id
 * @typedef {Readonly<{ name: string, bindings: readonly SchemeBinding[] }>} Scheme
 */

/**
 * A command the schemes bind: its id, the conditions of its scope that must hold and must not, and whether it also
 * runs where text is typed
 * @typedef {Readonly<{ id: string, when: readonly string[], unless: readonly string[], typing: boolean }>} SchemeRule
 */

/**
 * One meaning of an input: a scheme's command, with the command's conditions
 * @typedef {SchemeRule & Readonly<{ scheme: string }>} Meaning
 */

/**
 * What a scheme binding gives when it runs: its input (`field` and the string as the schemes write it), and every
 * meaning the input has in the schemes on
 * @typedef {Readonly<{ type: 'scheme', field: Field, input: string, meanings: readonly Meaning[] }>} SchemeCommand
 */

/**
 * One scheme's meaning of one input in one context: its weight, as of the context's clock then
 * @typedef {Readonly<{ context: string, scheme: string, input: string, weight: number, at: i53 }>} EvidenceRecord
 */

/**
 * Every context's evidence: its clock (how many records it has had), and the records
 * @typedef {Readonly<{ clocks: readonly Readonly<{ context: string, clock: i53 }>[], records: readonly EvidenceRecord[] }>}
 *   Evidence
 */

/**
 * How far ahead the native scheme starts, how much a scheme's other inputs count, how long (ms) after a meaning runs
 * with nothing else done it counts as carried on, and what each later record in a context multiplies a record's
 * weight by
 * @typedef {Readonly<{ margin: number, cohesion: number, settle: number, keep: number }>} SchemeTuning
 */

/**
 * The native scheme's name, the commands whose running reverts what ran before (undo, cancel), the tuning, and the
 * evidence kept before (`{ clocks: [], records: [] }` at first)
 * @typedef {SchemeTuning & Readonly<{ native: string, reverts: readonly string[], evidence: Evidence }>} SchemesParams
 */

/**
 * What ran last, until it is counted for or against
 * @typedef {Readonly<{ scheme: string, input: string, context: string }>} Last
 */

/**
 * @typedef {SchemesParams & Readonly<{ last: Last | null, settleAt: number | null }>} SchemesState
 */

/**
 * `choose`: a scheme binding ran (its command, its scope and where, as the bindings' command effect has them), in a
 * context the app names (an opaque key: what has focus, a mode). `time`: for a timer asked for. `reverted`: what ran
 * last was undone by a command bound elsewhere. `stop`: what ran last counts as carried on
 * @typedef {Readonly<{
 *   type: 'choose',
 *   command: SchemeCommand,
 *   scope: string,
 *   where: Where,
 *   context: string,
 *   now: number,
 * }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'reverted' }>
 *   | Readonly<{ type: 'stop' }>} SchemesInput
 */

/**
 * `run`: the meaning chosen; the app runs the command `id`. `keep`: the evidence changed. `setTimer`: a `time` input
 * is wanted at `at`
 * @typedef {Readonly<{ type: 'run', id: string, scheme: string }>
 *   | Readonly<{ type: 'keep', evidence: Evidence }>
 *   | Readonly<{ type: 'setTimer', at: number }>} SchemesEffect
 */

/** @typedef {readonly [SchemesState, readonly SchemesEffect[]]} SchemesResult */

/**
 * @typedef {Readonly<{ schemes: readonly Scheme[], commands: readonly SchemeRule[], disabled: readonly string[] }>}
 *   SchemeTableParams
 */

/**
 * The tuning settled with the owner: native 2 ahead, other inputs counting 0.1, carried on after 3 s, and a record
 * halving after 100 more in its context (0.99309… is 2 ** (-1 / 100))
 * @type {SchemeTuning}
 */
const defaultSchemeTuning = { cohesion: 0.1, keep: 0.9930924954370359, margin: 2, settle: 3000 }

/** @type {readonly Field[]} */
const FIELDS = ['keys', 'mouse', 'pad']

/**
 * @param {SchemeBinding} binding - A scheme's binding of a command
 * @param {Field} field - A field
 * @returns {readonly string[]} Its inputs in the field
 */
function inputsOf(binding, field) {
  if (field === 'keys') {
    return binding.keys
  }
  return field === 'mouse' ? binding.mouse : binding.pad
}

/**
 * The meanings of one input in the schemes on
 * @param {readonly Scheme[]} schemes - The schemes on
 * @param {readonly SchemeRule[]} commands - The commands the app has
 * @param {Field} field - The input's field
 * @param {string} input - The input
 * @returns {readonly Meaning[]} Its meanings, in the schemes' order
 */
function meaningsOf(schemes, commands, field, input) {
  return schemes.flatMap((scheme) =>
    scheme.bindings
      .filter((binding) => inputsOf(binding, field).includes(input))
      .flatMap((binding) => {
        const rule = commands.find((command) => command.id === binding.id)
        return rule === undefined ? [] : [{ ...rule, scheme: scheme.name }]
      }),
  )
}

/**
 * The bindings for some schemes: one per meaning of each input, in the schemes' order. Made once, when the schemes
 * change, so it is outside the code generator's subset (it flattens lists, which the subset can't)
 * @param {SchemeTableParams} params - The schemes; the commands the app has (a scheme's binding of a command it lacks
 *   is left out); and the schemes the person turned off
 * @returns {readonly Binding<SchemeCommand>[]} The bindings, for a table; each id is `field input scheme command`
 */
function schemeTable(params) {
  const on = params.schemes.filter((scheme) => !params.disabled.includes(scheme.name))
  return FIELDS.flatMap((field) => {
    const written = on.flatMap((scheme) => scheme.bindings.flatMap((binding) => inputsOf(binding, field)))
    return written
      .filter((input, at) => written.indexOf(input) === at)
      .flatMap((input) => {
        const meanings = meaningsOf(on, params.commands, field, input)
        /** @type {SchemeCommand} */
        const command = { field, input, meanings, type: 'scheme' }
        return meanings.map((meaning) => ({
          anyModifiers: false,
          command,
          id: `${field} ${input} ${meaning.scheme} ${meaning.id}`,
          keys: field === 'keys' ? [input] : [],
          mouse: field === 'mouse' ? [input] : [],
          pad: field === 'pad' ? [input] : [],
          typing: meaning.typing,
          unless: meaning.unless,
          when: meaning.when,
        }))
      })
  })
}

/**
 * `base` to a whole power, by squaring: the same in every language with IEEE doubles
 * @param {number} base - The base
 * @param {number} exponent - The power, a whole number, 0 or more
 * @returns {number} The result
 */
function power(base, exponent) {
  let result = 1
  let factor = base
  let left = exponent
  while (left > 0) {
    if (left % 2 === 1) {
      result *= factor
    }
    factor *= factor
    left = Math.floor(left / 2)
  }
  return result
}

/**
 * @param {Evidence} kept - The evidence
 * @param {string} context - A context
 * @returns {i53} How many records it has had
 */
function clockOf(kept, context) {
  const found = kept.clocks.find((each) => each.context === context)
  return found === undefined ? 0 : found.clock
}

/**
 * @param {SchemesState} state - The state
 * @param {EvidenceRecord} record - A record
 * @returns {number} Its weight now
 */
function weightOf(state, record) {
  return record.weight * power(state.keep, clockOf(state.evidence, record.context) - record.at)
}

/**
 * How strongly the person means a scheme's meaning of an input in a context
 * @param {SchemesState} state - The state
 * @param {string} scheme - The scheme
 * @param {string} input - The input
 * @param {string} context - The context
 * @returns {number} Native's head start, the evidence for this meaning, and a little of the scheme's other evidence
 */
function score(state, scheme, input, context) {
  const records = state.evidence.records.filter((record) => record.context === context && record.scheme === scheme)
  const own = records.find((record) => record.input === input)
  return (
    (scheme === state.native ? state.margin : 0) +
    (own === undefined ? 0 : weightOf(state, own)) +
    state.cohesion * records.reduce((sum, record) => sum + weightOf(state, record), 0)
  )
}

/**
 * The meaning the person most likely means; the first of those that score the same
 * @param {SchemesState} state - The state
 * @param {readonly Meaning[]} choices - The meanings that apply
 * @param {Meaning} first - The first of them
 * @param {string} input - The input
 * @param {string} context - The context
 * @returns {Meaning} The meaning
 */
function best(state, choices, first, input, context) {
  return choices.reduce(
    (top, meaning) =>
      score(state, meaning.scheme, input, context) > score(state, top.scheme, input, context) ? meaning : top,
    first,
  )
}

/**
 * Counts what ran last, for or against
 * @param {SchemesState} state - The state
 * @param {number} weight - 1 carried on, -1 reverted
 * @returns {SchemesResult} The state, with nothing left to count, and the evidence to keep
 */
function conclude(state, weight) {
  const { last } = state
  if (last === null) {
    return [{ ...state, settleAt: null }, []]
  }
  const kept = state.evidence
  const clock = clockOf(kept, last.context) + 1
  const old = kept.records.find(
    (record) => record.context === last.context && record.scheme === last.scheme && record.input === last.input,
  )
  const before = old === undefined ? 0 : old.weight * power(state.keep, clock - old.at)
  /** @type {Evidence} */
  const after = {
    clocks: [...kept.clocks.filter((each) => each.context !== last.context), { clock, context: last.context }],
    records: [
      ...kept.records.filter(
        (record) => record.context !== last.context || record.scheme !== last.scheme || record.input !== last.input,
      ),
      { at: clock, context: last.context, input: last.input, scheme: last.scheme, weight: before + weight },
    ],
  }
  return [{ ...state, evidence: after, last: null, settleAt: null }, [{ evidence: after, type: 'keep' }]]
}

/**
 * Chooses a meaning for a scheme binding that ran. A meaning that doesn't revert what ran before carries on from it,
 * which may change what this one means, so it is chosen again after counting
 * @param {SchemesState} state - The state
 * @param {Extract<SchemesInput, { type: 'choose' }>} input - The binding that ran
 * @returns {SchemesResult} The state after, the meaning, and the evidence to keep
 */
function choose(state, input) {
  const { command, context, where } = input
  const scope = where.path.find((each) => each.scope === input.scope)
  const conditions = scope === undefined ? [] : scope.conditions
  const choices = command.meanings.filter(
    (meaning) =>
      (!where.text || meaning.typing) &&
      meaning.when.every((condition) => conditions.includes(condition)) &&
      !meaning.unless.some((condition) => conditions.includes(condition)),
  )
  const first = choices.at(0)
  if (first === undefined) {
    return [state, []]
  }
  const key = `${command.field}:${command.input}`
  const guess = best(state, choices, first, key, context)
  const reverts = state.reverts.includes(guess.id)
  const [counted, kept] = conclude(state, reverts ? -1 : 1)
  const chosen = reverts ? guess : best(counted, choices, first, key, context)
  const settleAt = input.now + state.settle
  return [
    { ...counted, last: { context, input: key, scheme: chosen.scheme }, settleAt },
    [...kept, { id: chosen.id, scheme: chosen.scheme, type: 'run' }, { at: settleAt, type: 'setTimer' }],
  ]
}

/**
 * @param {SchemesParams} params - The native scheme, the reverting commands, the tuning (`defaultSchemeTuning`) and
 *   the evidence kept before
 * @returns {SchemesResult} The first state: nothing ran yet
 */
function init(params) {
  return [
    {
      cohesion: params.cohesion,
      evidence: params.evidence,
      keep: params.keep,
      last: null,
      margin: params.margin,
      native: params.native,
      reverts: params.reverts,
      settle: params.settle,
      settleAt: null,
    },
    [],
  ]
}

/**
 * @param {SchemesState} state - The state
 * @param {SchemesInput} input - A scheme binding that ran, the time, a revert, or stopping
 * @returns {SchemesResult} The state after, and what to run, keep and time
 */
function step(state, input) {
  switch (input.type) {
    case 'choose': {
      return choose(state, input)
    }
    case 'time': {
      return state.settleAt !== null && input.now >= state.settleAt ? conclude(state, 1) : [state, []]
    }
    case 'reverted': {
      return conclude(state, -1)
    }
    case 'stop': {
      return conclude(state, 1)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @param {SchemesState} state - The state
 * @returns {Evidence} The evidence, to keep
 */
function evidence(state) {
  return state.evidence
}

const schemes = { evidence, init, step }

export { defaultSchemeTuning, schemeTable, schemes }
