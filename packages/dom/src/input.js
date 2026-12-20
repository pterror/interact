/**
 * The DOM's input source: DOM events as normalized input, the same shapes every platform's input source makes, and the
 * platform's facts the renderer reports. Points are CSS pixels from the root part's top left corner. Every input from a
 * device says when it happened (`now`), on the host's clock: the one the app runs its widgets and timers on.
 */

/** @import { ItemId, Ref, TextSelection } from '@pterror/interact-behavior/view' */

/**
 * The modifiers held
 * @typedef {Readonly<{ alt: boolean, ctrl: boolean, meta: boolean, shift: boolean }>} Modifiers
 */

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
 *   now: number,
 * }>} KeyInput
 */

/**
 * Pointer input: what happened (`lost`: the renderer no longer has it captured), which pointer and what kind (`mouse`,
 * `pen`, `touch`), the button that changed (-1 for none), where it is, the part and item under it (`null` for none, as
 * for a press outside the widget while a popup is shown), and the modifiers held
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
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   now: number,
 * }>} PointerInput
 */

/**
 * A wheel step, in CSS pixels, over a part, with the modifiers held
 * @typedef {Readonly<{
 *   type: 'wheel',
 *   dx: number,
 *   dy: number,
 *   part: string | null,
 *   item: ItemId | null,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   now: number,
 * }>} WheelInput
 */

/**
 * A gamepad's button going down or up: the pad's index, and the button's in the standard layout
 * @typedef {Readonly<{ type: 'padButton', pad: number, button: number, pressed: boolean, now: number }>}
 *   PadButtonInput
 */

/**
 * The keyboard stopped reaching the page (the window lost focus): every key down has come up
 * @typedef {Readonly<{ type: 'keyboardLost', now: number }>} KeyboardLost
 */

/**
 * Text typed
 * @typedef {Readonly<{ type: 'text', text: string, now: number }>} TextInput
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
 * A field's text edited (an `input` event), with the selection after it, the kind of edit (`inputType`) and whether
 * an IME composition is under way; a composition starting or ending; or its selection moved
 * @typedef {Readonly<{
 *   type: 'edited',
 *   part: Ref,
 *   value: string,
 *   selection: TextSelection,
 *   inputType: string,
 *   composing: boolean,
 * }>
 *   | Readonly<{ type: 'composing', part: Ref, composing: boolean }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>} FieldInput
 */

/**
 * @param {unknown} node - A node
 * @returns {node is HTMLInputElement | HTMLTextAreaElement} Whether it is a field's element (by name: not every DOM
 *   has the classes as globals)
 */
function isTextControl(node) {
  return (
    typeof node === 'object' &&
    node !== null &&
    'localName' in node &&
    (node.localName === 'input' || node.localName === 'textarea') &&
    'setSelectionRange' in node
  )
}

/**
 * @param {HTMLInputElement | HTMLTextAreaElement} element - A field's element
 * @returns {TextSelection} Its selection now
 */
function selectionOf(element) {
  const start = element.selectionStart ?? element.value.length
  const end = element.selectionEnd ?? start
  const { selectionDirection } = element
  const direction = selectionDirection === 'forward' || selectionDirection === 'backward' ? selectionDirection : 'none'
  return { direction, end, start }
}

/**
 * @typedef {KeyInput
 *   | PointerInput
 *   | WheelInput
 *   | PadButtonInput
 *   | KeyboardLost
 *   | TextInput
 *   | FocusedInput
 *   | ScrolledInput
 *   | MeasuredInput
 *   | ResizedInput
 *   | FieldInput} DomInput
 */

/** CSS pixels a wheel line is taken as, for wheels that step by lines */
const LINE_PX = 16

/**
 * @param {KeyboardEvent | MouseEvent} event - An event that says which modifiers are held
 * @returns {Modifiers} They
 */
function modifiersOf(event) {
  return { alt: event.altKey, ctrl: event.ctrlKey, meta: event.metaKey, shift: event.shiftKey }
}

/**
 * @param {KeyboardEvent} event - A key event
 * @param {number} now - When, on the host's clock
 * @returns {KeyInput} It, normalized
 */
function keyInput(event, now) {
  return {
    ...modifiersOf(event),
    code: event.code,
    key: event.key,
    now,
    repeat: event.repeat,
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
 * @param {number} now - When, on the host's clock
 * @returns {PointerInput} It, normalized
 */
function pointerInput(event, phase, hit, origin, now) {
  return {
    ...modifiersOf(event),
    button: event.button,
    item: hit?.item ?? null,
    kind: event.pointerType,
    now,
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
 * @param {number} now - When, on the host's clock
 * @returns {WheelInput} It, normalized to CSS pixels
 */
function wheelInput(event, hit, page, now) {
  const scale =
    event.deltaMode === WheelEvent.DOM_DELTA_LINE ? LINE_PX : event.deltaMode === WheelEvent.DOM_DELTA_PAGE ? page : 1
  return {
    ...modifiersOf(event),
    dx: event.deltaX * scale,
    dy: event.deltaY * scale,
    item: hit?.item ?? null,
    now,
    part: hit?.part ?? null,
    type: 'wheel',
  }
}

/**
 * Whether the page runs on Apple's platforms, where bindings' `$mod` is Meta rather than Ctrl
 * @returns {boolean} Whether it does; `false` where there is no navigator (a server)
 */
function onMac() {
  return typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/u.test(navigator.platform)
}

export { isTextControl, keyInput, onMac, originOf, pointerInput, selectionOf, typedText, wheelInput }
