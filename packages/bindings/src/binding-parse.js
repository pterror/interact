/**
 * A whole binding string parsed through the syntax of its field: its steps' lookups and its phase. Errors are values:
 * a binding that doesn't parse says why.
 */

import { keyParse } from './key-parse.js'
import { mouseParse } from './mouse-parse.js'
import { padParse } from './pad-parse.js'
import { splitBinding } from './split-binding.js'

/** @import { KeySyntax, ParsedStep } from './key-parse.js' */

/**
 * Which input a binding string is written for: keys, mouse buttons and the wheel, or gamepad buttons
 * @typedef {'keys' | 'mouse' | 'pad'} Field
 */

/**
 * Which part of a press a binding runs on: the press (and its repeats), its release (":up"), its being held a while
 * (":hold"), or its release before that (":tap")
 * @typedef {'press' | 'up' | 'hold' | 'tap'} Phase
 */

/**
 * A binding parsed: each step, its phase, and why it doesn't parse (`error`, `null` when it does)
 * @typedef {Readonly<{ steps: readonly ParsedStep[], phase: Phase, error: string | null }>} ParsedBinding
 */

/**
 * @param {string} suffix - A binding's suffix
 * @returns {Phase} The phase it names
 */
function phaseOf(suffix) {
  switch (suffix) {
    case ':up': {
      return 'up'
    }
    case ':hold': {
      return 'hold'
    }
    case ':tap': {
      return 'tap'
    }
    default: {
      return 'press'
    }
  }
}

/**
 * Parses one step through a field's syntax
 * @param {Field} field - The field
 * @param {string} step - The step
 * @param {string} suffix - The binding's suffix
 * @param {KeySyntax} syntax - The key syntax on, and the platform
 * @returns {ParsedStep} The step parsed
 */
function stepParse(field, step, suffix, syntax) {
  if (field === 'keys') {
    return keyParse(step, syntax)
  }
  return field === 'mouse' ? mouseParse(step, suffix, syntax.mac) : padParse(step)
}

/**
 * Parses a binding
 * @param {Field} field - The field it is written for
 * @param {string} binding - The binding: "ctrl+k", "g i", "k:up"
 * @param {KeySyntax} syntax - The key syntax on, and the platform
 * @returns {ParsedBinding} It parsed, or why it doesn't: a step doesn't parse, or it is a sequence with a suffix
 */
function parseBinding(field, binding, syntax) {
  const { steps, suffix } = splitBinding(binding)
  const phase = phaseOf(suffix)
  if (steps.length > 1 && suffix !== '') {
    return { error: `"${binding}": a sequence can't end in "${suffix}"`, phase, steps: [] }
  }
  const parsed = (steps.length === 0 ? [''] : steps).map((step) => stepParse(field, step, suffix, syntax))
  const broken = parsed.find((step) => step.error !== null)
  return { error: broken === undefined ? null : broken.error, phase, steps: parsed }
}

/**
 * A binding's normal form: equal for two bindings that trigger the same way ("Ctrl+K:UP" and "ctrl+k:up")
 * @param {Field} field - The field it is written for
 * @param {string} binding - The binding
 * @param {KeySyntax} syntax - The key syntax on, and the platform
 * @returns {string | null} Its steps' lookups, then its suffix; `null` if it doesn't parse
 */
function bindingLookup(field, binding, syntax) {
  const parsed = parseBinding(field, binding, syntax)
  if (parsed.error !== null) {
    return null
  }
  const suffix = parsed.phase === 'press' ? '' : `:${parsed.phase}`
  return `${parsed.steps.map((step) => step.lookup).join(' ')}${suffix}`
}

export { bindingLookup, parseBinding }
