/**
 * The terminal's input source: the text a terminal in raw mode sends, decoded into normalized input, the shapes every
 * input source gives. Keys become `keyDown` with UI Events `key` values; a terminal reports no key release and no
 * auto-repeat, so `repeat` is always `false`. `code` is the UI Events code where the bytes name a physical key (arrows,
 * Enter, F1) and `Unidentified` where they name only a character. xterm's SGR mouse reports become `pointer` and
 * `wheel` input at a cell (from 0), with the part and item drawn there, which the renderer's hit test gives. Bracketed
 * paste becomes `text`. Every input says when it came (`now`), on the host's clock the decoder is given: a terminal
 * stamps nothing itself.
 *
 * A sequence split across chunks is kept until the rest arrives, except a lone ESC at a chunk's end, which is the
 * Escape key: terminals send each sequence in one write.
 */

/** @import { ItemId, Ref } from '@pterror/interact-behavior/view' */

/**
 * @typedef {Readonly<{
 *   type: 'keyDown',
 *   key: string,
 *   code: string,
 *   alt: boolean,
 *   ctrl: boolean,
 *   meta: boolean,
 *   shift: boolean,
 *   repeat: boolean,
 *   now: number,
 * }>} KeyDown
 */

/**
 * A pointer's press, motion or release at a cell, with the modifiers held. `button` is the DOM's numbering (0 primary,
 * 1 middle, 2 secondary, 3 back, 4 forward), and -1 for motion
 * @typedef {Readonly<{
 *   type: 'pointer',
 *   phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   pointer: number,
 *   kind: 'mouse' | 'pen' | 'touch',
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
 * A wheel's turn over a cell, in cells to scroll, with the modifiers held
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

/** @typedef {Readonly<{ type: 'text', text: string, now: number }>} TextInput */

/** @typedef {KeyDown | PointerInput | WheelInput | TextInput} TerminalInput */

/**
 * An input as decoded, before it is stamped with when it came
 * @typedef {Omit<KeyDown, 'now'> | Omit<PointerInput, 'now'> | Omit<WheelInput, 'now'>} Decoded
 */

/**
 * @typedef {Readonly<{ alt: boolean, ctrl: boolean, meta: boolean, shift: boolean }>} Modifiers
 */

const ESC = '\u001B'
const PASTE_END = `${ESC}[201~`

/** The cells one notch of the wheel scrolls */
const WHEEL_STEP = 3

/**
 * What the terminal is asked to report: button presses and motion while pressed (1002) as SGR (1006), and pastes
 * bracketed (2004)
 */
const reportingOn = `${ESC}[?1002h${ESC}[?1006h${ESC}[?2004h`
const reportingOff = `${ESC}[?2004l${ESC}[?1006l${ESC}[?1002l`

/** @type {Modifiers} */
const NONE = { alt: false, ctrl: false, meta: false, shift: false }

/**
 * Keys a CSI sequence names by its final byte
 * @type {Readonly<{ [final: string]: string }>}
 */
const BY_FINAL = {
  A: 'ArrowUp',
  B: 'ArrowDown',
  C: 'ArrowRight',
  D: 'ArrowLeft',
  E: 'Clear',
  F: 'End',
  H: 'Home',
  P: 'F1',
  Q: 'F2',
  R: 'F3',
  S: 'F4',
}

/**
 * Keys a `CSI <number> ~` sequence names by its number
 * @type {Readonly<{ [number: string]: string }>}
 */
const BY_NUMBER = {
  1: 'Home',
  2: 'Insert',
  3: 'Delete',
  4: 'End',
  5: 'PageUp',
  6: 'PageDown',
  7: 'Home',
  8: 'End',
  11: 'F1',
  12: 'F2',
  13: 'F3',
  14: 'F4',
  15: 'F5',
  17: 'F6',
  18: 'F7',
  19: 'F8',
  20: 'F9',
  21: 'F10',
  23: 'F11',
  24: 'F12',
}

/**
 * @param {string} key - A UI Events key value
 * @param {string} code - Its code
 * @param {Modifiers} held - The modifiers held
 * @returns {Omit<KeyDown, 'now'>} The key press
 */
function keyDown(key, code, held) {
  return { ...held, code, key, repeat: false, type: 'keyDown' }
}

/**
 * A named key: one whose bytes say which key it is
 * @param {string} key - Its key value, which is also its code
 * @param {Modifiers} held - The modifiers held
 * @returns {Omit<KeyDown, 'now'>} The key press
 */
function named(key, held) {
  return keyDown(key, key, held)
}

/**
 * A character typed, or a control code: what a key sends without an escape sequence. Codes 1–26 are Ctrl with the
 * letter 96 on, 28–31 Ctrl with the character 64 on (`\`, `]`, `^`, `_`); 128–159 are C1 controls no key sends
 * @param {number} code - The code point
 * @param {Modifiers} held - Modifiers known from around it (Alt, from a leading ESC)
 * @returns {Omit<KeyDown, 'now'> | null} The key press, or `null` for a code no key sends
 */
function plainKey(code, held) {
  if (!Number.isInteger(code) || code < 0 || code > 1_114_111) {
    return null
  }
  switch (code) {
    case 13:
    case 10: {
      return named('Enter', held)
    }
    case 9: {
      return named('Tab', held)
    }
    case 127: {
      return named('Backspace', held)
    }
    case 27: {
      return named('Escape', held)
    }
    case 0: {
      return keyDown(' ', 'Space', { ...held, ctrl: true })
    }
    default: {
      break
    }
  }
  if (code < 27) {
    return keyDown(String.fromCodePoint(code + 96), 'Unidentified', { ...held, ctrl: true })
  }
  if (code < 32) {
    return keyDown(String.fromCodePoint(code + 64), 'Unidentified', { ...held, ctrl: true })
  }
  if (code >= 128 && code < 160) {
    return null
  }
  const character = String.fromCodePoint(code)
  if (character === ' ') {
    return keyDown(' ', 'Space', held)
  }
  const shifted = character !== character.toLowerCase() && character === character.toUpperCase()
  return keyDown(character, 'Unidentified', { ...held, shift: held.shift || shifted })
}

/**
 * The modifiers an xterm modifier parameter names (1 + Shift 1, Alt 2, Ctrl 4, Meta 8)
 * @param {number} parameter - The parameter; 0 or 1 for none
 * @returns {Modifiers} The modifiers
 */
function modifiersOf(parameter) {
  const bits = Math.max(0, parameter - 1)
  return { alt: (bits & 2) !== 0, ctrl: (bits & 4) !== 0, meta: (bits & 8) !== 0, shift: (bits & 1) !== 0 }
}

/**
 * Where a CSI sequence ends: the index of its final byte, or of the first byte that can't continue it in a malformed
 * one
 * @param {string} text - The text
 * @param {number} from - Where the sequence's parameters start
 * @returns {number} The final byte's index, or -1 if the text ends first
 */
function finalOf(text, from) {
  for (let at = from; at < text.length; at += 1) {
    const code = text.codePointAt(at) ?? 0
    if (code < 32 || code > 63) {
      return at
    }
  }
  return -1
}

/**
 * This input source (docs/architecture.md, Input): given the renderer's hit test and the host's clock, it turns the
 * text a terminal sends into normalized input
 * @typedef {(options: Readonly<{ hit: (x: number, y: number) => Ref | null, now: () => number }>) =>
 *   Readonly<{ decode: (chunk: string) => TerminalInput[] }>} InputSource
 */

/**
 * A decoder of one terminal's input. It keeps what a chunk leaves unfinished, so it belongs to one stream
 * @param {Readonly<{ hit: (x: number, y: number) => Ref | null, now: () => number }>} options - The renderer's hit
 *   test: the part, and the item it is drawn for, drawn at a cell (from 0); and the host's clock
 * @returns {Readonly<{ decode: (chunk: string) => TerminalInput[] }>} Decoding a chunk the terminal sent, as text
 */
function terminalInput(options) {
  let pending = ''
  /** @type {string | null} */
  let pasting = null

  /**
   * A pointer or wheel input at a cell
   * @param {number} x - The column, from 0
   * @param {number} y - The row, from 0
   * @returns {Readonly<{ part: string | null, item: ItemId | null }>} What is drawn there
   */
  const hitAt = (x, y) => {
    const ref = options.hit(x, y)
    return ref === null ? { item: null, part: null } : { item: ref.item, part: ref.part }
  }

  /**
   * An SGR mouse report
   * @param {string} body - Its parameters, after `<`
   * @param {boolean} release - Whether it ends in `m`
   * @returns {Decoded | null} The input, or `null` for a report that means nothing here
   */
  const mouse = (body, release) => {
    const [flags = 0, column = 1, row = 1] = body.split(';').map((field) => Math.trunc(Number(field)))
    const x = column - 1
    const y = row - 1
    const low = flags & 3
    // xterm's modifier bits: Shift 4, Meta 8 (the key most keyboards label Alt, as a leading ESC is for keys), Ctrl 16
    const held = { alt: (flags & 8) !== 0, ctrl: (flags & 16) !== 0, meta: false, shift: (flags & 4) !== 0 }
    if ((flags & 64) !== 0) {
      const dy = low === 0 ? -WHEEL_STEP : low === 1 ? WHEEL_STEP : 0
      const dx = low === 2 ? -WHEEL_STEP : low === 3 ? WHEEL_STEP : 0
      return { ...hitAt(x, y), ...held, dx, dy, type: 'wheel' }
    }
    /** @type {Omit<PointerInput, 'phase' | 'button' | 'now'>} */
    const pointer = { ...hitAt(x, y), ...held, kind: 'mouse', pointer: 1, type: 'pointer', x, y }
    if ((flags & 32) !== 0) {
      return { ...pointer, button: -1, phase: 'move' }
    }
    const button = (flags & 128) !== 0 ? low + 3 : low
    if (low === 3 && (flags & 128) === 0) {
      return null
    }
    return { ...pointer, button, phase: release ? 'up' : 'down' }
  }

  /**
   * A CSI sequence
   * @param {string} body - Its parameter and intermediate bytes
   * @param {string} final - Its final byte
   * @returns {Decoded | 'paste' | null} The input; `paste` for the start of a paste; `null` for one that means
   *   nothing here (focus reports, replies)
   */
  const csi = (body, final) => {
    if (body.startsWith('<') && (final === 'M' || final === 'm')) {
      return mouse(body.slice(1), final === 'm')
    }
    const [first = '', second = '', third = ''] = body.split(';').map((field) => field.split(':')[0] ?? '')
    if (final === '~') {
      if (first === '200') {
        return 'paste'
      }
      if (first === '27' && third !== '') {
        return plainKey(Number(third), modifiersOf(Number(second)))
      }
      const key = BY_NUMBER[first]
      return key === undefined ? null : named(key, modifiersOf(Number(second)))
    }
    if (final === 'u') {
      const held = modifiersOf(Number(second))
      const typed = plainKey(Number(first), held)
      return typed === null ? null : { ...typed, shift: held.shift }
    }
    if (final === 'Z') {
      return named('Tab', { ...NONE, shift: true })
    }
    const key = BY_FINAL[final]
    return key === undefined ? null : named(key, modifiersOf(Number(second || '1')))
  }

  /**
   * One sequence that starts with ESC
   * @param {string} text - The text
   * @param {number} from - Where the ESC is
   * @returns {Readonly<{ input: Decoded | 'paste' | null, end: number }> | null} What it means and where it
   *   ends, or `null` if the text ends before the sequence does
   */
  const escape = (text, from) => {
    const next = text[from + 1]
    if (next === undefined) {
      return { end: from + 1, input: named('Escape', NONE) }
    }
    if (next === '[') {
      const final = finalOf(text, from + 2)
      if (final === -1) {
        return null
      }
      return { end: final + 1, input: csi(text.slice(from + 2, final), text[final] ?? '') }
    }
    if (next === 'O') {
      const final = text[from + 2]
      if (final === undefined) {
        return null
      }
      const key = BY_FINAL[final]
      return { end: from + 3, input: key === undefined ? null : named(key, NONE) }
    }
    if (next === ESC) {
      const inner = escape(text, from + 1)
      if (inner === null) {
        return null
      }
      const { input } = inner
      return {
        end: inner.end,
        input: input !== null && input !== 'paste' && input.type === 'keyDown' ? { ...input, alt: true } : input,
      }
    }
    const code = text.codePointAt(from + 1) ?? 0
    return { end: from + 1 + String.fromCodePoint(code).length, input: plainKey(code, { ...NONE, alt: true }) }
  }

  return {
    decode(chunk) {
      const now = options.now()
      const text = pending + chunk
      pending = ''
      /** @type {TerminalInput[]} */
      const inputs = []
      let at = 0
      while (at < text.length) {
        if (pasting !== null) {
          const end = text.indexOf(PASTE_END, at)
          if (end === -1) {
            let kept = PASTE_END.length - 1
            while (kept > 0 && !text.endsWith(PASTE_END.slice(0, kept))) {
              kept -= 1
            }
            pasting += text.slice(at, text.length - kept)
            pending = text.slice(text.length - kept)
            break
          }
          const pasted = (pasting + text.slice(at, end)).replaceAll(/\r\n?/gu, '\n')
          if (pasted !== '') {
            inputs.push({ now, text: pasted, type: 'text' })
          }
          pasting = null
          at = end + PASTE_END.length
          continue
        }
        if (text[at] === ESC) {
          const sequence = escape(text, at)
          if (sequence === null) {
            pending = text.slice(at)
            break
          }
          if (sequence.input === 'paste') {
            pasting = ''
          } else if (sequence.input !== null) {
            inputs.push({ ...sequence.input, now })
          }
          at = sequence.end
          continue
        }
        const code = text.codePointAt(at) ?? 0
        const key = plainKey(code, NONE)
        if (key !== null) {
          inputs.push({ ...key, now })
        }
        at += String.fromCodePoint(code).length
      }
      return inputs
    },
  }
}

export { reportingOff, reportingOn, terminalInput }
