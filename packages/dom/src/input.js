/**
 * The DOM's input source: DOM events as normalized input, the same shapes every platform's input source makes, and the
 * platform's facts the renderer reports. Points are CSS pixels from the root part's top left corner.
 */

/** @import { ItemId, Ref } from '@pterror/interact-behavior/view' */

/**
 * A key pressed or released: the key and the physical key as UI Events name them, the modifiers held, and whether it
 * is the platform repeating a held key
 * @typedef {Readonly<{
 *   type: 'keyDown' | 'keyUp',
 *   key: string,
 *   code: string,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   repeat: boolean,
 * }>} KeyInput
 */

/**
 * Pointer input: what happened (`lost`: the renderer no longer has it captured), which pointer and what kind (`mouse`,
 * `pen`, `touch`), the button that changed (-1 for none), where it is, and the part and item under it (`null` for
 * none, as for a press outside the widget while a popup is shown)
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: number,
 *   kind: string,
 *   button: number,
 *   x: number,
 *   y: number,
 *   part: string | null,
 *   item: ItemId | null,
 * }>} PointerInput
 */

/**
 * A wheel step, in CSS pixels, over a part
 * @typedef {Readonly<{ type: 'wheel', dx: number, dy: number, part: string | null, item: ItemId | null }>} WheelInput
 */

/**
 * Text typed
 * @typedef {Readonly<{ type: 'text', text: string }>} TextInput
 */

/**
 * Focus moved by the platform (Tab, a click, a screen reader): the part it is in now, `null` when it left the widget
 * @typedef {Readonly<{ type: 'focused', part: Ref | null }>} FocusedInput
 */

/**
 * A part scrolled to an offset (CSS pixels from its start), and whether a person scrolled it rather than the renderer
 * bringing a part into view
 * @typedef {Readonly<{
 *   type: 'scrolled',
 *   part: string,
 *   item: ItemId | null,
 *   x: number,
 *   y: number,
 *   byPerson: boolean,
 * }>} ScrolledInput
 */

/**
 * A part's extent, measured (its border box, inline size as `width` and block size as `height`)
 * @typedef {Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>}
 *   MeasuredInput
 */

/**
 * The window resized to this size
 * @typedef {Readonly<{ type: 'resized', width: number, height: number }>} ResizedInput
 */

/**
 * @typedef {KeyInput
 *   | PointerInput
 *   | WheelInput
 *   | TextInput
 *   | FocusedInput
 *   | ScrolledInput
 *   | MeasuredInput
 *   | ResizedInput} DomInput
 */

/** CSS pixels a wheel line is taken as, for wheels that step by lines */
const LINE_PX = 16

/**
 * @param {KeyboardEvent} event - A key event
 * @returns {KeyInput} It, normalized
 */
function keyInput(event) {
  return {
    alt: event.altKey,
    code: event.code,
    ctrl: event.ctrlKey,
    key: event.key,
    meta: event.metaKey,
    repeat: event.repeat,
    shift: event.shiftKey,
    type: event.type === 'keyup' ? 'keyUp' : 'keyDown',
  }
}

/**
 * The text a key press types, where the platform types none itself (outside editable elements): one printable
 * character, with no command modifier held
 * @param {KeyboardEvent} event - A key press
 * @returns {string | null} The text, or `null`
 */
function typedText(event) {
  if (event.ctrlKey || event.metaKey || event.isComposing || !/^.$/su.test(event.key)) {
    return null
  }
  const target = event.composedPath()[0]
  const editable =
    target instanceof HTMLElement &&
    (target.isContentEditable || target.localName === 'input' || target.localName === 'textarea')
  return editable ? null : event.key
}

/**
 * @param {Element} element - An element
 * @returns {Readonly<{ x: number, y: number }>} Its top left corner in the viewport, in CSS pixels
 */
function originOf(element) {
  const rect = element.getBoundingClientRect()
  return { x: rect.left, y: rect.top }
}

/**
 * @param {PointerEvent} event - A pointer event
 * @param {PointerInput['phase']} phase - What happened
 * @param {Ref | null} hit - The part under the pointer
 * @param {Readonly<{ x: number, y: number }>} origin - Where points are measured from, in the viewport
 * @returns {PointerInput} It, normalized
 */
function pointerInput(event, phase, hit, origin) {
  return {
    button: event.button,
    item: hit?.item ?? null,
    kind: event.pointerType,
    part: hit?.part ?? null,
    phase,
    pointer: event.pointerId,
    type: 'pointer',
    x: event.clientX - origin.x,
    y: event.clientY - origin.y,
  }
}

/**
 * @param {WheelEvent} event - A wheel event
 * @param {Ref | null} hit - The part under the pointer
 * @param {number} page - A page's height, in CSS pixels, for wheels that step by pages
 * @returns {WheelInput} It, normalized to CSS pixels
 */
function wheelInput(event, hit, page) {
  const scale =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE ? LINE_PX : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? page : 1
  return {
    dx: event.deltaX * scale,
    dy: event.deltaY * scale,
    item: hit?.item ?? null,
    part: hit?.part ?? null,
    type: 'wheel',
  }
}

export { keyInput, originOf, pointerInput, typedText, wheelInput }
