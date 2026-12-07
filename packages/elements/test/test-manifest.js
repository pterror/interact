/**
 * The ready elements' Custom Elements Manifest as the tests read it: an element's declaration, as the names it lists
 * of each kind.
 */

const MANIFEST = new URL('../custom-elements.ready.json', import.meta.url).pathname

/**
 * @param {unknown} value - A value
 * @returns {readonly unknown[]} It, if it is a list; else nothing
 */
function listOf(value) {
  return Array.isArray(value) ? value : []
}

/**
 * @param {unknown} value - A value
 * @param {string} key - A field
 * @returns {unknown} The value's field, if it is a record
 */
function fieldOf(value, key) {
  return typeof value === 'object' && value !== null ? Reflect.get(value, key) : undefined
}

/**
 * The names an element's declaration lists, of each kind
 * @typedef {Readonly<{
 *   attributes: readonly string[],
 *   members: readonly string[],
 *   events: readonly string[],
 *   cssParts: readonly string[],
 *   cssStates: readonly string[],
 *   slots: readonly string[],
 * }>} Declared
 */

/**
 * @returns {Promise<unknown>} The manifest
 */
async function manifest() {
  /** @type {unknown} */
  const read = await Bun.file(MANIFEST).json()
  return read
}

/**
 * What the manifest declares for an element
 * @param {string} tag - The element's tag
 * @returns {Promise<Declared>} The names it lists of each kind
 */
async function declared(tag) {
  const declaration = listOf(fieldOf(await manifest(), 'modules'))
    .flatMap((module) => listOf(fieldOf(module, 'declarations')))
    .find((one) => fieldOf(one, 'tagName') === tag)
  /**
   * @param {string} kind - A list in the declaration
   * @returns {readonly string[]} The names in it
   */
  const names = (kind) =>
    listOf(fieldOf(declaration, kind)).flatMap((one) => {
      const name = fieldOf(one, 'name')
      return typeof name === 'string' ? [name] : []
    })
  return {
    attributes: names('attributes'),
    cssParts: names('cssParts'),
    cssStates: names('cssStates'),
    events: names('events'),
    members: names('members'),
    slots: names('slots'),
  }
}

export { declared, manifest }
