/**
 * A binding string's parts: its steps ("g i" is two) and the suffix that names its phase (":up", ":hold", ":tap").
 * Steps are separated by spaces; spaces around "+" belong to the step ("ctrl + k" is one step).
 */

/** @typedef {'' | ':hold' | ':tap' | ':up'} Suffix */

/**
 * The suffix a binding ends in
 * @param {string} lower - The binding, trimmed and lowercase
 * @returns {Suffix} Its suffix, or `''` for a press
 */
function suffixOf(lower) {
  if (lower.endsWith(':hold')) {
    return ':hold'
  }
  if (lower.endsWith(':tap')) {
    return ':tap'
  }
  return lower.endsWith(':up') ? ':up' : ''
}

/**
 * Adds a space-separated token to the steps so far, joining it to the last step across a "+"
 * @param {readonly string[]} steps - The steps so far
 * @param {string} token - The token
 * @returns {readonly string[]} The steps with it
 */
function joinToken(steps, token) {
  const last = steps.at(-1)
  if (last !== undefined && (last.endsWith('+') || token.startsWith('+'))) {
    return [...steps.slice(0, -1), `${last}${token}`]
  }
  return [...steps, token]
}

/**
 * Splits a binding
 * @param {string} binding - The binding: "ctrl + k:HOLD", "g  i"
 * @returns {Readonly<{ steps: readonly string[], suffix: Suffix }>} Its steps, in order, with spaces around "+"
 *   taken out; and its suffix, lowercase
 */
function splitBinding(binding) {
  const trimmed = binding.trim()
  const suffix = suffixOf(trimmed.toLowerCase())
  /** @type {readonly string[]} */
  const none = []
  const steps = trimmed
    .slice(0, trimmed.length - suffix.length)
    .split(' ')
    .filter((token) => token !== '')
    .reduce((made, token) => joinToken(made, token), none)
  return { steps, suffix }
}

/**
 * A binding's other form, between a press and its release: "Ctrl+K" and "Ctrl+K:up"
 * @param {string} binding - The binding
 * @returns {string} Its release, if it is a press; its press, if it is a release
 */
function flipRelease(binding) {
  const trimmed = binding.trim()
  return suffixOf(trimmed.toLowerCase()) === ':up' ? trimmed.slice(0, -':up'.length) : `${trimmed}:up`
}

export { flipRelease, splitBinding }
