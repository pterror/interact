/**
 * The terminal renderer: draws a widget's view in a terminal's cells, by role (layout.js), styled from the app's style
 * table, and keeps it drawn as views come.
 *
 * What a browser does for a page, this does for the view: it shows focus (the focused part, and the part it names as
 * its active descendant, drawn inverted), scrolls the part the view reveals into view when it changes or first
 * appears, draws popups over the rest, placed against their anchor on the first side that fits, and makes everything
 * outside a shown modal popup inert (no hits, no focus). Focus is the view's: each view puts it where the view says.
 * Focus the terminal moves itself, as a platform does (Tab, a press), is reported as `focused` input so the widget's
 * state stays true; so is text typed into a focused text box. A field (behavior's view.js, `Field`) is edited here,
 * as a platform edits its fields: keys and pasted text edit its text and move its caret and selection, each reported
 * as the `edited` and `textSelected` facts the DOM reports, and its caret is drawn where it has focus. Its scrolling is reported as `scrolled` input, and, when
 * it measures, each part's extent and its own size, in the shapes the DOM renderer reports them. Nothing here knows a
 * widget or a module.
 *
 * Each draw writes only the rows that changed since the last, each from its first changed cell to its last.
 */

/** @import { Field, ItemId, Ref, Side, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { TerminalInput, TextInput } from './input.js' */
/** @import { Entry, Layer } from './layout.js' */
/** @import { StyleTable } from './style.js' */

import { clipLine, index, keyOf, layouter, lineWidth, refsOf } from './layout.js'
import { setStyle, sgrOf } from './style.js'
import { cellWidth } from './width.js'

/**
 * Focus the terminal moved: to a part, or off every part
 * @typedef {Readonly<{ type: 'focused', part: Ref | null }>} Focused
 */

/**
 * The platform's facts, in the shapes the DOM renderer reports them, in cells: a part scrolled (the root, which is what
 * scrolls in a terminal; whether a person scrolled it rather than the renderer bringing a part into view), a part's
 * extent (the root's is the room it has on the screen), and the terminal's new size
 * @typedef {Readonly<{
 *   type: 'scrolled',
 *   part: string,
 *   item: ItemId | null,
 *   x: number,
 *   y: number,
 *   byPerson: boolean,
 * }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | Readonly<{ type: 'resized', width: number, height: number }>} Fact
 */

/**
 * A field's facts, in the shapes the DOM reports them: its text edited, with the selection after it and the kind of
 * edit (the DOM's `inputType`; a terminal has no IME composition), and its selection moved
 * @typedef {Readonly<{
 *   type: 'edited',
 *   part: Ref,
 *   value: string,
 *   selection: TextSelection,
 *   inputType: string,
 *   composing: boolean,
 * }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>} FieldFact
 */

/**
 * An announcement: a message id and the values it is about, as a widget makes it
 * @typedef {Readonly<{ message: string, values: Readonly<{ [field: string]: unknown }> }>} Announcement
 */

/**
 * The words for announcements, by message id
 * @typedef {Readonly<{ [message: string]: (values: Readonly<{ [field: string]: unknown }>) => string }>} Messages
 */

/**
 * Where the renderer writes, the terminal's size, and optionally: the app's style table, its text for an item and for
 * a slot it fills (by default none), the words for announcements (a message nothing words is shown as its id), whether
 * announcements are shown on the terminal's last row (by default they are; without it they are ignored), whether each
 * part's extent and the terminal's size are reported (`measure`), and where input and facts the terminal makes go
 * @typedef {Readonly<{
 *   write: (text: string) => void,
 *   columns: number,
 *   rows: number,
 *   styles?: StyleTable,
 *   item?: (item: ItemId, collection: string) => string,
 *   slot?: (slot: string) => string,
 *   messages?: Messages,
 *   status?: boolean,
 *   measure?: boolean,
 *   report?: (input: Focused | TextInput | Fact | FieldFact) => void,
 * }>} TerminalOptions
 */

/** @typedef {Readonly<{ ch: string, sgr: string, key: string | null }>} Cell */

/** @typedef {{ x0: number, y0: number, x1: number, y1: number }} Box */

/**
 * @typedef {Readonly<{
 *   draw: (view: View) => void,
 *   announce: (announcement: Announcement) => void,
 *   hit: (x: number, y: number) => Ref | null,
 *   defaultAction: (input: TerminalInput) => boolean,
 *   focusNext: (direction: 1 | -1) => void,
 *   resize: (columns: number, rows: number) => void,
 *   open: () => void,
 *   close: () => void,
 *   screen: () => readonly string[],
 *   cellAt: (x: number, y: number) => Readonly<{ ch: string, sgr: string }> | null,
 * }>} TerminalRenderer
 */

const ESC = '\u001B'

/** @type {Cell} */
const BLANK = { ch: ' ', key: null, sgr: '' }

/**
 * The escape sequences that draw a row's changed cells
 * @param {readonly Cell[]} row - The row now
 * @param {readonly Cell[] | undefined} before - The row as last drawn, if it was
 * @param {number} y - Its row on the screen
 * @returns {string} The sequences; `''` if nothing changed
 */
function rowChanges(row, before, y) {
  let first = 0
  let last = row.length - 1
  if (before !== undefined) {
    const same = (/** @type {number} */ at) => row[at]?.ch === before[at]?.ch && row[at]?.sgr === before[at]?.sgr
    while (first <= last && same(first)) {
      first += 1
    }
    while (last >= first && same(last)) {
      last -= 1
    }
    if (first > last) {
      return ''
    }
    while (first > 0 && (row[first]?.ch === '' || before[first]?.ch === '')) {
      first -= 1
    }
    while (last + 1 < row.length && (row[last + 1]?.ch === '' || before[last + 1]?.ch === '')) {
      last += 1
    }
  }
  let out = `${ESC}[${String(y + 1)};${String(first + 1)}H`
  /** @type {string | null} */
  let sgr = null
  for (let at = first; at <= last; at += 1) {
    const cell = row[at] ?? BLANK
    if (cell.ch !== '') {
      if (cell.sgr !== sgr) {
        sgr = cell.sgr
        out += setStyle(sgr)
      }
      out += cell.ch
    }
  }
  return `${out}${ESC}[0m`
}

/**
 * Where a popup goes on one side of its anchor: from the anchor's start edge, just past it
 * @param {Side} side - The side
 * @param {Readonly<Box>} anchor - Where the anchor is drawn
 * @param {number} width - The popup's width
 * @param {number} height - Its height
 * @returns {Readonly<{ x: number, y: number }>} Its top left cell
 */
function spotOn(side, anchor, width, height) {
  if (side === 'block-start') {
    return { x: anchor.x0, y: anchor.y0 - height }
  }
  if (side === 'inline-end') {
    return { x: anchor.x1 + 1, y: anchor.y0 }
  }
  if (side === 'inline-start') {
    return { x: anchor.x0 - width, y: anchor.y0 }
  }
  return { x: anchor.x0, y: anchor.y1 + 1 }
}

/**
 * The status row: an announcement, dimmed, cut at the terminal's width
 * @param {string} text - What was said last
 * @param {number} columns - The terminal's width
 * @returns {Cell[]} The row
 */
function statusRow(text, columns) {
  const sgr = sgrOf({ dim: true })
  /** @type {Cell[]} */
  const row = []
  for (const character of text) {
    const width = cellWidth(character)
    if (width <= 0) {
      continue
    }
    if (row.length + width > columns) {
      break
    }
    row.push({ ch: character, key: null, sgr })
    if (width === 2) {
      row.push({ ch: '', key: null, sgr })
    }
  }
  while (row.length < columns) {
    row.push(BLANK)
  }
  return row
}

/**
 * A renderer (docs/architecture.md, Renderers): made with its options `O`, it draws each view it is given
 * @template O
 * @typedef {(options: O) => Readonly<{ draw: (view: View) => void }>} Renderer
 */

/**
 * Draws views in a terminal
 * @param {TerminalOptions} options - Where it writes, the terminal, and the app's styles, items and messages
 * @returns {TerminalRenderer} Drawing a view; showing an announcement; the part drawn at a cell (`null` for none, or
 *   one made inert by a modal popup); doing what the terminal does by default for input nothing else took (Tab moves
 *   focus, a primary press focuses the focusable part pressed, a wheel scrolls, a character goes into a focused text
 *   box), saying whether it did anything; moving focus to the next or previous focusable part; the terminal's new
 *   size; taking the terminal (alternate screen, cursor hidden) and giving it back; and, for tests, the screen's rows
 *   as text and a cell's character and SGR parameters
 */
function terminalRenderer(options) {
  const styles = options.styles ?? {}
  const item = options.item ?? String
  const slot = options.slot ?? (() => '')
  const messages = options.messages ?? {}
  const status = options.status ?? true
  const report = options.report ?? (() => {})
  const measure = options.measure ?? false
  let { columns, rows } = options
  /** @type {View | null} */
  let view = null
  /** @type {string | null} */
  let focusKey = null
  /** @type {string | null} */
  let revealFocus = null
  /** @type {string | null} */
  let revealed = null
  let revealedDrawn = false
  let scroll = 0
  let said = ''
  let draws = 0
  /** @type {ReadonlyMap<string, Entry>} */
  let entries = new Map()
  /** @type {Cell[][]} */
  let canvas = []
  /** @type {Map<string, Box>} */
  let boxes = new Map()
  /** @type {string | null} */
  let modal = null
  /** @type {readonly (readonly Cell[])[] | null} */
  let frame = null
  /** @type {Fact[]} */
  const facts = []
  let flushing = false
  let reportedScroll = 0
  let scrolledByPerson = false
  /** @type {ReadonlyMap<string, Readonly<{ width: number, height: number }>>} */
  let measured = new Map()
  /** @type {Map<string, TextSelection>} Each field's selection, as the terminal keeps it between views */
  const selections = new Map()

  const viewRows = () => Math.max(0, rows - (status ? 1 : 0))

  /**
   * @param {string} key - A part
   * @param {string} outer - Another
   * @returns {boolean} Whether the part is the other or inside it
   */
  const inside = (key, outer) => {
    /** @type {string | null} */
    let at = key
    while (at !== null) {
      if (at === outer) {
        return true
      }
      at = entries.get(at)?.parent ?? null
    }
    return false
  }

  /**
   * @param {string} key - A part
   * @returns {boolean} Whether a shown modal popup makes it inert
   */
  const inert = (key) => modal !== null && !inside(key, modal)

  /**
   * @param {number} y - A row of the canvas
   * @returns {Cell[]} The row, made if it isn't yet
   */
  const rowAt = (y) => {
    while (canvas.length <= y) {
      canvas.push(Array.from({ length: columns }, () => BLANK))
    }
    return canvas[y] ?? []
  }

  /**
   * Puts a character in the canvas, blanking what is left of a wide character it covers half of
   * @param {number} x - Its column
   * @param {number} y - Its row
   * @param {string} ch - The character
   * @param {number} width - The cells it takes, 1 or 2
   * @param {string} sgr - Its style
   * @param {string} key - The part it is drawn for
   */
  const put = (x, y, ch, width, sgr, key) => {
    const row = rowAt(y)
    const under = row[x]
    const previous = row[x - 1]
    if (under?.ch === '' && previous !== undefined) {
      row[x - 1] = { ...previous, ch: ' ' }
    }
    const after = row[x + width]
    if (after?.ch === '') {
      row[x + width] = { ...after, ch: ' ' }
    }
    row[x] = { ch, key, sgr }
    if (width === 2) {
      row[x + 1] = { ch: '', key, sgr }
    }
    const box = boxes.get(key)
    if (box === undefined) {
      boxes.set(key, { x0: x, x1: x + width - 1, y0: y, y1: y })
    } else {
      box.x0 = Math.min(box.x0, x)
      box.x1 = Math.max(box.x1, x + width - 1)
      box.y0 = Math.min(box.y0, y)
      box.y1 = Math.max(box.y1, y)
    }
  }

  /**
   * Paints a line into the canvas, cut at the terminal's width
   * @param {readonly Readonly<{ text: string, key: string, sgr: string }>[]} line - The line
   * @param {number} x0 - The column it starts at
   * @param {number} y - Its row
   */
  const paint = (line, x0, y) => {
    let x = x0
    for (const run of line) {
      for (const character of run.text) {
        let width = cellWidth(character)
        let ch = character
        if (character === '\t') {
          width = 1
          ch = ' '
        }
        if (width === 0 && x > x0) {
          const row = rowAt(y)
          const at = row[x - 1]?.ch === '' ? x - 2 : x - 1
          const base = row[at]
          if (base !== undefined) {
            row[at] = { ...base, ch: base.ch + ch }
          }
        }
        if (width <= 0) {
          continue
        }
        if (x + width > columns) {
          return
        }
        put(x, y, ch, width, run.sgr, run.key)
        x += width
      }
    }
  }

  /**
   * Scrolls the least that brings a part into view
   * @param {string} key - The part
   * @returns {boolean} Whether it is drawn
   */
  const reveal = (key) => {
    const box = boxes.get(key)
    if (box === undefined) {
      return false
    }
    const height = viewRows()
    if (box.y1 >= scroll + height) {
      scroll = box.y1 - height + 1
    }
    if (box.y0 < scroll) {
      scroll = box.y0
    }
    return true
  }

  /**
   * Draws a layer over the canvas, where it goes. A part placed by its geometry takes up its whole rect, drawn or not,
   * so it is in the canvas's extent and can be revealed
   * @param {Layer} layer - The layer
   * @param {readonly (readonly Readonly<{ text: string, key: string, sgr: string, own: boolean }>[])[]} lines - Its
   *   lines
   * @param {string} roomSgr - The style of the room in it
   */
  const place = (layer, lines, roomSgr) => {
    const { geometry, popup } = layer.part
    const rect = geometry?.rect ?? null
    const origin = layer.parent === null ? undefined : boxes.get(layer.parent)
    const room = origin === undefined ? columns : origin.x1 - origin.x0 + 1
    let width = Math.min(columns, Math.max(1, ...lines.map((line) => lineWidth(line))))
    let height = lines.length
    if (rect !== null) {
      width = Math.max(0, rect.width === null ? room - Math.round(rect.x) : Math.round(rect.width))
      height = rect.height === null ? lines.length : Math.max(0, Math.round(rect.height))
    }
    const top = scroll
    const bottom = scroll + viewRows()
    let x = Math.floor((columns - width) / 2)
    let y = top + Math.max(0, Math.floor((bottom - top - height) / 2))
    if (rect !== null) {
      x = (origin?.x0 ?? 0) + Math.round(rect.x + (geometry?.translate?.x ?? 0))
      y = (origin?.y0 ?? 0) + Math.round(rect.y + (geometry?.translate?.y ?? 0))
    } else if (popup !== null && popup.anchor !== null) {
      const anchor = boxes.get(keyOf(popup.anchor))
      if (anchor !== undefined) {
        let spot = spotOn(popup.side, anchor, width, height)
        for (const side of [popup.side, ...popup.fallbacks]) {
          const one = spotOn(side, anchor, width, height)
          if (one.x >= 0 && one.x + width <= columns && one.y >= top && one.y + height <= bottom) {
            spot = one
            break
          }
        }
        x = spot.x
        y = spot.y
      }
    }
    x = Math.max(0, Math.min(x, columns - width))
    y = Math.max(0, y)
    for (let at = 0; at < height; at += 1) {
      const kept = clipLine(lines[at] ?? [], width)
      paint([...kept, { key: layer.key, sgr: roomSgr, text: ' '.repeat(width - lineWidth(kept)) }], x, y + at)
    }
    if (rect !== null && height > 0) {
      rowAt(y + height - 1)
      const box = boxes.get(layer.key)
      boxes.set(layer.key, {
        x0: Math.min(box?.x0 ?? x, x),
        x1: Math.max(box?.x1 ?? x + width - 1, x + width - 1),
        y0: Math.min(box?.y0 ?? y, y),
        y1: Math.max(box?.y1 ?? y + height - 1, y + height - 1),
      })
    }
    if (popup?.modal === true) {
      modal = layer.key
    }
  }

  /**
   * Lays the view out into the canvas: the flow, then the layers over it, where they go with the terminal scrolled as
   * it is
   * @param {View} drawing - The view
   * @param {ReturnType<typeof layouter>} laying - Its layout
   */
  const lay = (drawing, laying) => {
    canvas = []
    boxes = new Map()
    modal = null
    for (const [y, line] of laying.lay(drawing.root, {}, 0).entries()) {
      paint(line, 0, y)
    }
    for (const layer of laying.layers) {
      place(layer, laying.layLayer(layer), sgrOf(laying.styleOf(layer.part, layer.inherited)))
    }
  }

  /**
   * Notes the facts a draw changed, to report once it is done: the root part's scroll position (the terminal scrolls
   * the whole view, so the root is the part that scrolls) and, when measuring, each part's extent (the root's is the
   * room it has on the screen)
   * @param {View} drawing - The view drawn
   */
  const noteFacts = (drawing) => {
    const { root } = drawing
    if (scroll !== reportedScroll) {
      reportedScroll = scroll
      facts.push({ byPerson: scrolledByPerson, item: root.item, part: root.id, type: 'scrolled', x: 0, y: scroll })
    }
    scrolledByPerson = false
    if (!measure) {
      return
    }
    const rootKey = keyOf({ item: root.item, part: root.id })
    /** @type {Map<string, Readonly<{ width: number, height: number }>>} */
    const sizes = new Map([[rootKey, { height: viewRows(), width: columns }]])
    for (const [key, box] of boxes) {
      if (key !== rootKey) {
        sizes.set(key, { height: box.y1 - box.y0 + 1, width: box.x1 - box.x0 + 1 })
      }
    }
    for (const [key, size] of sizes) {
      const before = measured.get(key)
      const entry = entries.get(key)
      if (entry !== undefined && (before?.width !== size.width || before.height !== size.height)) {
        facts.push({ ...size, item: entry.part.item, part: entry.part.id, type: 'measured' })
      }
    }
    measured = sizes
  }

  /**
   * Reports the facts noted, in order. A report can draw again, which notes more; those are reported in turn
   */
  const flush = () => {
    if (flushing) {
      return
    }
    flushing = true
    try {
      for (let fact = facts.shift(); fact !== undefined; fact = facts.shift()) {
        report(fact)
      }
    } finally {
      flushing = false
    }
  }

  /**
   * Brings each field's selection into line with the view: the view's where it gives one, else the one kept, held to
   * the text (at its end, for a field not seen before)
   * @returns {void}
   */
  const keepSelections = () => {
    for (const [key, entry] of entries) {
      const { field } = entry.part
      if (field === null) {
        selections.delete(key)
        continue
      }
      const length = field.value.length
      const kept = field.selection ?? selections.get(key) ?? { direction: 'none', end: length, start: length }
      const start = Math.min(kept.start, length)
      selections.set(key, { direction: kept.direction, end: Math.min(kept.end, length), start })
    }
  }

  /**
   * The field that has focus, with its selection, and whether it takes several lines
   * @returns {Readonly<{ ref: Ref, key: string, field: Field, selection: TextSelection, multiline: boolean }> | null} It,
   *   or `null`
   */
  const focusedField = () => {
    const entry = focusKey === null ? undefined : entries.get(focusKey)
    const field = entry?.part.field ?? null
    const selection = focusKey === null ? undefined : selections.get(focusKey)
    if (focusKey === null || entry === undefined || field === null || selection === undefined) {
      return null
    }
    // A rich field takes several lines as its part's ARIA says
    const multiline = field.kind === 'textarea' || (field.kind === 'rich' && entry.part.aria['multiline'] === true)
    return { field, key: focusKey, multiline, ref: { item: entry.part.item, part: entry.part.id }, selection }
  }

  /**
   * Replaces a field's selection with text, and reports the edit
   * @param {NonNullable<ReturnType<typeof focusedField>>} at - The field
   * @param {number} start - Where the text replaced starts
   * @param {number} end - Where it ends
   * @param {string} text - The text put there
   * @param {string} inputType - The kind of edit
   * @returns {boolean} Whether it edited (a read-only or disabled field isn't)
   */
  const replace = (at, start, end, text, inputType) => {
    if (at.field.readOnly || at.field.disabled) {
      return false
    }
    const value = at.field.value.slice(0, start) + text + at.field.value.slice(end)
    const caret = start + text.length
    /** @type {TextSelection} */
    const selection = { direction: 'none', end: caret, start: caret }
    selections.set(at.key, selection)
    report({ composing: false, inputType, part: at.ref, selection, type: 'edited', value })
    return true
  }

  /**
   * Moves a field's caret, or extends its selection there, and reports it
   * @param {NonNullable<ReturnType<typeof focusedField>>} at - The field
   * @param {number} to - Where the caret goes
   * @param {boolean} extend - Whether the selection grows there from its anchor (Shift held)
   * @returns {boolean} That it moved
   */
  const moveCaret = (at, to, extend) => {
    const { selection } = at
    const anchor = selection.direction === 'backward' ? selection.end : selection.start
    /** @type {TextSelection} */
    const moved = extend
      ? { direction: to < anchor ? 'backward' : 'forward', end: Math.max(anchor, to), start: Math.min(anchor, to) }
      : { direction: 'none', end: to, start: to }
    selections.set(at.key, moved)
    report({ part: at.ref, selection: moved, type: 'textSelected' })
    render()
    return true
  }

  /**
   * A key's edit of the field that has focus, as a platform's field takes keys: text typed, Backspace and Delete, Enter
   * in a multiline field, and the caret moved by Left, Right, Home and End (to the line's ends), Shift extending
   * @param {NonNullable<ReturnType<typeof focusedField>>} at - The field
   * @param {TerminalInput & Readonly<{ type: 'keyDown' }>} input - The key
   * @returns {boolean} Whether the field took it
   */
  const editField = (at, input) => {
    const { field, selection } = at
    const { start, end } = selection
    const value = field.value
    const caret = selection.direction === 'backward' ? start : end
    const collapsed = start === end
    /**
     * @param {number} offset - An offset in the text
     * @returns {number} The offset before the character that ends there (a surrogate pair is one character)
     */
    const before = (offset) =>
      offset >= 2 && (value.codePointAt(offset - 2) ?? 0) > 65_535 ? offset - 2 : Math.max(0, offset - 1)
    /**
     * @param {number} offset - An offset in the text
     * @returns {number} The offset after the character that starts there
     */
    const after = (offset) => Math.min(value.length, offset + ((value.codePointAt(offset) ?? 0) > 65_535 ? 2 : 1))
    const lineStart = value.lastIndexOf('\n', caret - 1) + 1
    const nextBreak = value.indexOf('\n', caret)
    const lineEnd = nextBreak === -1 ? value.length : nextBreak
    switch (input.key) {
      case 'Backspace': {
        return replace(at, collapsed ? before(start) : start, end, '', 'deleteContentBackward')
      }
      case 'Delete': {
        return replace(at, start, collapsed ? after(end) : end, '', 'deleteContentForward')
      }
      case 'Enter': {
        return at.multiline && replace(at, start, end, '\n', 'insertLineBreak')
      }
      case 'ArrowLeft': {
        return moveCaret(at, input.shift || collapsed ? before(caret) : start, input.shift)
      }
      case 'ArrowRight': {
        return moveCaret(at, input.shift || collapsed ? after(caret) : end, input.shift)
      }
      case 'Home': {
        return moveCaret(at, lineStart, input.shift)
      }
      case 'End': {
        return moveCaret(at, lineEnd, input.shift)
      }
      default: {
        return /^.$/u.test(input.key) && replace(at, start, end, input.key, 'insertText')
      }
    }
  }

  /**
   * Lays the view out, brings what it reveals into view, writes what changed, and reports the facts that changed
   */
  const render = () => {
    if (view === null) {
      return
    }
    const drawing = view
    entries = index(drawing.root)
    /** @type {string[]} */
    const lit = []
    const focused = focusKey === null ? undefined : entries.get(focusKey)
    if (focusKey !== null && focused !== undefined) {
      lit.push(focusKey, ...refsOf(focused.part.aria['activedescendant']).map((ref) => keyOf(ref)))
    }
    keepSelections()
    const fieldFocused = focused?.part.field ?? null
    const kept = focusKey === null ? undefined : selections.get(focusKey)
    const caret =
      focusKey === null || fieldFocused === null || kept === undefined
        ? null
        : { at: kept.direction === 'backward' ? kept.start : kept.end, key: focusKey }
    const laying = layouter(entries, { caret, columns, item, lit, slot, styles })
    const before = scroll
    lay(drawing, laying)
    if (revealFocus !== null && reveal(revealFocus)) {
      revealFocus = null
    }
    const wanted = drawing.reveal === null ? null : keyOf(drawing.reveal)
    if (wanted !== revealed || !revealedDrawn) {
      revealed = wanted
      revealedDrawn = wanted !== null && reveal(wanted)
    }
    scroll = Math.max(0, Math.min(scroll, canvas.length - viewRows()))
    if (scroll !== before) {
      lay(drawing, laying)
    }
    const blankRow = Array.from({ length: columns }, () => BLANK)
    /** @type {(readonly Cell[])[]} */
    const next = []
    for (let y = 0; y < viewRows(); y += 1) {
      next.push(canvas[scroll + y] ?? blankRow)
    }
    if (status && rows > 0) {
      next.push(statusRow(said, columns))
    }
    let out = ''
    for (const [y, row] of next.entries()) {
      out += rowChanges(row, frame?.[y], y)
    }
    frame = next
    if (out !== '') {
      options.write(out)
    }
    noteFacts(drawing)
    flush()
  }

  /**
   * Moves focus as the terminal does by itself, and reports it
   * @param {string | null} key - The part, or `null` for none
   */
  const moveFocus = (key) => {
    if (key === focusKey) {
      return
    }
    focusKey = key
    revealFocus = key
    const before = draws
    const entry = key === null ? undefined : entries.get(key)
    report({ part: entry === undefined ? null : { item: entry.part.item, part: entry.part.id }, type: 'focused' })
    if (draws === before) {
      render()
    }
  }

  /**
   * The parts Tab moves through, in order: positive `tabindex` first, by it, then `tabindex` 0, in tree order; only
   * shown parts, and only inside a shown modal popup
   * @returns {string[]} Their keys
   */
  const tabOrder = () => {
    /** @type {Readonly<{ key: string, tabindex: number }>[]} */
    const positive = []
    /** @type {string[]} */
    const zero = []
    for (const [key, { part, shown }] of entries) {
      if (shown && part.tabindex !== null && !inert(key)) {
        if (part.tabindex > 0) {
          positive.push({ key, tabindex: part.tabindex })
        } else if (part.tabindex === 0) {
          zero.push(key)
        }
      }
    }
    return [...positive.toSorted((a, b) => a.tabindex - b.tabindex).map((one) => one.key), ...zero]
  }

  /** @param {1 | -1} direction - On, or back */
  const focusNext = (direction) => {
    const order = tabOrder()
    if (order.length === 0) {
      return
    }
    const at = focusKey === null ? -1 : order.indexOf(focusKey)
    const next = at === -1 ? (direction > 0 ? 0 : order.length - 1) : (at + direction + order.length) % order.length
    moveFocus(order[next] ?? null)
  }

  /**
   * Focus for a primary press on a part: the focusable part pressed or around it, or none
   * @param {string | null} part - The part pressed's id
   * @param {ItemId | null} pressedItem - The item it is drawn for
   * @returns {boolean} Whether the press did anything
   */
  const pressFocus = (part, pressedItem) => {
    if (part === null) {
      if (modal !== null) {
        return false
      }
      moveFocus(null)
      return true
    }
    /** @type {string | null} */
    let at = keyOf({ item: pressedItem, part })
    while (at !== null) {
      if (entries.get(at)?.part.tabindex !== null) {
        moveFocus(at)
        return true
      }
      at = entries.get(at)?.parent ?? null
    }
    if (modal === null) {
      moveFocus(null)
      return true
    }
    return false
  }

  return {
    announce(announcement) {
      if (!status) {
        return
      }
      said = messages[announcement.message]?.(announcement.values) ?? announcement.message
      render()
    },
    cellAt(x, y) {
      const cell = frame?.[y]?.[x]
      return cell === undefined ? null : { ch: cell.ch, sgr: cell.sgr }
    },
    close() {
      options.write(`${ESC}[0m${ESC}[?25h${ESC}[?1049l`)
    },
    defaultAction(input) {
      if (input.type === 'keyDown') {
        if (input.alt || input.ctrl || input.meta) {
          return false
        }
        if (input.key === 'Tab') {
          focusNext(input.shift ? -1 : 1)
          return true
        }
        const at = focusedField()
        if (at !== null) {
          return editField(at, input)
        }
        const role = focusKey === null ? null : (entries.get(focusKey)?.part.role ?? null)
        if (/^.$/u.test(input.key) && (role === 'textbox' || role === 'searchbox')) {
          report({ now: input.now, text: input.key, type: 'text' })
          return true
        }
        return false
      }
      if (input.type === 'pointer') {
        return input.phase === 'down' && input.button === 0 && pressFocus(input.part, input.item)
      }
      if (input.type === 'text') {
        const at = focusedField()
        return at !== null && replace(at, at.selection.start, at.selection.end, input.text, 'insertFromPaste')
      }
      const before = scroll
      scroll = Math.max(0, Math.min(scroll + input.dy, canvas.length - viewRows()))
      if (scroll === before) {
        return false
      }
      scrolledByPerson = true
      render()
      return true
    },
    draw(next) {
      view = next
      const key = next.focus === null ? null : keyOf(next.focus)
      if (key !== focusKey) {
        focusKey = key
        revealFocus = key
      }
      draws += 1
      render()
    },
    focusNext,
    hit(x, y) {
      if (x < 0 || x >= columns || y < 0 || y >= viewRows()) {
        return null
      }
      const key = canvas[scroll + y]?.[x]?.key ?? null
      const entry = key === null ? undefined : entries.get(key)
      if (key === null || entry === undefined || inert(key)) {
        return null
      }
      return { item: entry.part.item, part: entry.part.id }
    },
    open() {
      options.write(`${ESC}[?1049h${ESC}[?25l${ESC}[H${ESC}[2J`)
      frame = null
      render()
    },
    resize(nextColumns, nextRows) {
      columns = nextColumns
      rows = nextRows
      frame = null
      if (measure) {
        facts.push({ height: rows, type: 'resized', width: columns })
      }
      render()
    },
    screen() {
      return (frame ?? []).map((row) =>
        row
          .map((cell) => cell.ch)
          .join('')
          .trimEnd(),
      )
    },
  }
}

export { terminalRenderer }
