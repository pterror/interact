/**
 * The styling-hook rule (docs/architecture.md, D8), as the DOM maps it: a hook comes from a part's name and the names of
 * its states that hold, and from nothing else. Light DOM writes `data-part` and a `data-<state>` per state; shadow DOM
 * writes `part` (for `::part()`) and custom states on the host (for `:state()`). Every state is a hook, including those
 * ARIA also expresses. Nothing else in the renderer writes a hook.
 */

/** @import { StateValue } from '@pterror/interact-behavior/view' */

/**
 * The states that hold, in the order the part gives them, each with its value as text: the empty string for `true`
 * @param {Readonly<{ [name: string]: StateValue }>} states - A part's states
 * @returns {readonly (readonly [string, string])[]} Each state that holds, and its value
 */
function holding(states) {
  /** @type {(readonly [string, string])[]} */
  const found = []
  for (const [name, value] of Object.entries(states)) {
    if (value === true) {
      found.push([name, ''])
    } else if (value !== false && value !== null) {
      found.push([name, String(value)])
    }
  }
  return found
}

/**
 * @param {string} attribute - An attribute
 * @param {string} value - Its value
 * @returns {readonly [string, string]} The two
 */
function hook(attribute, value) {
  return [attribute, value]
}

/**
 * A part's hooks in light DOM: `data-part="<name>"`, and `data-<state>` for each state that holds, valued as the state
 * is (empty for `true`)
 * @param {string} name - The part's name
 * @param {Readonly<{ [name: string]: StateValue }>} states - Its states
 * @returns {readonly (readonly [string, string])[]} Each attribute and its value
 */
function lightHooks(name, states) {
  return [['data-part', name], ...holding(states).map(([state, value]) => hook(`data-${state}`, value))]
}

/**
 * A part's `part` attribute in shadow DOM: its name, then the name of each state that holds
 * @param {string} name - The part's name
 * @param {Readonly<{ [name: string]: StateValue }>} states - Its states
 * @returns {string} The attribute's value
 */
function shadowPart(name, states) {
  return [name, ...holding(states).map(([state]) => state)].join(' ')
}

/**
 * The custom states a shadow root's host has: the states that hold on any part drawn once (not for an item)
 * @param {readonly Readonly<{ [name: string]: StateValue }>[]} states - The states of each part drawn once
 * @returns {ReadonlySet<string>} The names, for `:state(<name>)`
 */
function hostStates(states) {
  /** @type {Set<string>} */
  const found = new Set()
  for (const one of states) {
    for (const [state] of holding(one)) {
      found.add(state)
    }
  }
  return found
}

/**
 * A part's hook attributes, in light DOM or in a shadow root
 * @param {string} name - The part's name
 * @param {Readonly<{ [name: string]: StateValue }>} states - Its states
 * @param {boolean} shadow - Whether it is drawn in a shadow root
 * @returns {readonly (readonly [string, string])[]} Each attribute and its value
 */
function hooksOf(name, states, shadow) {
  return shadow ? [['part', shadowPart(name, states)]] : lightHooks(name, states)
}

export { hooksOf, hostStates, lightHooks, shadowPart }
