/**
 * Control schemes as starting guesses, resolved per input in context by what the person turns out to mean. A scheme is
 * bindings by command id (CUA, the Mac's, vim, emacs, the app's own). What is learned is not which scheme a person "is"
 * but what they mean by each input where they press it, so a person who mixes vim and emacs is no special case.
 *
 * - The native scheme (the platform's: CUA on Linux and Windows, the Mac's on a Mac) wins by default: it starts
 *   `margin` ahead.
 * - Another scheme applies where native has no meaning for an input (none bound, or none that applies now).
 * - Where both have a meaning, another wins only through evidence (scheme-evidence): each time a meaning runs, carrying
 *   on counts for it, and a revert (Escape, undo: the `reverts` commands, or `reverted()`) right after counts against
 *   it. Evidence for a scheme's other inputs in the context counts a little (`cohesion`), as a scheme is a guess about
 *   which bindings go together; one distinctive input counts for little on its own.
 * - It keeps adapting: recent evidence outweighs old.
 * - A scheme the person disables (`disabled`) means nothing. Custom bindings are configured, never inferred: the app
 *   binds them ahead of these.
 *
 * It gives commands in the shape keybinds() takes, one per input (two where only some meanings run in a text field),
 * whose `run` chooses the meaning when the input is pressed.
 */

/**
 * What runs for a command, when it applies, and whether it also runs while text is typed into a field
 * @typedef {Readonly<{ run: (event: Event) => boolean | void, when?: () => boolean, allowInInput?: boolean }>} Handler
 */

/** @typedef {'keys' | 'mouse' | 'pad'} Field */

/**
 * A scheme: its name, and each command's bindings in it
 * @typedef {Readonly<{ name: string, bindings: Readonly<Record<string, Readonly<Partial<Record<Field, readonly
 *   string[]>>>>> }>} Scheme
 */

/**
 * Evidence, as schemeEvidence() keeps it
 * @typedef {Readonly<{
 *   of: (scheme: string, input: string, context: string) => number,
 *   scheme: (scheme: string, context: string) => number,
 *   record: (scheme: string, input: string, context: string, weight: number) => void,
 * }>} Evidence
 */

/**
 * A command for keybinds(): one input through one field
 * @typedef {Readonly<Partial<Record<Field, readonly string[]>> & Handler>} Command
 */

/**
 * @typedef {Readonly<{
 *   schemes: readonly Scheme[],
 *   native: string,
 *   commands: Readonly<Record<string, Handler>>,
 *   evidence: Evidence,
 *   context?: () => string,
 *   disabled?: Readonly<{ has: (scheme: string) => boolean }>,
 *   reverts?: readonly string[],
 *   margin?: number,
 *   cohesion?: number,
 *   settle?: number,
 * }>} SchemesOptions
 */

/** How far ahead the native scheme starts, in evidence **(P)** */
const MARGIN = 2
/** How much a scheme's evidence over its other inputs counts toward one input **(P)** */
const COHESION = 0.1
/** How long, in ms, after a meaning runs with nothing else done it counts as carried on **(P)** */
const SETTLE = 3000

/** @type {readonly Field[]} */
const FIELDS = ['keys', 'mouse', 'pad']

/**
 * One meaning of an input: the scheme's, and the command it runs
 * @typedef {Readonly<{ scheme: string, id: string, handler: Handler }>} Meaning
 */

/**
 * Resolves schemes
 * @param {SchemesOptions} options - The schemes; the native one's name (byPlatform()); what each command id runs; the
 *   evidence (schemeEvidence()); the context an input is pressed in (an opaque key: what has focus, a mode; default one
 *   context); the schemes the person turned off; the commands whose running reverts what ran before (undo, cancel);
 *   how far ahead native starts (default 2); how much a scheme's other inputs count (default 0.1); and how long, in ms,
 *   before a meaning nothing followed counts as carried on (default 3000)
 * @returns {Readonly<{ commands: readonly Command[], reverted: () => void, stop: () => void }>} The commands to bind;
 *   counting what ran last as reverted (for a revert the app binds elsewhere); and stopping, which settles what ran
 *   last as carried on
 * @example
 * const resolved = schemes({ commands, evidence, native: byPlatform({ mac: 'mac', other: 'cua' }), schemes: [cua, mac,
 *   vim, emacs], reverts: ['undo', 'cancel'] })
 * keybinds([...custom, ...resolved.commands])
 */
function schemes({
  cohesion = COHESION,
  commands,
  context = () => '',
  disabled = { has: () => false },
  evidence,
  margin = MARGIN,
  native,
  reverts = [],
  schemes: all,
  settle = SETTLE,
}) {
  /** @type {Readonly<{ scheme: string, input: string, context: string }> | undefined} */
  let last = undefined
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer = undefined
  /**
   * Counts what ran last, for or against
   * @param {number} weight - 1 carried on, -1 reverted
   * @returns {void}
   */
  const conclude = (weight) => {
    clearTimeout(timer)
    if (last !== undefined) {
      evidence.record(last.scheme, last.input, last.context, weight)
      last = undefined
    }
  }
  /**
   * @param {Meaning} meaning - A meaning
   * @param {string} input - Its input
   * @param {string} where - The context
   * @returns {number} How strongly the person means it there
   */
  const score = (meaning, input, where) =>
    (meaning.scheme === native ? margin : 0) +
    evidence.of(meaning.scheme, input, where) +
    cohesion * evidence.scheme(meaning.scheme, where)
  /**
   * The command for an input, over its meanings
   * @param {Field} field - Its field
   * @param {string} input - The input
   * @param {readonly Meaning[]} meanings - What it means in each scheme
   * @param {boolean} inInput - Whether this command runs while text is typed (then over those meanings only)
   * @returns {Command} The command
   */
  const command = (field, input, meanings, inInput) => {
    /** @type {() => Meaning[]} */
    const applying = () => meanings.filter(({ handler, scheme }) => !disabled.has(scheme) && (handler.when?.() ?? true))
    return {
      [field]: [input],
      ...(inInput ? { allowInInput: true } : {}),
      run(event) {
        const where = context()
        const choices = applying()
        const best = () => choices.toSorted((a, b) => score(b, input, where) - score(a, input, where))[0]
        let chosen = best()
        if (chosen === undefined) {
          return false
        }
        // A press that doesn't revert what ran before carries on from it, which may change what this one means
        if (reverts.includes(chosen.id)) {
          conclude(-1)
        } else {
          conclude(1)
          chosen = best() ?? chosen
        }
        const result = chosen.handler.run(event)
        if (result !== false) {
          last = { context: where, input, scheme: chosen.scheme }
          timer = setTimeout(() => {
            conclude(1)
          }, settle)
        }
        return result
      },
      when: () => applying().length > 0,
    }
  }
  /** @type {Command[]} */
  const made = []
  for (const field of FIELDS) {
    /** @type {Map<string, Meaning[]>} */
    const byInput = new Map()
    for (const scheme of all) {
      for (const [id, bound] of Object.entries(scheme.bindings)) {
        const handler = commands[id]
        if (handler !== undefined) {
          for (const input of bound[field] ?? []) {
            byInput.set(input, [...(byInput.get(input) ?? []), { handler, id, scheme: scheme.name }])
          }
        }
      }
    }
    for (const [input, meanings] of byInput) {
      const typed = meanings.filter(({ handler }) => handler.allowInInput === true)
      made.push(command(field, input, meanings, false))
      if (typed.length > 0) {
        made.push(command(field, input, typed, true))
      }
    }
  }
  return {
    commands: made,
    reverted() {
      conclude(-1)
    },
    stop() {
      conclude(1)
    },
  }
}

export { schemes }
