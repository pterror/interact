/**
 * A view laid out as lines of styled text, by role: a button is `[ text ]`, an option a line with a tick when it is
 * selected, a checkbox `[x]`, a dialog a box titled by what labels it, a tab list one line of tabs, and a part with no
 * role its content, text and parts with no role of their own running together on a line. Parts with roles start lines
 * of their own. A popup, and a part a layout places (`geometry.rect`), are laid out apart as layers for the renderer to
 * draw over the rest.
 */

/** @import { AriaValue, ItemId, Part, Ref } from '@pterror/interact-behavior/view' */
/** @import { Style, StyleTable } from './style.js' */

import { hooksOf, sgrOf } from './style.js'
import { cellWidth, textWidth } from './width.js'

/**
 * Text drawn for a part. `own` is the part's own drawing (its text and its role's marks), which focus lights; the rest
 * is room inside it (indents, padding), which takes its style and its hits but isn't lit
 * @typedef {Readonly<{ text: string, key: string, sgr: string, own: boolean }>} Run
 */

/** @typedef {readonly Run[]} Line */

/**
 * A part in the view: the part around it, and whether it is shown (neither it nor a part around it is hidden)
 * @typedef {Readonly<{ part: Part, parent: string | null, shown: boolean }>} Entry
 */

/**
 * A part drawn over the rest: a popup, or a part placed by its geometry, with the style it inherits
 * @typedef {Readonly<{ key: string, part: Part, parent: string | null, inherited: Style }>} Layer
 */

/**
 * The app's style table, its text for items and for the slots it fills, the terminal's width, the parts lit as
 * focused (the focused part, and the part it names as its active descendant), and the caret of the field that has
 * focus (its key, and the offset in its text), drawn as its one cell not lit
 * @typedef {Readonly<{
 *   styles: StyleTable,
 *   item: (item: ItemId, collection: string) => string,
 *   slot: (slot: string) => string,
 *   columns: number,
 *   lit: readonly string[],
 *   caret: Readonly<{ key: string, at: number }> | null,
 * }>} LayoutOptions
 */

/** The renderer's own look for a role, under the app's styles */
const ROLE_STYLES = /** @type {Readonly<{ [role: string]: Style }>} */ ({
  heading: { bold: true },
  link: { underline: true },
  searchbox: { underline: true },
  textbox: { underline: true },
})

/** The cells a bar (slider, progress bar, meter) takes */
const BAR = 10

/**
 * How a role is drawn: `control`, a line with the role's marks around the part's inline content; `box`, a box around
 * its content; `across`, its parts side by side (unless `aria-orientation` is vertical); `inline`, running with text
 * when its content does too, as a part with no role does; `flow`, its content in order
 * @param {string | null} role - The role
 * @returns {'control' | 'box' | 'across' | 'inline' | 'flow'} How it is drawn
 */
function drawnAs(role) {
  switch (role) {
    case 'button':
    case 'checkbox':
    case 'combobox':
    case 'heading':
    case 'menuitem':
    case 'menuitemcheckbox':
    case 'menuitemradio':
    case 'meter':
    case 'option':
    case 'progressbar':
    case 'radio':
    case 'searchbox':
    case 'separator':
    case 'slider':
    case 'switch':
    case 'tab':
    case 'textbox':
    case 'treeitem': {
      return 'control'
    }
    case 'alertdialog':
    case 'dialog': {
      return 'box'
    }
    case 'menubar':
    case 'row':
    case 'tablist':
    case 'toolbar': {
      return 'across'
    }
    case null:
    case 'img':
    case 'link': {
      return 'inline'
    }
    default: {
      return 'flow'
    }
  }
}

/**
 * @param {Part} part - A part
 * @returns {string | null} The role it is drawn by: its own, or a text box's for a field with none
 */
function roleOf(part) {
  return part.role === null && part.field !== null ? 'textbox' : part.role
}

/**
 * @param {Part} part - A part
 * @returns {boolean} Whether it is drawn apart from the flow, as a layer
 */
function apart(part) {
  return part.popup !== null || (part.geometry?.rect ?? null) !== null
}

/**
 * @param {Part} part - A part
 * @returns {boolean} Whether it runs inline with text
 */
function isInline(part) {
  return (
    drawnAs(roleOf(part)) === 'inline' &&
    !apart(part) &&
    part.content.every((content) => !('part' in content) || content.part.hidden || isInline(content.part))
  )
}

/**
 * @param {unknown} value - A value
 * @returns {value is Ref} Whether it references a part
 */
function isRef(value) {
  return typeof value === 'object' && value !== null && 'part' in value && 'item' in value
}

/**
 * A part's key: its id and the item it is drawn for, as one string
 * @param {Ref} ref - The part
 * @returns {string} The key
 */
function keyOf(ref) {
  return JSON.stringify([ref.part, ref.item])
}

/**
 * @param {Part} part - A part
 * @returns {string} Its key
 */
function partKey(part) {
  return keyOf({ item: part.item, part: part.id })
}

/**
 * @param {AriaValue | undefined} value - An ARIA value
 * @returns {Ref[]} The parts it references
 */
function refsOf(value) {
  if (Array.isArray(value)) {
    return value.filter((one) => isRef(one))
  }
  return isRef(value) ? [value] : []
}

/**
 * Every part in a view, in tree order
 * @param {Part} root - The root part
 * @returns {Map<string, Entry>} The parts by key
 */
function index(root) {
  /** @type {Map<string, Entry>} */
  const entries = new Map()
  /**
   * @param {Part} part - A part
   * @param {string | null} parent - The part around it
   * @param {boolean} shown - Whether the part around it is shown
   */
  const visit = (part, parent, shown) => {
    const key = partKey(part)
    const visible = shown && !part.hidden
    entries.set(key, { parent, part, shown: visible })
    for (const content of part.content) {
      if ('part' in content) {
        visit(content.part, key, visible)
      }
    }
  }
  visit(root, null, true)
  return entries
}

/**
 * @param {Line} line - A line
 * @returns {number} The cells it takes
 */
function lineWidth(line) {
  let width = 0
  for (const run of line) {
    width += textWidth(run.text)
  }
  return width
}

/**
 * A text cut to a width
 * @param {string} text - The text
 * @param {number} width - The cells it may take
 * @returns {string} What fits
 */
function clipText(text, width) {
  let left = width
  let kept = ''
  for (const character of text) {
    const cells = Math.max(0, cellWidth(character))
    if (cells > left) {
      break
    }
    left -= cells
    kept += character
  }
  return kept
}

/**
 * A line cut to a width
 * @param {Line} line - The line
 * @param {number} width - The cells it may take
 * @returns {Run[]} What fits
 */
function clipLine(line, width) {
  /** @type {Run[]} */
  const kept = []
  let left = width
  for (const run of line) {
    const text = clipText(run.text, left)
    if (text !== '') {
      kept.push({ ...run, text })
    }
    left -= textWidth(text)
    if (text !== run.text) {
      break
    }
  }
  return kept
}

/**
 * Lines built from runs, broken where text has a line break, and from whole lines
 * @param {Run | null} indent - What each line built from runs starts with
 * @returns {Readonly<{ add: (run: Run) => void, lines: (lines: readonly Line[]) => void, done: () => Line[] }>} Adding
 *   a run, adding lines, and the lines
 */
function builder(indent) {
  /** @type {Line[]} */
  const built = []
  /** @type {Run[] | null} */
  let current = null
  const start = () => (indent === null ? [] : [indent])
  const flush = () => {
    if (current !== null) {
      built.push(current)
      current = null
    }
  }
  return {
    add(run) {
      for (const [at, piece] of run.text.split('\n').entries()) {
        if (at > 0) {
          built.push(current ?? start())
          current = null
        }
        if (piece !== '') {
          current ??= start()
          current.push({ ...run, text: piece })
        }
      }
    },
    done() {
      flush()
      return built
    },
    lines(lines) {
      flush()
      built.push(...lines)
    },
  }
}

/**
 * Lays out parts. What it lays out apart, it adds to `layers`, in the order they are met
 * @param {ReadonlyMap<string, Entry>} entries - Every part in the view
 * @param {LayoutOptions} options - Styles, items, width, and what is lit
 * @returns {Readonly<{
 *   lay: (part: Part, inherited: Style, indent: number) => Line[],
 *   layLayer: (layer: Layer) => Line[],
 *   styleOf: (part: Part, inherited: Style) => Style,
 *   layers: readonly Layer[],
 * }>} Laying out a part (or a layer) at an indent with what it inherits, the style a part takes, and the layers met
 */
function layouter(entries, options) {
  /** @type {Layer[]} */
  const layers = []

  /**
   * @param {Part} part - A part
   * @param {Style} inherited - What the part around it has
   * @returns {Style} Its style
   */
  const styleOf = (part, inherited) => {
    /** @type {Style} */
    let style = { ...inherited, ...ROLE_STYLES[part.role ?? ''] }
    if (part.aria['disabled'] === true) {
      style = { ...style, dim: true }
    }
    for (const hook of hooksOf(part)) {
      style = { ...style, ...options.styles[hook] }
    }
    return style
  }

  /**
   * How a part's runs are made
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @returns {Readonly<{ own: (text: string) => Run, room: (text: string) => Run }>} Its own drawing, and room in it
   */
  const runsOf = (part, style) => {
    const key = partKey(part)
    const lit = options.lit.includes(key)
    const ownSgr = sgrOf(lit ? { ...style, inverse: style.inverse !== true } : style)
    const roomSgr = sgrOf(style)
    return {
      own: (text) => ({ key, own: true, sgr: ownSgr, text }),
      room: (text) => ({ key, own: false, sgr: roomSgr, text }),
    }
  }

  /**
   * A part's inline content: its text and items, and the inline parts in it with theirs
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @returns {Run[]} The runs
   */
  const inline = (part, style) => {
    const { own } = runsOf(part, style)
    if (part.field !== null) {
      return fieldRuns(part, style)
    }
    return part.content.flatMap((content) => {
      if ('text' in content) {
        return [own(content.text)]
      }
      if ('item' in content) {
        return [own(options.item(content.item, content.collection))]
      }
      if ('slot' in content) {
        return [own(options.slot(content.slot))]
      }
      const child = content.part
      return !child.hidden && isInline(child) ? inline(child, styleOf(child, style)) : []
    })
  }

  /**
   * A field's text (its placeholder, dimmed, while it has none), its caret a cell of its own where it has focus
   * @param {Part} part - The part, a field
   * @param {Style} style - Its style
   * @returns {Run[]} The runs
   */
  const fieldRuns = (part, style) => {
    const { own } = runsOf(part, style)
    const value = part.field?.value ?? ''
    const placeholder = part.field?.placeholder ?? null
    const key = partKey(part)
    const { caret } = options
    const focused = caret?.key === key
    /** @type {(text: string) => Run} */
    const caretRun = (text) => ({ key, own: true, sgr: sgrOf(style), text })
    if (value === '' && placeholder !== null) {
      const dim = { ...own(placeholder), sgr: sgrOf({ ...style, dim: true }) }
      const [first = ' '] = placeholder
      return focused ? [caretRun(first), { ...dim, text: placeholder.slice(first.length) }] : [dim]
    }
    if (!focused) {
      return [own(value)]
    }
    const at = Math.max(0, Math.min(caret.at, value.length))
    const [char = ' '] = value.slice(at)
    return [own(value.slice(0, at)), caretRun(char === '\n' ? ' ' : char), own(value.slice(at + char.length))]
  }

  /**
   * A part's content in order, on lines. Parts run inline with the text and items beside them (where they are inline
   * themselves); among only parts, and with roles, each part takes lines of its own
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @param {number} indent - The column its lines start at
   * @param {readonly string[]} skip - Keys of parts left out
   * @returns {Line[]} The lines
   */
  const flow = (part, style, indent, skip) => {
    const { own, room } = runsOf(part, style)
    const lines = builder(indent > 0 ? room(' '.repeat(indent)) : null)
    const inner = indent + (part.role === 'group' ? 2 : 0)
    const mixed = part.content.some((content) => !('part' in content))
    for (const content of part.content) {
      if ('text' in content) {
        lines.add(own(content.text))
      } else if ('item' in content) {
        lines.add(own(options.item(content.item, content.collection)))
      } else if ('slot' in content) {
        lines.add(own(options.slot(content.slot)))
      } else if (!content.part.hidden && !skip.includes(partKey(content.part))) {
        const child = content.part
        if (mixed && isInline(child)) {
          for (const run of inline(child, styleOf(child, style))) {
            lines.add(run)
          }
        } else {
          lines.lines(lay(child, style, inner))
        }
      }
    }
    return lines.done()
  }

  /**
   * The parts with roles in a part, laid out below it
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @param {number} indent - The column they start at
   * @returns {Line[]} Their lines
   */
  const below = (part, style, indent) =>
    part.content.flatMap((content) =>
      'part' in content && !content.part.hidden && !isInline(content.part) ? lay(content.part, style, indent) : [],
    )

  /**
   * A part drawn as a control: its role's marks around its inline content
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @param {number} indent - Its column
   * @returns {Line[]} Its lines, and those of the parts with roles in it, indented below
   */
  const control = (part, style, indent) => {
    const { own, room } = runsOf(part, style)
    const { aria } = part
    const role = roleOf(part)
    const text = inline(part, style)
    const checked = aria['checked']
    const label = typeof aria['label'] === 'string' ? `${aria['label']}: ` : ''
    /** @type {readonly [string, string]} */
    let marks = ['', '']
    switch (role ?? '') {
      case 'button': {
        marks = ['[ ', `${aria['haspopup'] === undefined || aria['haspopup'] === false ? '' : ' ▾'} ]`]
        break
      }
      case 'checkbox':
      case 'menuitemcheckbox':
      case 'switch': {
        marks = [checked === true ? '[x] ' : checked === 'mixed' ? '[-] ' : '[ ] ', '']
        break
      }
      case 'radio':
      case 'menuitemradio': {
        marks = [checked === true ? '(•) ' : '( ) ', '']
        break
      }
      case 'combobox': {
        marks = ['[ ', ` ${aria['expanded'] === true ? '▴' : '▾'} ]`]
        break
      }
      case 'option': {
        marks = [aria['selected'] === true ? '✓ ' : '  ', '']
        break
      }
      case 'treeitem': {
        marks = [aria['expanded'] === true ? '▾ ' : aria['expanded'] === false ? '▸ ' : '  ', '']
        break
      }
      case 'menuitem': {
        marks = ['', aria['haspopup'] === undefined || aria['haspopup'] === false ? '' : ' ▸']
        break
      }
      case 'tab': {
        marks = aria['selected'] === true ? ['[', ']'] : [' ', ' ']
        break
      }
      case 'textbox':
      case 'searchbox': {
        marks = ['', ' ']
        break
      }
      case 'meter':
      case 'progressbar':
      case 'slider': {
        const now = typeof aria['valuenow'] === 'number' ? aria['valuenow'] : 0
        const min = typeof aria['valuemin'] === 'number' ? aria['valuemin'] : 0
        const max = typeof aria['valuemax'] === 'number' ? aria['valuemax'] : 100
        const filled = max > min ? Math.round(((Math.min(max, Math.max(min, now)) - min) / (max - min)) * BAR) : 0
        marks = [`[${'█'.repeat(filled)}${'─'.repeat(BAR - filled)}]${text.length > 0 ? ' ' : ''}`, '']
        break
      }
      case 'separator': {
        marks = ['─'.repeat(Math.max(1, options.columns - indent)), '']
        break
      }
      default: {
        break
      }
    }
    const lines = builder(indent > 0 ? room(' '.repeat(indent)) : null)
    if (label !== '' && (role === 'combobox' || role === 'textbox' || role === 'searchbox' || part.field !== null)) {
      lines.add(room(label))
    }
    if (marks[0] !== '') {
      lines.add(own(marks[0]))
    }
    for (const run of text) {
      lines.add(run)
    }
    if (marks[1] !== '') {
      lines.add(own(marks[1]))
    }
    const drawn = lines.done()
    return [...(drawn.length === 0 ? [[own('')]] : drawn), ...below(part, style, indent + 2)]
  }

  /**
   * A part drawn as a box, titled by the parts that label it or by its label
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @param {number} indent - Its column
   * @returns {Line[]} Its lines
   */
  const box = (part, style, indent) => {
    const { own, room } = runsOf(part, style)
    const labelledBy = refsOf(part.aria['labelledby']).map((ref) => keyOf(ref))
    const titled = labelledBy.flatMap((key) => {
      const entry = entries.get(key)
      return entry === undefined
        ? []
        : [
            inline(entry.part, styleOf(entry.part, style))
              .map((run) => run.text)
              .join(''),
          ]
    })
    const label =
      titled.length > 0 ? titled.join(' ') : typeof part.aria['label'] === 'string' ? part.aria['label'] : ''
    const body = flow(part, style, 0, labelledBy)
    const room4 = Math.max(1, options.columns - indent - 4)
    const title = label === '' ? '' : ` ${clipText(label, room4 - 1)} `
    const inner = Math.min(room4, Math.max(1, textWidth(title) - 1, ...body.map((line) => lineWidth(line))))
    const lead = indent > 0 ? [room(' '.repeat(indent))] : []
    return [
      [...lead, own(`┌─${title}${'─'.repeat(Math.max(0, inner + 1 - textWidth(title)))}┐`)],
      ...body.map((line) => {
        const kept = clipLine(line, inner)
        return [...lead, own('│ '), ...kept, room(' '.repeat(inner - lineWidth(kept))), own(' │')]
      }),
      [...lead, own(`└${'─'.repeat(inner + 2)}┘`)],
    ]
  }

  /**
   * A part whose parts are laid side by side, when each takes one line
   * @param {Part} part - The part
   * @param {Style} style - Its style
   * @param {number} indent - Its column
   * @returns {Line[]} Its lines
   */
  const across = (part, style, indent) => {
    if (!part.content.every((content) => 'part' in content)) {
      return flow(part, style, indent, [])
    }
    const { room } = runsOf(part, style)
    const lead = indent > 0 ? [room(' '.repeat(indent))] : []
    /** @type {readonly (readonly Line[])[]} */
    const children = part.content.flatMap((content) =>
      'part' in content && !content.part.hidden ? [lay(content.part, style, 0)] : [],
    )
    if (children.some((lines) => lines.length > 1)) {
      return children.flatMap((lines) => lines.map((one) => [...lead, ...one]))
    }
    /** @type {Run[]} */
    const line = [...lead]
    for (const [at, [first = []] = []] of children.filter((lines) => lines.length > 0).entries()) {
      if (at > 0) {
        line.push(room(' '))
      }
      line.push(...first)
    }
    return line.length === lead.length ? [] : [line]
  }

  /**
   * @param {Part} part - A part
   * @param {Style} inherited - What the part around it has
   * @param {number} indent - Its column
   * @param {boolean} asLayer - Whether it is laid out as a layer, rather than met in the flow
   * @returns {Line[]} Its lines; none if it is hidden, or met in the flow but drawn apart
   */
  const layAt = (part, inherited, indent, asLayer) => {
    if (part.hidden) {
      return []
    }
    const key = partKey(part)
    if (!asLayer && apart(part)) {
      layers.push({ inherited, key, parent: entries.get(key)?.parent ?? null, part })
      return []
    }
    const style = styleOf(part, inherited)
    const drawn = drawnAs(roleOf(part))
    if (drawn === 'control') {
      return control(part, style, indent)
    }
    if (drawn === 'box') {
      return box(part, style, indent)
    }
    if (drawn === 'across' && part.aria['orientation'] !== 'vertical') {
      return across(part, style, indent)
    }
    if (part.role === 'img' && part.content.length === 0 && typeof part.aria['label'] === 'string') {
      return [[runsOf(part, style).own(part.aria['label'])]]
    }
    return flow(part, style, indent, [])
  }

  /**
   * @param {Part} part - A part met in the flow
   * @param {Style} inherited - What the part around it has
   * @param {number} indent - Its column
   * @returns {Line[]} Its lines
   */
  function lay(part, inherited, indent) {
    return layAt(part, inherited, indent, false)
  }

  return {
    lay,
    layLayer: (layer) => layAt(layer.part, layer.inherited, 0, true),
    layers,
    styleOf,
  }
}

export { clipLine, index, keyOf, layouter, lineWidth, partKey, refsOf }
