/**
 * The terminal end to end (architecture check C1, item 5): a widget run by behavior's host, drawn by the renderer,
 * driven by a scripted raw-mode stream through the input source. The bindings here are written by hand, as an app
 * without the bindings engine would: they turn normalized input into the widget's moves, and what they don't take
 * goes to the terminal's default action.
 */

import { describe, expect, test } from 'bun:test'

import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { host } from '@pterror/interact-behavior/host'

import { terminalInput } from '../src/input.js'
import { terminalRenderer } from '../src/renderer.js'
import { picker } from './test-picker.js'

/** @import { View } from '@pterror/interact-behavior/view' */
/** @import { TerminalInput } from '../src/input.js' */
/** @import { Announcement } from '../src/renderer.js' */
/** @import { PickerInput } from './test-picker.js' */

const ESC = '\u001B'
const ITEMS = ['Apple', 'Banana', 'Cherry', 'Date']

/**
 * An SGR mouse report of the primary button
 * @param {number} x - The column, from 0
 * @param {number} y - The row, from 0
 * @param {boolean} release - Whether it is the release
 * @returns {string} What the terminal sends
 */
function click(x, y, release = false) {
  return `${ESC}[<0;${String(x + 1)};${String(y + 1)}${release ? 'm' : 'M'}`
}

/**
 * The picker's bindings: keys on the trigger open it, keys on the listbox move and choose, a press on the trigger
 * opens and a press on an option chooses it
 * @param {TerminalInput} input - Normalized input
 * @param {View | undefined} view - The view it acts on
 * @returns {PickerInput[]} The moves it makes; none when it isn't bound
 */
function bind(input, view) {
  const focused = view?.focus?.part ?? null
  if (input.type === 'keyDown' && !input.alt && !input.ctrl && !input.meta) {
    if (focused === 'trigger' && (input.key === 'Enter' || input.key === ' ' || input.key === 'ArrowDown')) {
      return [{ type: 'open' }]
    }
    if (focused === 'list') {
      switch (input.key) {
        case 'ArrowDown': {
          return [{ by: 1, type: 'by' }]
        }
        case 'ArrowUp': {
          return [{ by: -1, type: 'by' }]
        }
        case 'End': {
          return [{ edge: -1, type: 'edge' }]
        }
        case 'Enter': {
          return [{ type: 'choose' }]
        }
        case 'Escape': {
          return [{ type: 'close' }]
        }
        default: {
          return []
        }
      }
    }
  }
  if (input.type === 'pointer' && input.phase === 'down' && input.button === 0) {
    if (input.part === 'trigger') {
      return [{ type: 'open' }]
    }
    if (input.part === 'option') {
      return [{ item: input.item, type: 'toItem' }, { type: 'choose' }]
    }
  }
  return []
}

/** @type {(now: number) => PickerInput} */
const time = () => ({ type: 'stop' })

/**
 * @param {unknown} effect - An effect the widget made
 * @returns {effect is Announcement} Whether it is an announcement
 */
function isAnnouncement(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'message' in effect &&
    typeof effect.message === 'string' &&
    'values' in effect &&
    typeof effect.values === 'object' &&
    effect.values !== null
  )
}

/**
 * The picker in a terminal 24 columns by 8 rows, its last row for announcements
 * @returns {Readonly<{
 *   feed: (chunk: string) => void,
 *   screen: () => readonly string[],
 *   sgrAt: (x: number, y: number) => string | undefined,
 *   view: () => View | undefined,
 * }>} Feeding what the terminal sends, the screen, a cell's style, and the widget's latest view
 */
function session() {
  /** @type {View[]} */
  const views = []
  /** @type {Readonly<{ send: (input: PickerInput) => void }> | null} */
  let run = null
  const screen = terminalRenderer({
    columns: 24,
    messages: { chosen: (values) => `Chose ${String(values['item'])}` },
    report: (input) => {
      if (input.type === 'focused') {
        run?.send(input)
      }
    },
    rows: 8,
    styles: { 'option.active': { underline: true }, 'option.selected': { bold: true } },
    write: () => {},
  })
  run = host(
    picker,
    { items: ITEMS },
    {
      effect: (effect) => {
        if (isAnnouncement(effect)) {
          screen.announce(effect)
        }
      },
      implementations: {
        neighbor: (question, reply) => {
          const from = question['from']
          const by = question['by']
          reply({
            answer: question.id,
            more: false,
            value: arrayNeighbor(ITEMS, typeof from === 'string' ? from : null, typeof by === 'number' ? by : 0),
          })
        },
      },
      now: () => 0,
      schedule: () => () => {},
      time,
      view: (next) => {
        views.push(next)
        screen.draw(next)
      },
    },
  )
  const source = terminalInput({ hit: screen.hit, now: () => 0 })
  return {
    feed(chunk) {
      for (const input of source.decode(chunk)) {
        const moves = bind(input, views.at(-1))
        if (moves.length === 0) {
          screen.defaultAction(input)
        }
        for (const move of moves) {
          run.send(move)
        }
      }
    },
    screen: screen.screen,
    sgrAt: (x, y) => screen.cellAt(x, y)?.sgr,
    view: () => views.at(-1),
  }
}

describe('the terminal, driven by a raw-mode stream', () => {
  test('keys: Tab focuses, Enter opens the popup, arrows move, Enter chooses and focus goes back', () => {
    const it = session()
    expect(it.screen()).toEqual(['Pick a fruit', '[ Choose… ▾ ]', '[ Done ]', '', '', '', '', ''])
    expect(it.view()?.focus).toBeNull()

    it.feed('\t')
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })
    expect(it.sgrAt(0, 1)).toBe('7')

    it.feed('\r')
    expect(it.view()?.focus).toEqual({ item: null, part: 'list' })
    expect(it.screen()).toEqual(['Pick a fruit', '[ Choose… ▾ ]', '  Apple', '  Banana', '  Cherry', '  Date', '', ''])
    expect(it.sgrAt(2, 2)).toBe('4;7')

    it.feed(`${ESC}[B${ESC}[B`)
    expect(it.sgrAt(2, 2)).toBe('')
    expect(it.sgrAt(2, 4)).toBe('4;7')

    it.feed('\r')
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })
    expect(it.screen()).toEqual(['Pick a fruit', '[ Cherry ▾ ]', '[ Done ]', '', '', '', '', 'Chose Cherry'])

    it.feed('\t')
    expect(it.view()?.focus).toEqual({ item: null, part: 'done' })
    it.feed('\t')
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })
    it.feed(`${ESC}[Z`)
    expect(it.view()?.focus).toEqual({ item: null, part: 'done' })
  })

  test('Escape closes the popup and gives focus back; Tab reaches the open listbox', () => {
    const it = session()
    it.feed(`\t${ESC}[B`)
    expect(it.view()?.focus).toEqual({ item: null, part: 'list' })
    it.feed(`${ESC}[F\t`)
    expect(it.sgrAt(2, 5)).toBe('4')
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })
    it.feed('\t\t')
    expect(it.view()?.focus).toEqual({ item: null, part: 'list' })
    expect(it.sgrAt(2, 5)).toBe('4;7')
    it.feed(ESC)
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })
    expect(it.screen()[2]).toBe('[ Done ]')
  })

  test('the mouse: a press opens the popup, a press on an option chooses it, a press elsewhere focuses', () => {
    const it = session()
    it.feed(`${click(3, 1)}${click(3, 1, true)}`)
    expect(it.view()?.focus).toEqual({ item: null, part: 'list' })
    expect(it.screen()[3]).toBe('  Banana')

    it.feed(`${click(4, 3)}${click(4, 3, true)}`)
    expect(it.screen()).toEqual(['Pick a fruit', '[ Banana ▾ ]', '[ Done ]', '', '', '', '', 'Chose Banana'])
    expect(it.view()?.focus).toEqual({ item: null, part: 'trigger' })

    it.feed(click(1, 2))
    expect(it.view()?.focus).toEqual({ item: null, part: 'done' })

    it.feed(click(0, 1))
    expect(it.screen()[3]).toBe('✓ Banana')
    expect(it.sgrAt(2, 3)).toBe('1;4;7')
  })
})
