/**
 * C0's listbox on each target C1 runs it on here: behavior's host alone (normalized input handed straight to the
 * runner), the DOM renderer (events dispatched on the elements it draws, in light DOM or a shadow root), and the
 * terminal renderer (a raw-mode byte stream through its input source). Each runs the same widget with the same
 * bindings through `runWithBindings`, and takes the same script steps, each made as that platform makes it.
 *
 * The wiring between a renderer and the runner is here, where both may be imported: a renderer imports no widget and a
 * widget no renderer (C3).
 */

import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'
import { render } from '@pterror/interact-dom/render'
import { terminalInput } from '@pterror/interact-terminal/input'
import { terminalRenderer } from '@pterror/interact-terminal/renderer'

import { fullListboxBindings, fullListboxSyntax } from '../src/full-listbox-bindings.js'
import { fullListboxMessages } from '../src/full-listbox-messages.js'
import { runWithBindings } from '../src/run-with-bindings.js'
import { ITEMS, fakeApp, fakeClock, fakeSource, lateListbox, paramsFor } from './test-listbox.js'

/** @import { ItemId, View } from '@pterror/interact-behavior/view' */
/** @import { RendererInput, Runner, Table } from '../src/run-with-bindings.js' */
/** @import { FullListboxCommand, FullListboxInput } from '../src/full-listbox.js' */

/**
 * A key as a script presses it
 * @typedef {Readonly<{ key: string, code: string, alt: boolean, ctrl: boolean, shift: boolean }>} Key
 */

/**
 * The modifiers a script holds with a key or a press
 * @typedef {Partial<Readonly<{ alt: boolean, ctrl: boolean, shift: boolean }>>} Held
 */

/**
 * A target the script runs on
 * @typedef {Readonly<{
 *   name: string,
 *   focus: () => void,
 *   key: (key: Key) => void,
 *   press: (item: ItemId, held?: Held) => void,
 *   drag: (item: ItemId, before: ItemId) => void,
 *   scroll: (rows: number) => void,
 *   deliver: (kind: string | null) => void,
 *   settle: () => void,
 *   advance: (by: number) => void,
 *   rebind: (tables: readonly Table<FullListboxCommand>[]) => void,
 *   view: () => View,
 *   made: readonly unknown[],
 *   asked: readonly string[],
 *   drawn: () => unknown,
 *   stop: () => void,
 * }>} Target
 */

/**
 * What a platform does with the runner's output: draws each view, and carries out each effect for the renderer
 * @typedef {Readonly<{ draw: (view: View) => void, effect: (effect: unknown) => void }>} Platform
 */

/**
 * @param {unknown} effect - An effect
 * @returns {boolean} Whether it is for the app or the person: a change or an announcement
 */
function isMade(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    (effect.type === 'change' || effect.type === 'announce')
  )
}

/**
 * The listbox run with its bindings, a late source, the app and a clock
 * @template {Platform} P
 * @param {number} height - A row's height on the platform
 * @param {number} width - The listbox's width on the platform
 * @param {(now: () => number) => P} platform - The platform, made once the runner is, given the clock
 * @returns {Readonly<{
 *   platform: P,
 *   runner: Runner<FullListboxInput<readonly ItemId[]>, FullListboxCommand>,
 *   views: readonly View[],
 *   made: readonly unknown[],
 *   asked: readonly string[],
 *   deliver: (kind: string | null) => void,
 *   settle: () => void,
 *   advance: (by: number) => void,
 *   now: () => number,
 * }>} The run
 */
function session(height, width, platform) {
  const clock = fakeClock()
  const app = fakeApp()
  const source = fakeSource(app.order)
  /** @type {View[]} */
  const views = []
  /** @type {unknown[]} */
  const made = []
  /** @type {P | null} */
  let on = null
  const [bound] = bindings.init({
    ...defaultTiming,
    syntax: { ...fullListboxSyntax, mac: false },
    tables: [fullListboxBindings],
  })
  const runner = runWithBindings({
    bindings,
    bound,
    effect: (effect) => {
      if (isMade(effect)) {
        made.push(effect)
      }
      app.take(effect)
      on?.effect(effect)
    },
    implementations: source.implementations,
    now: clock.now,
    params: paramsFor(height, width),
    schedule: clock.schedule,
    view: (view) => {
      views.push(view)
      on?.draw(view)
    },
    widget: lateListbox,
  })
  const built = platform(clock.now)
  on = built
  const first = views.at(-1)
  if (first !== undefined) {
    built.draw(first)
  }
  return {
    platform: built,
    advance: clock.advance,
    asked: source.asked,
    deliver: source.deliver,
    made,
    now: clock.now,
    runner,
    settle: () => {
      app.settle(runner.send)
    },
    views,
  }
}

/**
 * @param {View} view - A view
 * @param {ItemId} item - An option
 * @returns {number} Its rank, from its `aria-posinset`
 * @throws {Error} If it isn't drawn
 */
function rankIn(view, item) {
  for (const content of view.root.content) {
    if ('part' in content && content.part.item === item) {
      return Number(content.part.aria['posinset']) - 1
    }
  }
  throw new Error(`${String(item)} isn't drawn`)
}

/**
 * @param {ReturnType<typeof session>} run - A run
 * @returns {View} Its latest view
 * @throws {Error} If there is none
 */
function latest(run) {
  const view = run.views.at(-1)
  if (view === undefined) {
    throw new Error('no view yet')
  }
  return view
}

/** No modifier held */
const NONE = { alt: false, ctrl: false, meta: false, shift: false }

/** A row's height and the listbox's width in CSS pixels, for the host alone and the DOM */
const PX = { height: 24, width: 200 }

/**
 * The host alone: normalized input handed straight to the runner
 * @returns {Target} The target
 */
function hostTarget() {
  const run = session(PX.height, PX.width, () => ({ draw: () => {}, effect: () => {} }))
  /** @param {RendererInput} normalized - Normalized input */
  const input = (normalized) => {
    run.runner.input(normalized)
  }
  /**
   * @param {'down' | 'move' | 'up'} phase - What happens
   * @param {ItemId} item - The option under the pointer
   * @param {number} y - Where, from the listbox's top
   * @param {Held} [held] - The modifiers held
   */
  const pointer = (phase, item, y, held = {}) => {
    input({
      ...NONE,
      ...held,
      button: phase === 'move' ? -1 : 0,
      item,
      kind: 'mouse',
      now: run.now(),
      part: 'option',
      phase,
      pointer: 1,
      type: 'pointer',
      x: 10,
      y,
    })
  }
  return {
    advance: run.advance,
    asked: run.asked,
    deliver: run.deliver,
    drag(item, before) {
      const from = rankIn(latest(run), item) * PX.height
      const to = rankIn(latest(run), before) * PX.height
      pointer('down', item, from + PX.height / 2)
      pointer('move', before, to + PX.height / 4)
      pointer('up', before, to + PX.height / 4)
    },
    drawn: () => null,
    focus() {
      input({ part: { item: null, part: 'listbox' }, type: 'focused' })
    },
    key(key) {
      input({ ...key, meta: false, now: run.now(), repeat: false, type: 'keyDown' })
      input({ ...key, meta: false, now: run.now(), repeat: false, type: 'keyUp' })
    },
    made: run.made,
    name: 'host',
    press(item, held) {
      const y = rankIn(latest(run), item) * PX.height + PX.height / 2
      pointer('down', item, y, held)
      pointer('up', item, y, held)
    },
    rebind: run.runner.tables,
    scroll(rows) {
      input({ byPerson: true, item: null, part: 'listbox', type: 'scrolled', x: 0, y: rows * PX.height })
    },
    settle: run.settle,
    stop: run.runner.stop,
    view: () => latest(run),
  }
}

/**
 * A part's place from its inline style, as the DOM renderer writes the layout's rect
 * @param {Element} element - The element
 * @returns {Readonly<{ top: number, height: number }> | null} Its top and height, if it is placed
 */
function placeOf(element) {
  const style = element.getAttribute('style') ?? ''
  const top = /inset-block-start: (?<top>[\d.]+)px/u.exec(style)?.groups?.['top']
  const height = /block-size: (?<height>[\d.]+)px/u.exec(style.replace(/inset-block-start[^;]*/u, ''))?.groups?.[
    'height'
  ]
  return top === undefined || height === undefined ? null : { height: Number(height), top: Number(top) }
}

/**
 * Drives the listbox drawn in the DOM with the DOM's own events: keys at the element with focus, the pointer at the
 * options, scrolling the listbox. happy-dom does no layout, so where there is none, hit-testing a point finds the
 * option placed there, by its inline style
 * @param {Readonly<{
 *   target: Element | ShadowRoot,
 *   elementOf: (ref: Readonly<{ part: string, item: ItemId | null }>) => Element | null,
 *   view: () => View,
 *   layout: boolean,
 * }>} drawn - Where the listbox is drawn, each part's element, the view drawn last, and whether the platform lays out
 * @returns {Readonly<{
 *   focus: () => void,
 *   key: (key: Key) => void,
 *   press: (item: ItemId, held?: Held) => void,
 *   drag: (item: ItemId, before: ItemId) => void,
 *   scroll: (rows: number) => void,
 *   stop: () => void,
 * }>} The steps that are input from a device, and letting go of the hit-testing
 */
function domDriver(drawn) {
  const { target } = drawn
  const root = () => drawn.elementOf({ item: null, part: 'listbox' })
  const hitTester = target instanceof ShadowRoot ? target : document
  if (!drawn.layout) {
    /**
     * @param {number} _x - A point
     * @param {number} y - The point
     * @returns {Element | null} The option placed there, or the listbox
     */
    hitTester.elementFromPoint = (_x, y) => {
      const list = root()
      const scrolled = y + (list?.scrollTop ?? 0)
      const under = [...(list?.children ?? [])].find((child) => {
        const place = child.getAttribute('role') === 'option' ? placeOf(child) : null
        return place !== null && scrolled >= place.top && scrolled < place.top + place.height
      })
      return under ?? list ?? null
    }
  }
  /**
   * @param {ItemId} item - An option
   * @returns {Element} Its element
   * @throws {Error} If it isn't drawn
   */
  const optionElement = (item) => {
    const element = drawn.elementOf({ item, part: 'option' })
    if (element === null) {
      throw new Error(`${String(item)} isn't drawn`)
    }
    return element
  }
  /**
   * @param {string} type - The event
   * @param {Element} on - Where it is dispatched
   * @param {number} y - Where the pointer is, from the listbox's top
   * @param {Held} [held] - The modifiers held
   */
  const pointer = (type, on, y, held = {}) => {
    const box = root()?.getBoundingClientRect() ?? { left: 0, top: 0 }
    on.dispatchEvent(
      new PointerEvent(type, {
        bubbles: true,
        button: type === 'pointermove' ? -1 : 0,
        clientX: box.left + 10,
        clientY: box.top + y,
        composed: true,
        pointerId: 1,
        pointerType: 'mouse',
        altKey: held.alt ?? false,
        ctrlKey: held.ctrl ?? false,
        shiftKey: held.shift ?? false,
      }),
    )
  }
  return {
    drag(item, before) {
      const from = rankIn(drawn.view(), item) * PX.height
      const to = rankIn(drawn.view(), before) * PX.height
      const element = optionElement(item)
      pointer('pointerdown', element, from + PX.height / 2)
      pointer('pointermove', element, to + PX.height / 4)
      pointer('pointerup', element, to + PX.height / 4)
    },
    focus() {
      const list = root()
      if (list instanceof HTMLElement) {
        list.focus()
      }
    },
    key(key) {
      const focused = (target instanceof ShadowRoot ? target.activeElement : document.activeElement) ?? root()
      const init = { altKey: key.alt, bubbles: true, code: key.code, composed: true, ctrlKey: key.ctrl, key: key.key }
      focused?.dispatchEvent(new KeyboardEvent('keydown', { ...init, shiftKey: key.shift }))
      focused?.dispatchEvent(new KeyboardEvent('keyup', { ...init, shiftKey: key.shift }))
    },
    press(item, held) {
      const y = rankIn(drawn.view(), item) * PX.height + PX.height / 2
      const element = optionElement(item)
      pointer('pointerdown', element, y, held)
      pointer('pointerup', element, y, held)
    },
    scroll(rows) {
      const list = root()
      if (list !== null) {
        list.scrollTop = rows * PX.height
        list.dispatchEvent(new Event('scroll'))
      }
    },
    stop() {
      Reflect.deleteProperty(hitTester, 'elementFromPoint')
    },
  }
}

/**
 * The DOM renderer, in light DOM or a shadow root, in happy-dom or a browser
 * @param {Readonly<{ shadow: boolean, layout: boolean }>} how - Whether in a shadow root, and whether the platform lays
 *   out (a browser)
 * @returns {Target} The target
 */
function domTarget(how) {
  const host = document.createElement('div')
  // The options are placed against the host, in light DOM and in a shadow root alike.
  host.style.position = 'relative'
  document.body.append(host)
  const target = how.shadow ? host.attachShadow({ mode: 'open' }) : host
  /** @type {Runner<FullListboxInput<readonly ItemId[]>, FullListboxCommand> | null} */
  let runner = null
  const run = session(PX.height, PX.width, (now) => {
    const made = render({
      now,
      input: (input) => {
        if (runner?.input(input) === true) {
          made.effect({ type: 'preventDefault' })
        }
      },
      item: (item, _collection, holder, hydrated) => {
        if (!hydrated) {
          holder.textContent = String(item)
        }
      },
      messages: fullListboxMessages,
      naming: { outside: {}, prefix: 'fruit' },
      target,
    })
    return {
      draw: made.draw,
      effect: made.effect,
      renderer: made,
    }
  })
  ;({ runner } = run)
  const draws = run.platform.renderer
  const driver = domDriver({
    elementOf: draws.elementOf,
    layout: how.layout,
    target,
    view: () => latest(run),
  })
  return {
    ...driver,
    advance: run.advance,
    asked: run.asked,
    deliver: run.deliver,
    drawn: () => target,
    made: run.made,
    name: how.shadow ? 'dom-shadow' : 'dom',
    rebind: run.runner.tables,
    settle: run.settle,
    stop() {
      run.runner.stop()
      draws.stop()
      driver.stop()
      host.remove()
    },
    view: () => latest(run),
  }
}

const ESC = '\u001B'

/** The final bytes of the CSI sequences for the keys the script presses */
const CSI = /** @type {Readonly<Record<string, string>>} */ ({
  ArrowDown: 'B',
  ArrowUp: 'A',
  End: 'F',
  Home: 'H',
})

/** The `CSI <n> ~` numbers of the keys the script presses */
const TILDE = /** @type {Readonly<Record<string, string>>} */ ({ PageDown: '6', PageUp: '5' })

/**
 * What a terminal sends for a key
 * @param {Key} key - The key
 * @returns {string} The bytes, as text
 * @throws {Error} For a key the script doesn't press
 */
function bytesOf(key) {
  const modifiers = 1 + (key.shift ? 1 : 0) + (key.alt ? 2 : 0) + (key.ctrl ? 4 : 0)
  const final = CSI[key.key]
  if (final !== undefined) {
    return modifiers === 1 ? `${ESC}[${final}` : `${ESC}[1;${String(modifiers)}${final}`
  }
  const number = TILDE[key.key]
  if (number !== undefined) {
    return modifiers === 1 ? `${ESC}[${number}~` : `${ESC}[${number};${String(modifiers)}~`
  }
  if (key.key === 'Escape') {
    return ESC
  }
  if (/^.$/u.test(key.key)) {
    const text = key.ctrl ? String.fromCodePoint((key.key.codePointAt(0) ?? 0) & 31) : key.key
    return key.alt ? `${ESC}${text}` : text
  }
  throw new Error(`the terminal script can't press ${key.key}`)
}

/**
 * An SGR mouse report at the third column
 * @param {number} button - The SGR button code
 * @param {number} row - The row, from 0
 * @param {boolean} release - Whether it is a release
 * @returns {string} The report
 */
function mouse(button, row, release) {
  return `${ESC}[<${String(button)};3;${String(row + 1)}${release ? 'm' : 'M'}`
}

/** The rows one notch of a terminal's wheel scrolls */
const WHEEL_STEP = 3

/** A row's height and the listbox's width in cells */
const CELLS = { height: 1, width: 20 }

/**
 * The terminal renderer, 20 columns wide, driven by a raw-mode byte stream; what no binding takes gets the terminal's
 * default action. By default it has a row for every option and one for announcements, so, as the DOM targets' listbox
 * does, it shows the whole list and never scrolls by itself
 * @param {number} [rows] - How many rows it has, the last for announcements
 * @returns {Target} The target
 */
function terminalTarget(rows = ITEMS.length + 1) {
  /** @type {Runner<FullListboxInput<readonly ItemId[]>, FullListboxCommand> | null} */
  let runner = null
  const run = session(CELLS.height, CELLS.width, () => {
    const made = terminalRenderer({
      columns: CELLS.width,
      item: String,
      messages: fullListboxMessages,
      report: (input) => {
        runner?.input(input)
      },
      rows,
      write: () => {},
    })
    return {
      draw: made.draw,
      effect: (effect) => {
        if (
          typeof effect === 'object' &&
          effect !== null &&
          'type' in effect &&
          effect.type === 'announce' &&
          'message' in effect &&
          typeof effect.message === 'string' &&
          'values' in effect &&
          typeof effect.values === 'object' &&
          effect.values !== null
        ) {
          made.announce({ message: effect.message, values: Object.fromEntries(Object.entries(effect.values)) })
        }
      },
      screen: made,
    }
  })
  ;({ runner } = run)
  const terminal = run.platform.screen
  const source = terminalInput({ hit: terminal.hit, now: run.now })
  /** @param {string} chunk - What the terminal sends */
  const feed = (chunk) => {
    for (const input of source.decode(chunk)) {
      if (!run.runner.input(input)) {
        terminal.defaultAction(input)
      }
    }
  }
  return {
    advance: run.advance,
    asked: run.asked,
    deliver: run.deliver,
    drag(item, before) {
      const from = rankIn(latest(run), item)
      const to = rankIn(latest(run), before)
      feed(mouse(0, from, false))
      feed(mouse(32, to, false))
      feed(mouse(0, to, true))
    },
    drawn: () => terminal.screen(),
    focus() {
      feed('\t')
    },
    key(key) {
      feed(bytesOf(key))
    },
    made: run.made,
    name: 'terminal',
    press(item, held = {}) {
      const row = rankIn(latest(run), item)
      const flags = (held.shift === true ? 4 : 0) + (held.alt === true ? 8 : 0) + (held.ctrl === true ? 16 : 0)
      feed(mouse(flags, row, false))
      feed(mouse(flags, row, true))
    },
    rebind: run.runner.tables,
    scroll(by) {
      for (let turned = 0; turned < by; turned += WHEEL_STEP) {
        feed(mouse(65, 0, false))
      }
    },
    settle: run.settle,
    stop: run.runner.stop,
    view: () => latest(run),
  }
}

/**
 * @param {string} key - A key, as UI Events' `key` names it
 * @param {Partial<Readonly<{ alt: boolean, ctrl: boolean, shift: boolean }>>} [held] - The modifiers held
 * @returns {Key} The key, with its code on a US keyboard
 */
function keyOf(key, held = {}) {
  const code = /^[a-z]$/iu.test(key) ? `Key${key.toUpperCase()}` : key === ' ' ? 'Space' : key
  return { alt: held.alt ?? false, code, ctrl: held.ctrl ?? false, key, shift: held.shift ?? false }
}

export { PX, domDriver, domTarget, hostTarget, keyOf, terminalTarget }
