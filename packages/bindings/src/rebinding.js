/**
 * A person's rebindings of one table of default bindings, made one edit at a time: putting a binding in a slot (in
 * place of one, or added), taking one away, putting one in place of another binding's same one, and resetting one
 * binding or all to the defaults. What is kept is only the fields that differ from the defaults, as overrides: the
 * app keeps them where it likes (each change is a `keep` effect) and lays them over the defaults again with
 * `bindings(state)`. A binding is known by its id, so rebinding "the listbox's next to j" is an edit of the binding
 * `next` in the listbox's defaults.
 */

import { bindingLookup } from './binding-parse.js'

/** @import { Field } from './binding-parse.js' */
/** @import { Binding } from './bindings.js' */
/** @import { KeySyntax } from './key-parse.js' */

/** @typedef {number} i32 */

/**
 * One field of one binding as a person has it, where it differs from the defaults
 * @typedef {Readonly<{ id: string, field: Field, bindings: readonly string[] }>} Override
 */

/**
 * The defaults, the overrides now, and the key syntax (for telling which bindings are the same)
 * @template C
 * @typedef {Readonly<{ defaults: readonly Binding<C>[], overrides: readonly Override[], syntax: KeySyntax }>}
 *   RebindingState
 */

/**
 * The edits. A slot is a binding's id, a field, and which of its bindings there (`index`; `null` adds one at the
 * end). `replace` also takes, from the binding `from`, every binding in the slot's field that is the same as the new
 * one. `loaded` takes overrides changed elsewhere (another tab, sync), and keeps nothing
 * @typedef {Readonly<{ type: 'put', id: string, field: Field, index: i32 | null, binding: string }>
 *   | Readonly<{ type: 'remove', id: string, field: Field, index: i32 }>
 *   | Readonly<{ type: 'replace', id: string, field: Field, index: i32 | null, binding: string, from: string }>
 *   | Readonly<{ type: 'reset', id: string }>
 *   | Readonly<{ type: 'resetAll' }>
 *   | Readonly<{ type: 'loaded', overrides: readonly Override[] }>} RebindingInput
 */

/**
 * The overrides changed: the app keeps them
 * @typedef {Readonly<{ type: 'keep', overrides: readonly Override[] }>} Keep
 */

/**
 * @template C
 * @typedef {readonly [RebindingState<C>, readonly Keep[]]} RebindingResult
 */

/**
 * @template C
 * @param {Binding<C>} binding - A binding
 * @param {Field} field - A field
 * @returns {readonly string[]} Its bindings in the field
 */
function fieldOf(binding, field) {
  if (field === 'keys') {
    return binding.keys
  }
  return field === 'mouse' ? binding.mouse : binding.pad
}

/**
 * @template C
 * @param {Binding<C>} binding - A binding
 * @param {Field} field - A field
 * @param {readonly string[]} list - Its bindings in the field
 * @returns {Binding<C>} The binding with them
 */
function withField(binding, field, list) {
  if (field === 'keys') {
    return { ...binding, keys: list }
  }
  return field === 'mouse' ? { ...binding, mouse: list } : { ...binding, pad: list }
}

/**
 * @param {readonly string[]} one - A list
 * @param {readonly string[]} other - Another
 * @returns {boolean} Whether they hold the same strings in the same order
 */
function sameList(one, other) {
  return (
    one.length === other.length &&
    one.every((each, at) => {
      const twin = other.at(at)
      return twin !== undefined && twin === each
    })
  )
}

/**
 * A binding as a person has it
 * @template C
 * @param {Binding<C>} binding - Its defaults
 * @param {readonly Override[]} kept - The overrides
 * @returns {Binding<C>} It, with each field an override sets in place of the default's
 */
function overridden(binding, kept) {
  return kept
    .filter((override) => override.id === binding.id)
    .reduce((made, override) => withField(made, override.field, override.bindings), binding)
}

/**
 * The overrides after one field of a binding is edited: an override where the field differs from the defaults, none
 * where it doesn't
 * @template C
 * @param {readonly Override[]} kept - The overrides so far
 * @param {Binding<C>} defaults - The binding's defaults
 * @param {Field} field - The field
 * @param {readonly string[]} list - The field's bindings after the edit
 * @returns {readonly Override[]} The overrides with the edit
 */
function edited(kept, defaults, field, list) {
  const rest = kept.filter((override) => override.id !== defaults.id || override.field !== field)
  return sameList(list, fieldOf(defaults, field)) ? rest : [...rest, { bindings: list, field, id: defaults.id }]
}

/**
 * A binding's field as a person has it now
 * @param {readonly Override[]} kept - The overrides
 * @param {string} id - The binding
 * @param {Field} field - The field
 * @param {readonly string[]} defaults - The field's defaults
 * @returns {readonly string[]} Its bindings
 */
function current(kept, id, field, defaults) {
  const override = kept.find((each) => each.id === id && each.field === field)
  return override === undefined ? defaults : override.bindings
}

/**
 * The overrides with a binding put in a slot
 * @template C
 * @param {readonly Override[]} kept - The overrides so far
 * @param {Binding<C>} defaults - The slot's binding's defaults
 * @param {Field} field - The slot's field
 * @param {i32 | null} index - Which of its bindings, or `null` to add one
 * @param {string} binding - The binding to put
 * @returns {readonly Override[]} The overrides after
 */
function putting(kept, defaults, field, index, binding) {
  const list = current(kept, defaults.id, field, fieldOf(defaults, field))
  return edited(
    kept,
    defaults,
    field,
    index === null ? [...list, binding] : list.map((each, at) => (at === index ? binding : each)),
  )
}

/**
 * The overrides after an edit
 * @template C
 * @param {RebindingState<C>} state - The state
 * @param {RebindingInput} input - The edit
 * @returns {readonly Override[]} The overrides after it
 */
function editedBy(state, input) {
  switch (input.type) {
    case 'put': {
      const defaults = state.defaults.find((each) => each.id === input.id)
      return defaults === undefined
        ? state.overrides
        : putting(state.overrides, defaults, input.field, input.index, input.binding)
    }
    case 'remove': {
      const defaults = state.defaults.find((each) => each.id === input.id)
      if (defaults === undefined) {
        return state.overrides
      }
      const list = current(state.overrides, input.id, input.field, fieldOf(defaults, input.field))
      return edited(
        state.overrides,
        defaults,
        input.field,
        list.filter((_each, at) => at !== input.index),
      )
    }
    case 'replace': {
      const defaults = state.defaults.find((each) => each.id === input.id)
      const from = state.defaults.find((each) => each.id === input.from)
      if (defaults === undefined) {
        return state.overrides
      }
      const wanted = bindingLookup(input.field, input.binding, state.syntax)
      const taken =
        from === undefined || wanted === null
          ? state.overrides
          : edited(
              state.overrides,
              from,
              input.field,
              current(state.overrides, from.id, input.field, fieldOf(from, input.field)).filter(
                (each) => bindingLookup(input.field, each, state.syntax) !== wanted,
              ),
            )
      return putting(taken, defaults, input.field, input.index, input.binding)
    }
    case 'reset': {
      return state.overrides.filter((override) => override.id !== input.id)
    }
    case 'resetAll': {
      return []
    }
    case 'loaded': {
      return input.overrides
    }
    default: {
      return state.overrides
    }
  }
}

/**
 * @template C
 * @param {Readonly<{ defaults: readonly Binding<C>[], overrides: readonly Override[], syntax: KeySyntax }>} params -
 *   The defaults (a table's bindings), the overrides kept before, and the key syntax on
 * @returns {RebindingResult<C>} The first state
 */
function init(params) {
  return [{ defaults: params.defaults, overrides: params.overrides, syntax: params.syntax }, []]
}

/**
 * @template C
 * @param {RebindingState<C>} state - The state
 * @param {RebindingInput} input - An edit, or overrides loaded
 * @returns {RebindingResult<C>} The state after, and the overrides to keep if an edit changed them
 */
function step(state, input) {
  const next = editedBy(state, input)
  const different =
    next.length !== state.overrides.length ||
    next.some((override, at) => {
      const before = state.overrides.at(at)
      return (
        before === undefined ||
        before.id !== override.id ||
        before.field !== override.field ||
        !sameList(before.bindings, override.bindings)
      )
    })
  return [
    { ...state, overrides: next },
    different && input.type !== 'loaded' ? [{ overrides: next, type: 'keep' }] : [],
  ]
}

/**
 * @template C
 * @param {RebindingState<C>} state - The state
 * @returns {readonly Binding<C>[]} The bindings in effect: the defaults, in their order, with the overrides laid over
 *   them (an override for an id the defaults lack is left out)
 */
function bindings(state) {
  return state.defaults.map((binding) => overridden(binding, state.overrides))
}

/**
 * @template C
 * @param {RebindingState<C>} state - The state
 * @returns {readonly Override[]} The overrides, to keep
 */
function overrides(state) {
  return state.overrides
}

/**
 * @template C
 * @param {RebindingState<C>} state - The state
 * @param {string} id - A binding
 * @returns {boolean} Whether a person's bindings for it differ from its defaults
 */
function changed(state, id) {
  const defaults = state.defaults.find((each) => each.id === id)
  return (
    defaults !== undefined &&
    state.overrides.some(
      (override) => override.id === id && !sameList(override.bindings, fieldOf(defaults, override.field)),
    )
  )
}

/**
 * Which binding a binding string is already bound to: the first, other than `except`, with a string in the same field
 * that triggers the same way. One that doesn't parse conflicts with nothing
 * @template C
 * @param {RebindingState<C>} state - The state
 * @param {Field} field - The field
 * @param {string} binding - The binding string
 * @param {string} except - The binding not to check, usually the one being rebound (`''` for none)
 * @returns {string | null} The id it is already bound to, or `null`
 */
function conflict(state, field, binding, except) {
  const wanted = bindingLookup(field, binding, state.syntax)
  const found = state.defaults
    .map((each) => overridden(each, state.overrides))
    .find(
      (each) =>
        each.id !== except &&
        wanted !== null &&
        fieldOf(each, field).some((other) => bindingLookup(field, other, state.syntax) === wanted),
    )
  return found === undefined ? null : found.id
}

const rebinding = { bindings, changed, conflict, init, overrides, step }

export { rebinding }
