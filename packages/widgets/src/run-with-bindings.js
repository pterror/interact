/**
 * Runs a ready widget with bindings on any renderer: behavior's host runs the widget, the renderer's normalized input
 * goes through the bindings, and each command a binding gives reaches the widget as a `command` input. Pointer input
 * also goes to the widget as it is, for its gestures, before the bindings see it, and the renderer's facts (focus
 * moved, a part scrolled or measured) go to the widget alone. Where an input happened is read from the view: the parts
 * from the one that has focus (keys, pads) or was hit (the pointer, the wheel) outward, each a scope named by the
 * part's name, with the states that hold on it as its conditions, and whether it is a shown modal popup. A popup is a
 * layer against its anchor wherever the view holds it: outward from a popup, its anchor and the parts between them
 * aren't scopes of input in it, so a press in a menu an actions cell holds isn't a press on the cell.
 *
 * Nothing here imports a renderer or the bindings: the app passes the bindings engine and its tables, hands this the
 * renderer's input, and carries out what comes back (views, and effects the widget makes for the renderer or the app).
 * A widget that asks its renderer to suppress the activation a pointer's release makes (`suppressActivation`) has the
 * commands that release gives dropped here, so the rule holds on every renderer. A widget that answers a command with
 * `keepDefault` gives the input that made it back to the platform, which does what it does with it too (a key a
 * combobox binds that also moves the caret).
 */

import { host, whenDue } from '@pterror/interact-behavior/host'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, Ref, StateValue, TextSelection, View } from '@pterror/interact-behavior/view' */

/**
 * Input from a device, as every input source makes it and the bindings take it: a key, the pointer and the wheel with
 * the modifiers held, a pad's button, the keyboard lost; each with when it happened, on the host's clock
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
 * }>
 *   | PointerInput
 *   | Readonly<{
 *     type: 'wheel',
 *     dx: number,
 *     dy: number,
 *     part: string | null,
 *     item: ItemId | null,
 *     alt: boolean,
 *     ctrl: boolean,
 *     meta: boolean,
 *     shift: boolean,
 *     now: number,
 *   }>
 *   | Readonly<{ type: 'padButton', pad: number, button: number, pressed: boolean, now: number }>
 *   | Readonly<{ type: 'keyboardLost', now: number }>} DeviceInput
 */

/**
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
 * Normalized input, as input sources make it: input from a device, text typed, and a renderer's facts
 * @typedef {DeviceInput
 *   | Readonly<{ type: 'text', text: string, now: number }>
 *   | Fact
 *   | Readonly<{ type: 'resized', width: number, height: number }>} RendererInput
 */

/**
 * A renderer's fact, which goes to the widget as it is
 * @typedef {Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'scrolled', part: string, item: ItemId | null, x: number, y: number, byPerson: boolean }>
 *   | Readonly<{ type: 'measured', part: string, item: ItemId | null, width: number, height: number }>
 *   | FieldFact} Fact
 */

/**
 * A field's facts (behavior's view.js, `Field`): its text edited, with the selection after it, the kind of edit (the
 * DOM's `inputType`, `insertText` where it has none) and whether it is part of a composition the IME hasn't ended;
 * a composition starting or ending; and its selection moved
 * @typedef {Readonly<{
 *   type: 'edited',
 *   part: Ref,
 *   value: string,
 *   selection: TextSelection,
 *   inputType: string,
 *   composing: boolean,
 * }>
 *   | Readonly<{ type: 'composing', part: Ref, composing: boolean }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>} FieldFact
 */

/**
 * What the runner gives a widget: a command, with the option the input hit, the text a key typed, and when; the time;
 * pointer input; the renderer's facts
 * @template C
 * @typedef {Readonly<{ type: 'command', command: C, item: ItemId | null, text: string, now: number }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | PointerInput
 *   | Fact} RunnerInput
 */

/**
 * One scope an input happened in, as the bindings take it
 * @typedef {Readonly<{ scope: string, modal: boolean, conditions: readonly string[] }>} Scope
 */

/**
 * Where an input happened, as the bindings take it
 * @typedef {Readonly<{ path: readonly Scope[], text: boolean }>} Where
 */

/**
 * A table of bindings, in the shape of the bindings engine's
 * @template C
 * @typedef {Readonly<{
 *   scope: string,
 *   bindings: readonly Readonly<{
 *     id: string,
 *     command: C,
 *     keys: readonly string[],
 *     mouse: readonly string[],
 *     pad: readonly string[],
 *     when: readonly string[],
 *     unless: readonly string[],
 *     typing: boolean,
 *     anyModifiers: boolean,
 *   }>[],
 * }>} Table
 */

/**
 * What the bindings engine makes: a command that ran, with the input that ran it; the input taken; a timer
 * @template C
 * @typedef {Readonly<{ type: 'command', command: C, input: DeviceInput }>
 *   | Readonly<{ type: 'consume' }>
 *   | Readonly<{ type: 'setTimer', at: number }>} BindingsEffect
 */

/**
 * @template C
 * @typedef {Readonly<{ type: 'input', input: DeviceInput, where: Where }>
 *   | Readonly<{ type: 'time', now: number }>
 *   | Readonly<{ type: 'tables', tables: readonly Table<C>[] }>} BindingsInput
 */

/**
 * The bindings engine (interact-bindings' `bindings`), as the runner uses it
 * @template B, C
 * @typedef {Readonly<{
 *   step: (state: B, input: BindingsInput<C>) => readonly [B, readonly BindingsEffect<C>[]],
 * }>} BindingsEngine
 */

/**
 * @template P, S, I, E
 * @typedef {Readonly<{
 *   init: (params: P) => readonly [S, readonly E[]],
 *   step: (state: S, input: I) => readonly [S, readonly E[]],
 *   view: (state: S, params: P) => View,
 * }>} Runnable
 */

/**
 * The widget and its parameters, and the implementations the host answers its questions with (by question name); the
 * bindings engine and its first state (its `init`, given the tables, key syntax and timing); the platform's clock and
 * scheduler; where each view goes, and
 * every effect neither the host nor the runner carries out (the renderer's operations, announcements, changes for the
 * app, questions no implementation takes)
 * @template P, S, I, E, B, C
 * @typedef {Readonly<{
 *   widget: Runnable<P, S, I, E> & Readonly<{ step: (state: S, input: RunnerInput<C>) => readonly [S, readonly E[]] }>,
 *   params: P,
 *   implementations: Readonly<{ [question: string]: Implementation<I | RunnerInput<C>> }>,
 *   bindings: BindingsEngine<NoInfer<B>, NoInfer<C>>,
 *   bound: B,
 *   now: () => number,
 *   schedule: (at: number, run: () => void) => () => void,
 *   view: (view: View) => void,
 *   effect: (effect: unknown) => void,
 * }>} RunOptions
 */

/**
 * A widget running with bindings: handing over the renderer's input (whether the bindings took it and the widget didn't
 * give it back, so the input source keeps it from the platform); sending the widget an input of the app's (an answer,
 * a change settled, a new value); new parameters (the view is drawn again with them); new tables (rebound); and stopping
 * @template I, C
 * @template [P=never]
 * @typedef {Readonly<{
 *   input: (input: RendererInput) => boolean,
 *   send: (input: I | RunnerInput<C>) => void,
 *   params: (params: P) => void,
 *   tables: (tables: readonly Table<C>[]) => void,
 *   stop: () => void,
 * }>} Runner
 */

/**
 * @param {Part} root - A part
 * @param {Ref} ref - A part in it
 * @returns {readonly Part[]} The parts from it outward to the root; none if it isn't there
 */
function pathTo(root, ref) {
  if (root.id === ref.part && root.item === ref.item) {
    return [root]
  }
  for (const content of root.content) {
    if ('part' in content) {
      const inner = pathTo(content.part, ref)
      if (inner.length > 0) {
        return [...inner, root]
      }
    }
  }
  return []
}

/**
 * The parts outward from one, without those a popup among them is placed against: its anchor, if it holds the popup,
 * and the parts between them
 * @param {readonly Part[]} parts - The parts from one outward
 * @returns {readonly Part[]} Those input there happens in
 */
function beside(parts) {
  const at = parts.findIndex((one) => !one.hidden && (one.popup?.anchor ?? null) !== null)
  const popup = parts[at]
  const anchor = popup?.popup?.anchor ?? null
  if (popup === undefined || anchor === null) {
    return parts
  }
  const outer = parts.slice(at + 1)
  const held = outer.findIndex((one) => one.id === anchor.part && one.item === anchor.item)
  return [...parts.slice(0, at + 1), ...beside(held === -1 ? outer : outer.slice(held + 1))]
}

/**
 * Where an input at a part happened, read from the view
 * @param {View | null} view - The view drawn
 * @param {Ref | null} ref - The part, if any
 * @returns {Where} The scopes from it outward, and whether text is typed there
 */
function whereOf(view, ref) {
  const parts = beside(view === null || ref === null ? [] : pathTo(view.root, ref))
  return {
    path: parts.map((one) => ({
      conditions: Object.entries(one.states).flatMap((/** @type {readonly [string, StateValue]} */ [name, value]) =>
        value === false || value === null ? [] : [name],
      ),
      modal: one.popup?.modal === true && !one.hidden,
      scope: one.name,
    })),
    text: (parts[0]?.field ?? null) !== null || parts[0]?.role === 'textbox' || parts[0]?.role === 'searchbox',
  }
}

/**
 * @template I, C
 * @param {I | RunnerInput<C>} input - An input for the widget
 * @returns {input is RunnerInput<C>} Whether it is of a type the runner gives
 */
function isRunnerInput(input) {
  if (typeof input !== 'object' || input === null || !('type' in input)) {
    return false
  }
  switch (input.type) {
    case 'command':
    case 'time':
    case 'pointer':
    case 'focused':
    case 'scrolled':
    case 'measured':
    case 'edited':
    case 'composing':
    case 'textSelected': {
      return true
    }
    default: {
      return false
    }
  }
}

/**
 * @param {number} now - The time
 * @returns {Readonly<{ type: 'time', now: number }>} The widget told it
 */
function timeInput(now) {
  return { now, type: 'time' }
}

/**
 * @param {unknown} effect - An effect a widget made
 * @returns {number | null} The pointer whose release it suppresses the activation of, if it does
 */
function suppressedPointer(effect) {
  return typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'suppressActivation' &&
    'pointer' in effect &&
    typeof effect.pointer === 'number'
    ? effect.pointer
    : null
}

/**
 * @param {unknown} effect - An effect a widget made
 * @returns {boolean} Whether it gives the input being handled back to the platform
 */
function keepsDefault(effect) {
  return typeof effect === 'object' && effect !== null && 'type' in effect && effect.type === 'keepDefault'
}

/**
 * Runs a widget with bindings
 * @template P, S, I, E, B, C
 * @param {RunOptions<P, S, I, E, B, C>} options - The widget, the bindings, the platform's pieces, and where views and
 *   effects go
 * @returns {Runner<I, C, P>} The widget running
 */
function runWithBindings(options) {
  /** @type {View | null} */
  let view = null
  /** @type {Set<number>} */
  const suppressed = new Set()
  /** @type {Set<() => void>} */
  const timers = new Set()
  let consumed = false
  /** How many inputs widgets gave back to the platform, ever */
  let kept = 0
  let { bound } = options

  /** @type {Runnable<P, S, I | RunnerInput<C>, E>} */
  const widget = {
    init: options.widget.init,
    step: (state, input) =>
      isRunnerInput(input) ? options.widget.step(state, input) : options.widget.step(state, input),
    view: options.widget.view,
  }
  const run = host(widget, options.params, {
    effect: (effect) => {
      if (keepsDefault(effect)) {
        kept += 1
        return
      }
      const pointer = suppressedPointer(effect)
      if (pointer !== null) {
        suppressed.add(pointer)
      }
      options.effect(effect)
    },
    implementations: options.implementations,
    now: options.now,
    schedule: options.schedule,
    time: timeInput,
    view: (next) => {
      view = next
      options.view(next)
    },
  })

  /**
   * @param {BindingsInput<C>} input - An input for the bindings
   * @returns {void}
   */
  const feed = (input) => {
    const [next, effects] = options.bindings.step(bound, input)
    bound = next
    for (const effect of effects) {
      if (effect.type === 'consume') {
        consumed = true
      } else if (effect.type === 'setTimer') {
        const clear = whenDue(options.schedule, options.now, effect.at, () => {
          timers.delete(clear)
          feed({ now: options.now(), type: 'time' })
        })
        timers.add(clear)
      } else {
        const from = effect.input
        if (from.type === 'pointer' && from.phase === 'up' && suppressed.has(from.pointer)) {
          continue
        }
        const item = from.type === 'pointer' || from.type === 'wheel' ? from.item : null
        const typed = from.type === 'keyDown' && /^.$/su.test(from.key) && !from.ctrl && !from.meta && !from.alt
        run.send({
          command: effect.command,
          item,
          now: from.now,
          text: typed ? from.key : '',
          type: 'command',
        })
      }
    }
  }

  return {
    input(input) {
      consumed = false
      const keptBefore = kept
      switch (input.type) {
        case 'keyDown':
        case 'keyUp':
        case 'padButton':
        case 'keyboardLost': {
          feed({ input, type: 'input', where: whereOf(view, view?.focus ?? null) })
          break
        }
        case 'pointer': {
          if (input.phase === 'down') {
            suppressed.delete(input.pointer)
          }
          run.send(input)
          const hit = input.part === null ? null : { item: input.item, part: input.part }
          feed({ input, type: 'input', where: whereOf(view, hit) })
          break
        }
        case 'wheel': {
          const hit = input.part === null ? null : { item: input.item, part: input.part }
          feed({ input, type: 'input', where: whereOf(view, hit) })
          break
        }
        case 'focused':
        case 'scrolled':
        case 'measured':
        case 'edited':
        case 'composing':
        case 'textSelected': {
          run.send(input)
          break
        }
        case 'text':
        case 'resized': {
          break
        }
      }
      return kept === keptBefore && consumed
    },
    params: run.params,
    send: run.send,
    stop() {
      run.stop()
      for (const clear of timers) {
        clear()
      }
      timers.clear()
    },
    tables(tables) {
      feed({ tables, type: 'tables' })
    },
  }
}

export { runWithBindings }
