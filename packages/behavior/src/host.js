/**
 * Runs a widget or module in JavaScript: keeps its state, hands it inputs one at a time, and carries out its effects.
 * Questions go to the implementations the app wired by question name, and their replies come back as inputs, however
 * late, in parts, or never; a `cancel` reaches the implementation that is answering. Timers go to the scheduler the
 * platform gives. Every other effect goes to the app. This is the host the code generator's other targets have
 * runtimes of their own for; it is not a behavior module, and takes everything platform-specific as parameters.
 *
 * Question ids are the widget's: it keeps them unique among the questions it leaves unanswered.
 */

/** @typedef {number} i53 */

/**
 * An implementation the host runs: it is given a question and a way to reply with the widget's inputs (any number of
 * times, at any time), and may give back what stops its work, which the host calls when the widget cancels the question
 * @template I
 * @typedef {(
 *   question: Readonly<{ question: string, id: i53, [field: string]: unknown }>,
 *   reply: (input: I) => void,
 * ) => (() => void) | void} Implementation
 */

/**
 * @template P, S, I, E, V
 * @typedef {Readonly<{
 *   init: (params: P) => readonly [S, readonly E[]],
 *   step: (state: S, input: I) => readonly [S, readonly E[]],
 *   view: (state: S, params: P) => V,
 * }>} Runnable
 */

/**
 * The implementations by question name; the platform's clock, its scheduler, and how the widget is told the time; and
 * where effects nothing else carries out, and each new view, go
 * @template I, V
 * @typedef {Readonly<{
 *   implementations: Readonly<{ [question: string]: Implementation<I> }>,
 *   schedule: (at: number, run: () => void) => () => void,
 *   now: () => number,
 *   time: (now: number) => I,
 *   effect: (effect: unknown) => void,
 *   view: (view: V) => void,
 * }>} HostOptions
 */

/**
 * @param {unknown} value - A value
 * @returns {value is Readonly<{ [field: string]: unknown }>} Whether it is a record
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * @param {unknown} input - An input to the widget
 * @param {i53} id - A question
 * @returns {boolean} Whether it is the question's last reply: a whole answer, the last part of one, a failure or an end
 */
function settles(input, id) {
  if (!isRecord(input)) {
    return false
  }
  return (input['answer'] === id && input['more'] !== true) || input['failed'] === id || input['ended'] === id
}

/**
 * Runs something once the clock has come to a time. A scheduler can run it sooner, by its own clock (`setTimeout`
 * takes whole milliseconds: asked for 499.7 it runs after 499), and a widget told a time before the one its timer was
 * for takes it as a time that has not come and asks for no timer again (typeahead would keep its prefix), so it is
 * scheduled again until then
 * @param {(at: number, run: () => void) => () => void} schedule - The platform's scheduler
 * @param {() => number} now - The platform's clock
 * @param {number} at - When, on `now`'s clock
 * @param {() => void} run - What to run then
 * @returns {() => void} Clearing it
 */
function whenDue(schedule, now, at, run) {
  /** @type {() => void} */
  let clear
  const arm = () => {
    clear = schedule(at, () => {
      if (now() < at) {
        arm()
      } else {
        run()
      }
    })
  }
  arm()
  return () => {
    clear()
  }
}

/**
 * Runs a widget
 * @template P, S, I, E, V
 * @param {Runnable<P, S, I, E, V>} widget - The widget
 * @param {P} params - Its parameters
 * @param {HostOptions<I, V>} options - Implementations, the platform's pieces, and where effects and views go
 * @returns {Readonly<{ send: (input: I) => void, params: (params: P) => void, stop: () => void }>} Sending an input,
 *   giving new parameters (the view is drawn again with them), and stopping: every question out is canceled and every
 *   timer cleared, and nothing reaches the widget after
 */
function host(widget, params, options) {
  /** @type {Map<i53, () => void>} */
  const answering = new Map()
  /** @type {Set<() => void>} */
  const timers = new Set()
  /** @type {I[]} */
  const queue = []
  let current = params
  let running = false
  let stopped = false
  const initial = widget.init(params)
  let [state] = initial

  /** @param {E} effect - An effect */
  const carry = (effect) => {
    if (!isRecord(effect)) {
      options.effect(effect)
      return
    }
    const { at, cancel, id, question, type } = effect
    if (typeof cancel === 'number') {
      answering.get(cancel)?.()
      answering.delete(cancel)
      return
    }
    if (typeof question === 'string' && typeof id === 'number') {
      const implementation = options.implementations[question]
      if (implementation === undefined) {
        options.effect(effect)
        return
      }
      const stop = implementation({ ...effect, id, question }, (input) => {
        if (settles(input, id)) {
          answering.delete(id)
        }
        send(input)
      })
      if (stop !== undefined) {
        answering.set(id, stop)
      }
      return
    }
    if (type === 'setTimer' && typeof at === 'number') {
      const clear = whenDue(options.schedule, options.now, at, () => {
        timers.delete(clear)
        send(options.time(options.now()))
      })
      timers.add(clear)
      return
    }
    options.effect(effect)
  }

  /** @param {readonly E[]} effects - Effects, in order */
  const carryAll = (effects) => {
    for (const effect of effects) {
      carry(effect)
    }
  }

  /** @param {I} input - An input */
  function send(input) {
    if (stopped) {
      return
    }
    queue.push(input)
    if (running) {
      return
    }
    running = true
    try {
      for (let next = queue.shift(); next !== undefined; next = queue.shift()) {
        const [after, effects] = widget.step(state, next)
        state = after
        carryAll(effects)
      }
    } finally {
      running = false
    }
    options.view(widget.view(state, current))
  }

  carryAll(initial[1])
  options.view(widget.view(state, current))

  return {
    params(next) {
      current = next
      options.view(widget.view(state, current))
    },
    send,
    stop() {
      stopped = true
      for (const stop of answering.values()) {
        stop()
      }
      answering.clear()
      for (const clear of timers) {
        clear()
      }
      timers.clear()
    },
  }
}

export { host, whenDue }
