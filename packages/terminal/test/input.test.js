import { describe, expect, test } from 'bun:test'

import { terminalInput } from '../src/input.js'

/** @import { KeyDown } from '../src/input.js' */

const ESC = '\u001B'

/**
 * @param {string} value - A key value
 * @param {string} code - Its code
 * @param {Readonly<{ alt?: boolean, ctrl?: boolean, meta?: boolean, shift?: boolean }>} held - Modifiers held
 * @returns {KeyDown} The key press
 */
function key(value, code, held = {}) {
  return {
    alt: held.alt ?? false,
    code,
    ctrl: held.ctrl ?? false,
    key: value,
    meta: held.meta ?? false,
    repeat: false,
    shift: held.shift ?? false,
    type: 'keyDown',
  }
}

/**
 * An SGR mouse report
 * @param {number} flags - The button and modifier flags
 * @param {number} column - The column, from 1
 * @param {number} row - The row, from 1
 * @param {boolean} release - Whether it is a release
 * @returns {string} The report
 */
function report(flags, column, row, release = false) {
  return `${ESC}[<${String(flags)};${String(column)};${String(row)}${release ? 'm' : 'M'}`
}

/**
 * A decoder whose renderer draws an option for an item on row 2 only
 * @returns {ReturnType<typeof terminalInput>} The decoder
 */
function decoder() {
  return terminalInput({ hit: (x, y) => (y === 2 ? { item: `row ${String(x)}`, part: 'option' } : null) })
}

describe('terminalInput', () => {
  test('decodes characters, control codes and named keys', () => {
    const { decode } = decoder()
    expect(decode(`a A\r\t\u007F\u0003\u0000\u001C${ESC}`)).toEqual([
      key('a', 'Unidentified'),
      key(' ', 'Space'),
      key('A', 'Unidentified', { shift: true }),
      key('Enter', 'Enter'),
      key('Tab', 'Tab'),
      key('Backspace', 'Backspace'),
      key('c', 'Unidentified', { ctrl: true }),
      key(' ', 'Space', { ctrl: true }),
      key('\\', 'Unidentified', { ctrl: true }),
      key('Escape', 'Escape'),
    ])
  })

  test('decodes CSI and SS3 keys with their modifiers', () => {
    const { decode } = decoder()
    expect(
      decode(`${ESC}[A${ESC}[1;5B${ESC}[1;2C${ESC}OD${ESC}[3~${ESC}[5;3~${ESC}[15~${ESC}OP${ESC}[Z${ESC}[1;9H`),
    ).toEqual([
      key('ArrowUp', 'ArrowUp'),
      key('ArrowDown', 'ArrowDown', { ctrl: true }),
      key('ArrowRight', 'ArrowRight', { shift: true }),
      key('ArrowLeft', 'ArrowLeft'),
      key('Delete', 'Delete'),
      key('PageUp', 'PageUp', { alt: true }),
      key('F5', 'F5'),
      key('F1', 'F1'),
      key('Tab', 'Tab', { shift: true }),
      key('Home', 'Home', { meta: true }),
    ])
  })

  test('takes ESC before a key as Alt', () => {
    const { decode } = decoder()
    expect(decode(`${ESC}b${ESC}\r${ESC}${ESC}[A`)).toEqual([
      key('b', 'Unidentified', { alt: true }),
      key('Enter', 'Enter', { alt: true }),
      key('ArrowUp', 'ArrowUp', { alt: true }),
    ])
  })

  test('decodes keys reported with their modifiers in full (CSI u, modifyOtherKeys)', () => {
    const { decode } = decoder()
    expect(decode(`${ESC}[97;5u${ESC}[13;2u${ESC}[27;6;65~`)).toEqual([
      key('a', 'Unidentified', { ctrl: true }),
      key('Enter', 'Enter', { shift: true }),
      key('A', 'Unidentified', { ctrl: true, shift: true }),
    ])
  })

  test('keeps a sequence split across chunks until it ends', () => {
    const { decode } = decoder()
    expect(decode(`x${ESC}[1;`)).toEqual([key('x', 'Unidentified')])
    expect(decode('5A')).toEqual([key('ArrowUp', 'ArrowUp', { ctrl: true })])
    expect(decode(`${ESC}[<0;3`)).toEqual([])
    expect(decode(';3M')).toEqual([
      {
        button: 0,
        item: 'row 2',
        kind: 'mouse',
        part: 'option',
        phase: 'down',
        pointer: 1,
        type: 'pointer',
        x: 2,
        y: 2,
      },
    ])
  })

  test('decodes mouse reports as pointer input at the cell, with what is drawn there', () => {
    const { decode } = decoder()
    const pointer = /** @type {const} */ ({ kind: 'mouse', pointer: 1, type: 'pointer' })
    expect(
      decode(`${report(0, 5, 3)}${report(32, 6, 3)}${report(35, 7, 1)}${report(0, 6, 3, true)}${report(2, 1, 1)}`),
    ).toEqual([
      { ...pointer, button: 0, item: 'row 4', part: 'option', phase: 'down', x: 4, y: 2 },
      { ...pointer, button: -1, item: 'row 5', part: 'option', phase: 'move', x: 5, y: 2 },
      { ...pointer, button: -1, item: null, part: null, phase: 'move', x: 6, y: 0 },
      { ...pointer, button: 0, item: 'row 5', part: 'option', phase: 'up', x: 5, y: 2 },
      { ...pointer, button: 2, item: null, part: null, phase: 'down', x: 0, y: 0 },
    ])
  })

  test('decodes the wheel as cells to scroll', () => {
    const { decode } = decoder()
    expect(decode(`${report(64, 1, 3)}${report(65, 1, 1)}${report(66, 1, 1)}`)).toEqual([
      { dx: 0, dy: -3, item: 'row 0', part: 'option', type: 'wheel' },
      { dx: 0, dy: 3, item: null, part: null, type: 'wheel' },
      { dx: -3, dy: 0, item: null, part: null, type: 'wheel' },
    ])
  })

  test('decodes a bracketed paste as text, across chunks, with its line breaks as newlines', () => {
    const { decode } = decoder()
    expect(decode(`a${ESC}[200~one\r\ntwo${ESC}[20`)).toEqual([key('a', 'Unidentified')])
    expect(decode(`1~b`)).toEqual([{ text: 'one\ntwo', type: 'text' }, key('b', 'Unidentified')])
    expect(decode(`${ESC}[200~${ESC}[A${ESC}[201~`)).toEqual([{ text: `${ESC}[A`, type: 'text' }])
  })

  test('drops what no key sends and replies it does not ask for', () => {
    const { decode } = decoder()
    expect(decode(`${ESC}[I${ESC}[O\u0085${ESC}[99~${ESC}[<3;1;1M`)).toEqual([])
  })
})
