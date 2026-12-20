/**
 * A rich field in the DOM (behavior's view.js, `Field`, `rich`): an editable element whose text is the text of the text
 * nodes in it, in order, so an offset into the field's text is a place among them. These read and set its selection by
 * offsets, through shadow roots, and work out the text an edit the platform is about to make leaves, from the edit's
 * kind and the ranges it covers (Input Events, https://w3c.github.io/input-events/).
 */

/** @import { TextSelection } from '@pterror/interact-behavior/view' */

/** @typedef {number} i32 */

/** The last code point one UTF-16 unit holds (U+FFFF) */
const LAST_SINGLE = 65_535

/**
 * @param {unknown} node - A node
 * @returns {node is HTMLElement} Whether it is a rich field's element: a `div` the renderer gave `contenteditable`
 */
function isRichField(node) {
  return node instanceof HTMLElement && node.localName === 'div' && node.hasAttribute('contenteditable')
}

/**
 * The text nodes of a field's text in a node, in order: those in elements ARIA hides (its placeholder) are none of it
 * @param {Node} node - The node
 * @returns {readonly Text[]} They
 */
function textNodes(node) {
  return [...node.childNodes].flatMap((child) => {
    if (child instanceof Text) {
      return [child]
    }
    return child instanceof Element && child.getAttribute('aria-hidden') === 'true' ? [] : textNodes(child)
  })
}

/**
 * @param {HTMLElement} element - A rich field's element
 * @returns {string} Its text
 */
function richText(element) {
  return textNodes(element)
    .map((one) => one.data)
    .join('')
}

/**
 * The offset of a place in a rich field: how much of its text comes before it
 * @param {HTMLElement} element - The field's element
 * @param {Node} node - The place's node, in the element
 * @param {i32} offset - Its offset in the node (in a text node, UTF-16 units; else, child nodes)
 * @returns {i32} The offset in the field's text
 */
function offsetAt(element, node, offset) {
  const range = element.ownerDocument.createRange()
  range.setStart(element, 0)
  range.setEnd(node, offset)
  return textNodes(element).reduce((sum, text) => {
    if (range.comparePoint(text, text.data.length) === 0) {
      return sum + text.data.length
    }
    return text === node ? sum + offset : sum
  }, 0)
}

/**
 * The place an offset of a rich field's text is at: in the text node that holds the character after it (so a caret
 * after a line break is on the next line), or at the end of the last; before everything where there is no text
 * @param {HTMLElement} element - The field's element
 * @param {i32} offset - The offset
 * @returns {Readonly<{ node: Node, offset: i32 }>} The place
 */
function placeAt(element, offset) {
  const texts = textNodes(element)
  let before = 0
  for (const text of texts) {
    if (offset < before + text.data.length) {
      return { node: text, offset: Math.max(0, offset - before) }
    }
    before += text.data.length
  }
  const last = texts.at(-1)
  return last === undefined ? { node: element, offset: 0 } : { node: last, offset: last.data.length }
}

/**
 * A range of the selection, as its ends
 * @typedef {Readonly<{ startContainer: Node, startOffset: i32, endContainer: Node, endOffset: i32 }>} Ends
 */

/**
 * The selection's first range, seen from inside the shadow root an element is in (`getComposedRanges`, where the
 * platform has it), and which way it was made
 * @param {HTMLElement} element - An element
 * @returns {Readonly<{ range: Ends, backward: boolean }> | null} The range, or `null` for none
 */
function selectedRange(element) {
  const selection = element.ownerDocument.getSelection()
  if (selection === null || selection.rangeCount === 0) {
    return null
  }
  const root = element.getRootNode()
  /** @type {Ends | undefined} */
  let range = undefined
  if (root instanceof ShadowRoot && typeof selection.getComposedRanges === 'function') {
    try {
      ;[range] = selection.getComposedRanges({ shadowRoots: [root] })
    } catch {
      // Safari before 18 takes the shadow roots as arguments
      /** @type {unknown} */
      const ranges = Reflect.apply(Reflect.get(selection, 'getComposedRanges'), selection, [root])
      range = Array.isArray(ranges) && ranges[0] instanceof StaticRange ? ranges[0] : undefined
    }
  }
  range ??= selection.getRangeAt(0)
  /** @type {unknown} */
  const direction = Reflect.get(selection, 'direction')
  const backward =
    direction === undefined
      ? selection.anchorNode === range.endContainer &&
        selection.anchorOffset === range.endOffset &&
        (range.startContainer !== range.endContainer || range.startOffset !== range.endOffset)
      : direction === 'backward'
  return { backward, range }
}

/**
 * @param {HTMLElement} element - An element
 * @param {Node} node - A node
 * @returns {boolean} Whether the node is the element or in it
 */
function within(element, node) {
  return node === element || element.contains(node)
}

/**
 * Where a rich field's selection is, as offsets into its text
 * @param {HTMLElement} element - The field's element
 * @returns {TextSelection | null} Its selection, or `null` where the selection isn't in it
 */
function richSelection(element) {
  const found = selectedRange(element)
  if (found === null) {
    return null
  }
  const { backward, range } = found
  if (!within(element, range.startContainer) || !within(element, range.endContainer)) {
    return null
  }
  const start = offsetAt(element, range.startContainer, range.startOffset)
  const end = offsetAt(element, range.endContainer, range.endOffset)
  if (start === end) {
    return { direction: 'none', end, start }
  }
  return { direction: backward ? 'backward' : 'forward', end, start }
}

/**
 * Puts a rich field's selection where the offsets say
 * @param {HTMLElement} element - The field's element
 * @param {TextSelection} want - Where
 * @returns {void}
 */
function selectRich(element, want) {
  const selection = element.ownerDocument.getSelection()
  if (selection === null) {
    return
  }
  const start = placeAt(element, want.start)
  const end = placeAt(element, want.end)
  const [anchor, focus] = want.direction === 'backward' ? [end, start] : [start, end]
  selection.setBaseAndExtent(anchor.node, anchor.offset, focus.node, focus.offset)
}

/**
 * Where a code point boundary next to an offset is, a step along the text
 * @param {string} text - The text
 * @param {i32} at - The offset
 * @param {1 | -1} by - Which way
 * @returns {i32} The boundary
 */
function stepped(text, at, by) {
  if (by < 0) {
    if (at <= 0) {
      return 0
    }
    // A code point two units back that is past the Basic Multilingual Plane is a pair ending here
    return at >= 2 && (text.codePointAt(at - 2) ?? 0) > LAST_SINGLE ? at - 2 : at - 1
  }
  if (at >= text.length) {
    return text.length
  }
  return (text.codePointAt(at) ?? 0) > LAST_SINGLE ? at + 2 : at + 1
}

/**
 * The text a `beforeinput` would insert, by its kind (`null`: the edit inserts nothing of its own, as an undo)
 * @param {InputEvent} event - The event
 * @returns {string | null} The text
 */
function insertedBy(event) {
  const { inputType } = event
  if (inputType === 'insertParagraph' || inputType === 'insertLineBreak') {
    return '\n'
  }
  if (inputType.startsWith('delete')) {
    return ''
  }
  if (inputType.startsWith('insert')) {
    return event.data ?? event.dataTransfer?.getData('text/plain') ?? ''
  }
  return null
}

/**
 * The edit a `beforeinput` on a rich field asks for, made on its text: what replaces the range it covers (or the
 * selection, where it gives none; for a deletion with none, the character before or after the caret), and the caret
 * after what it inserts. `null` for an edit that changes no text (undo and redo, which are the widget's, and
 * formatting, which the text has none of)
 * @param {HTMLElement} element - The field's element
 * @param {InputEvent} event - The event
 * @returns {Readonly<{ value: string, selection: TextSelection }> | null} The text after, and the selection
 */
function richEdit(element, event) {
  const inserted = insertedBy(event)
  if (inserted === null) {
    return null
  }
  const text = richText(element)
  const [target] = typeof event.getTargetRanges === 'function' ? event.getTargetRanges() : []
  const selected = richSelection(element) ?? { direction: 'none', end: text.length, start: text.length }
  let from = target === undefined ? selected.start : offsetAt(element, target.startContainer, target.startOffset)
  let to = target === undefined ? selected.end : offsetAt(element, target.endContainer, target.endOffset)
  if (from > to) {
    ;[from, to] = [to, from]
  }
  if (from === to && event.inputType.startsWith('deleteContent')) {
    if (event.inputType === 'deleteContentForward') {
      to = stepped(text, to, 1)
    } else {
      from = stepped(text, from, -1)
    }
  }
  const caret = from + inserted.length
  return {
    selection: { direction: 'none', end: caret, start: caret },
    value: `${text.slice(0, from)}${inserted}${text.slice(to)}`,
  }
}

export { isRichField, placeAt, richEdit, richSelection, richText, selectRich }
