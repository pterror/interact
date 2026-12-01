/**
 * The conflict a settings panel shows when a binding is another id's, a `data-keybinds=conflict` span (`role=alert`):
 * whose it is, and buttons to replace that one (`data-keybinds=replace`) or cancel (`data-keybinds=cancel`).
 */

import { withStrings } from './strings.js'

/** @import { StringsOption } from './strings.js' */

/**
 * @typedef {Readonly<{ labelOf: (id: string) => string, accept: () => void, cancel: () => void,
 *   strings?: StringsOption }>}
 *   SettingsConflictOptions
 */

/**
 * A button
 * @param {string} name - Its `data-keybinds`
 * @param {string} text - Its text
 * @param {() => void} click - What it does
 * @returns {HTMLButtonElement} The button
 */
function button(name, text, click) {
  const element = document.createElement('button')
  element.type = 'button'
  element.dataset['keybinds'] = name
  element.textContent = text
  element.addEventListener('click', click)
  return element
}

/**
 * Makes the conflict's element
 * @param {SettingsConflictOptions} options - An id's label; answering (conflictPrompt()'s); and the words to show
 *   in place of English
 * @returns {(conflict: Readonly<{ owner: string }>) => HTMLElement} The conflict, for the id that has the binding
 */
function settingsConflict({ accept, cancel, labelOf, strings }) {
  const words = withStrings(strings)
  return ({ owner }) => {
    const element = document.createElement('span')
    element.dataset['keybinds'] = 'conflict'
    element.setAttribute('role', 'alert')
    element.append(
      `${words.alreadyBound(labelOf(owner))} `,
      button('replace', words.replace, accept),
      button('cancel', words.cancel, cancel),
    )
    return element
  }
}

export { settingsConflict }
