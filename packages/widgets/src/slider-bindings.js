/**
 * The slider's default bindings, as data: the keyboard table of the WAI-ARIA APG slider pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/slider/#keyboardinteraction), the same for each thumb of a multi-thumb
 * slider. Its scope is the slider's part name, which holds every thumb, and no binding applies while it is disabled.
 * Pointer input goes to the slider itself, which drags a thumb. Where the APG leaves a choice open:
 *
 * - Right and Up increase, Left and Down decrease, whatever the orientation; in a horizontal slider written right to
 *   left (its `rtl` state), Left increases and Right decreases, as the thumb moves that way.
 *
 * The app uses the table as it is, rebinds it through `rebinding` (by each binding's id), or replaces it.
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */
/** @import { SliderCommand } from './slider.js' */

/**
 * @param {SliderCommand} command - The command, which is also the binding's id
 * @param {readonly string[]} keys - Its keys
 * @returns {ListboxBinding<SliderCommand>} The binding, off while the slider is disabled
 */
function enabled(command, keys) {
  return { ...bind(command, keys, [], []), unless: ['disabled'] }
}

/**
 * @param {string} id - The binding's id
 * @param {SliderCommand} command - Its command
 * @param {readonly string[]} keys - Its keys
 * @param {boolean} rtl - Whether it applies in a horizontal slider written right to left (or in every other)
 * @returns {ListboxBinding<SliderCommand>} The binding, off while the slider is disabled
 */
function directed(id, command, keys, rtl) {
  const binding = { ...enabled(command, keys), id }
  return rtl ? { ...binding, when: ['rtl'] } : { ...binding, unless: ['disabled', 'rtl'] }
}

/**
 * The slider's bindings, in its scope
 * @type {Readonly<{ scope: string, bindings: readonly ListboxBinding<SliderCommand>[] }>}
 */
const sliderBindings = {
  bindings: [
    enabled('increase', ['arrowup']),
    enabled('decrease', ['arrowdown']),
    directed('increaseRight', 'increase', ['arrowright'], false),
    directed('decreaseLeft', 'decrease', ['arrowleft'], false),
    directed('increaseLeft', 'increase', ['arrowleft'], true),
    directed('decreaseRight', 'decrease', ['arrowright'], true),
    enabled('increasePage', ['pageup']),
    enabled('decreasePage', ['pagedown']),
    enabled('toMinimum', ['home']),
    enabled('toMaximum', ['end']),
  ],
  scope: 'slider',
}

/** The key syntax the table is written in */
const sliderSyntax = { aliases: false, printable: false, symbols: false }

/** The multi-thumb slider's bindings: the slider's, which move the thumb that has focus */
const multiThumbSliderBindings = sliderBindings

/** The key syntax the multi-thumb slider's table is written in */
const multiThumbSliderSyntax = sliderSyntax

export { multiThumbSliderBindings, multiThumbSliderSyntax, sliderBindings, sliderSyntax }
