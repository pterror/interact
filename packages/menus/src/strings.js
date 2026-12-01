/**
 * Every word the menus show, in English. Each menu takes a `strings` option holding any of these to replace; the rest
 * stay English.
 */

const defaultStrings = Object.freeze({
  actions: 'Actions',
  commands: 'Commands',
  other: 'Other',
  typeCommand: 'Type a command',
})

/** @typedef {{ -readonly [K in keyof typeof defaultStrings]: string }} Strings */

/**
 * The words to replace, by name
 * @typedef {Readonly<Partial<Strings>> | undefined} StringsOption
 */

/**
 * The strings an option asks for
 * @param {StringsOption} [strings] - Any strings to replace
 * @returns {Strings} Them, with English for the rest
 */
function withStrings(strings) {
  return strings === undefined ? defaultStrings : { ...defaultStrings, ...strings }
}

export { defaultStrings, withStrings }
