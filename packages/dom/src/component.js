/**
 * What a ready widget's component runs, in any framework and as a custom element: the widget wired with the ready
 * implementations or those the app swaps in, run from the component's props, its effects carried out by the renderer
 * or the platform, told to the app as changes to its bound values, or given to the app as events.
 *
 * A bound value follows the framework's controlled-value convention (`value`/`onChange`, `v-model`, `bind:value`),
 * which carries no change id, so the component turns it into ids here, at its edge: each change it tells the app of is
 * a change id, and the next value the app passes (read when the framework next updates the component, `settle`)
 * confirms the changes it reflects and refuses the rest, as controlled inputs behave in those frameworks. A value whose
 * prop the app doesn't give is the component's own: each change is applied to it and confirmed at once. Either way the
 * app can hold a change it is told of (`Change`, given its callback beside the value) until it knows whether to take
 * it, as when a server answers: the widget shows it meanwhile, and goes back from it if it is refused.
 *
 * A widget that is a container of a drag shared with other widgets (drag-context.js) joins the context it is given as
 * it starts, and leaves it as it stops; what it says to the drag goes to the context. Its side of a move between two
 * widgets is a change to its bound value as any other, told to the app as one; the context, which told the app of
 * the move as a whole first, is handed it too, to hold it as long as the app held the move.
 */

/** @import { ItemId, View } from '@pterror/interact-behavior/view' */
/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { DragContext, SharedDragInput, SharedDragTold } from './drag-context.js' */
/** @import { Hit } from './platform.js' */
/** @import { DomInput } from './input.js' */
/** @import { Messages } from './messages.js' */

/** @typedef {number} i53 */

/**
 * A value a ready component binds, as its description gives it: the `value` its changes name; the value the app
 * passes in the props, if it does (`read`), and what the component starts its own from (`initial`); how a change
 * applies to it, under the implementations the widget is wired with; the widget told the app's value (which may read
 * other props too, those `depends` gives, so it is told again when they change, and is given the value it was told
 * before, from which a collection tells what it removed), and a change settled; and which effects are changes to it
 * @template P, M, I, V, O
 * @typedef {Readonly<{
 *   change: string,
 *   read: (props: P) => V | undefined,
 *   initial: (props: P) => V,
 *   apply: (implementations: M, value: V, op: O) => V,
 *   input: (value: V, props: P, before: V) => I,
 *   depends?: ((props: P) => unknown) | undefined,
 *   settled: (id: i53, confirmed: boolean) => I,
 *   isChange: (effect: unknown) => effect is Readonly<{ id: i53, op: O }>,
 * }>} ValueSpec
 */

/**
 * A change told to the app, as the app's change callback is given it beside the value: `wait(until)` keeps it pending
 * until `until` settles, the widget showing it meanwhile, and then confirms it if `until` fulfills and refuses it if
 * `until` rejects, whatever value the app passes. It holds the change only when called while the callback runs
 * @typedef {Readonly<{ wait: (until: PromiseLike<unknown>) => void }>} Change
 */

/**
 * Where a bound value's work goes: inputs to the widget, the app told a new value (by the prop's name) and the change
 * that makes it, a change that is a side of a move between two widgets handed to the shared drag (by the move's id)
 * before the app is told it, and asking for `settle` once the framework next updates the component
 * @template I
 * @typedef {Readonly<{
 *   send: (input: I) => void,
 *   changed: (prop: string, value: unknown, change: Change) => void,
 *   side: (transfer: i53, change: Change) => void,
 *   later: () => void,
 * }>} ValueOut
 */

/**
 * A bound value at work in one component: taking an effect (whether it was a change to this value), and settling the
 * changes told to the app against the value its props pass now
 * @template P
 * @typedef {Readonly<{ effect: (effect: unknown) => boolean, settle: (props: P) => void }>} Bound
 */

/**
 * A value a ready component binds, under its prop's name, and the value the component starts its own from
 * @template P, M, I
 * @typedef {Readonly<{
 *   prop: string,
 *   initial: (props: P) => unknown,
 *   start: (props: P, implementations: M, out: ValueOut<I>) => Bound<P>,
 * }>} BoundValue
 */

/**
 * Whether two values are the same plain data: equal primitives, or arrays or records whose members are
 * @param {unknown} one - A value
 * @param {unknown} other - Another
 * @returns {boolean} Whether they are
 */
function sameData(one, other) {
  if (Object.is(one, other)) {
    return true
  }
  if (typeof one !== 'object' || typeof other !== 'object' || one === null || other === null) {
    return false
  }
  if (Array.isArray(one) || Array.isArray(other)) {
    return (
      Array.isArray(one) &&
      Array.isArray(other) &&
      one.length === other.length &&
      one.every((member, at) => sameData(member, other[at]))
    )
  }
  const keys = Object.keys(one)
  return (
    keys.length === Object.keys(other).length &&
    keys.every((key) => key in other && sameData(Reflect.get(one, key), Reflect.get(other, key)))
  )
}

/**
 * A bound value, under its prop's name
 * @template P, M, I, V, O
 * @param {string} prop - The prop
 * @param {ValueSpec<P, M, I, V, O>} spec - The value
 * @returns {BoundValue<P, M, I>} It
 */
function boundValue(prop, spec) {
  return {
    initial: spec.initial,
    prop,
    start: (props, implementations, out) => {
      const passed = spec.read(props)
      let controlled = passed !== undefined
      let app = passed ?? spec.initial(props)
      let latest = props
      /** @type {unknown} */
      let depended = spec.depends?.(props)
      /** The value the widget was last told, which it starts from */
      let shown = app
      /**
       * @param {V} value - A value for the widget
       * @param {P} given - The props it is read with
       * @returns {void}
       */
      const tell = (value, given) => {
        const before = shown
        shown = value
        out.send(spec.input(value, given, before))
      }
      /**
       * The changes told to the app and not settled, in order: each change's id and op, the value it makes (over the
       * ones before it), whether the app holds it (`wait`), and once what it waited on settles, whether it is taken
       * @type {readonly Readonly<{ id: i53, op: O, value: V, held: boolean, taken: boolean | null }>[]}
       */
      let told = []
      /**
       * @param {i53} id - A change
       * @param {Readonly<{ held?: boolean, taken?: boolean }>} now - What is now so of it
       * @returns {void}
       */
      const mark = (id, now) => {
        told = told.map((one) => (one.id === id ? { ...one, ...now } : one))
      }
      /**
       * A change the app held, once what it waited on settles
       * @param {i53} id - The change
       * @param {boolean} taken - Whether what it waited on fulfilled
       * @returns {void}
       */
      const release = (id, taken) => {
        if (controlled) {
          mark(id, { taken })
          out.later()
          return
        }
        const one = told.find((other) => other.id === id)
        told = told.filter((other) => other.id !== id)
        if (one !== undefined && taken) {
          app = spec.apply(implementations, app, one.op)
          tell(app, latest)
        }
        out.send(spec.settled(id, taken))
      }
      /**
       * @param {i53} id - A change the app holds
       * @param {PromiseLike<unknown>} until - What it waits on
       * @returns {Promise<void>} When the change is released
       */
      const hold = async (id, until) => {
        let taken = true
        try {
          await until
        } catch {
          taken = false
        }
        release(id, taken)
      }
      return {
        effect: (effect) => {
          if (!spec.isChange(effect)) {
            return false
          }
          const { id, op } = effect
          const value = spec.apply(implementations, told.at(-1)?.value ?? app, op)
          let open = true
          let held = false
          told = [...told, { held, id, op, taken: null, value }]
          /** @type {Change} */
          const change = {
            wait: (until) => {
              if (!open || held) {
                return
              }
              held = true
              mark(id, { held })
              void hold(id, until)
            },
          }
          if ('transfer' in effect && typeof effect.transfer === 'number') {
            out.side(effect.transfer, change)
          }
          out.changed(prop, value, change)
          open = false
          if (controlled) {
            out.later()
          } else if (!told.some((one) => one.id === id && one.held)) {
            told = told.filter((other) => other.id !== id)
            app = spec.apply(implementations, app, op)
            tell(app, latest)
            out.send(spec.settled(id, true))
          }
          return true
        },
        settle: (next) => {
          latest = next
          const now = spec.read(next)
          const before = depended
          depended = spec.depends?.(next)
          if (!sameData(depended, before)) {
            tell(now ?? app, next)
          }
          const judged = told.filter((one) => !one.held || one.taken !== null)
          told = told.filter((one) => one.held && one.taken === null)
          if (now === undefined) {
            if (controlled && judged.length > 0) {
              app = judged.findLast((one) => !one.held || one.taken === true)?.value ?? app
              tell(app, latest)
              for (const one of judged) {
                out.send(spec.settled(one.id, !one.held || one.taken === true))
              }
            }
            controlled = false
            return
          }
          controlled = true
          const plain = judged.filter((one) => !one.held)
          const reflected = plain.findLastIndex((one) => sameData(one.value, now))
          if (!sameData(now, app)) {
            app = now
            tell(now, next)
          }
          for (const one of judged) {
            out.send(spec.settled(one.id, one.held ? one.taken === true : plain.indexOf(one) <= reflected))
          }
        },
      }
    },
  }
}

/**
 * A change as a component that writes its bound prop itself (a Svelte bindable, an element's property) hands it to the
 * app: when the app holds it, the prop is written only once what it waits on fulfills, before the change is taken
 * @param {Change} change - The change
 * @param {() => void} write - Writing the prop with the value the change makes
 * @returns {Readonly<{ change: Change, held: () => boolean }>} The change to hand the app, and whether the app held it
 */
function writeWhenTaken(change, write) {
  let held = false
  return {
    change: {
      wait: (until) => {
        held = true
        change.wait(
          Promise.resolve(until).then((made) => {
            write()
            return made
          }),
        )
      },
    },
    held: () => held,
  }
}

/**
 * A widget running for a component, as the framework or custom element runs it: its input from the renderer (whether
 * it was taken), the widget told an input of the app's, new parameters, and stopping
 * @template I, A
 * @typedef {Readonly<{
 *   input: (input: DomInput) => boolean,
 *   send: (input: I) => void,
 *   params: (params: A) => void,
 *   stop: () => void,
 * }>} ComponentRunner
 */

/**
 * A ready widget, as a component runs it: the widget made from its implementations, the ready implementations, the
 * widget's parameters from the component's props, for a widget whose steps read its parameters (a slider's scale) the
 * input telling it they changed, the slots its view has (`default` the one a framework fills with children), which
 * the generated components are typed by, for a widget whose items the host draws, the text an item is drawn as
 * by default (its identity's, when it gives none), and, for a widget that can be a container of a shared drag, which
 * container it is (`null`: none, now) and the input it takes what the drag's host tells it as
 * @template P, M, A, W
 * @template [I=unknown]
 * @typedef {Readonly<{
 *   widget: (implementations: M) => W,
 *   implementations: M,
 *   params: (props: P) => A,
 *   paramsChanged?: ((params: A) => I) | undefined,
 *   slots?: readonly string[] | undefined,
 *   itemLabel?: ((props: P, item: ItemId, collection: string) => string) | undefined,
 *   container?: ((props: P) => ItemId | null) | undefined,
 *   shared?: ((told: SharedDragTold) => I) | undefined,
 * }>} ComponentDescription
 */

/**
 * What a component gives the widget it runs: the description and bound values; the props now, and the implementations
 * the app swaps in; how the framework runs the widget (with bindings, by the platform's clock), given the widget, its
 * parameters, and where its views and effects go; where each view goes; the renderer's effects (whether it carried
 * one out); the app told a bound value's new value and the change that makes it; asking for `settle` once the framework next updates the
 * component; the effects that are none of these, the app's events; and, where the app gives the component a drag
 * context, the context, the element the widget is drawn in (the outermost, a shadow root's host) and what of it is
 * under a point (the platform's `hit`)
 * @template P, M, A, W, I
 * @typedef {Readonly<{
 *   description: ComponentDescription<P, M, A, W, I>,
 *   values: readonly BoundValue<P, M, I>[],
 *   props: P,
 *   implementations: Partial<M> | undefined,
 *   run: (
 *     widget: W,
 *     params: A,
 *     out: Readonly<{ view: (view: View) => void, effect: (effect: unknown) => void }>,
 *   ) => ComponentRunner<I, A>,
 *   view: (view: View) => void,
 *   carry: (effect: unknown) => boolean,
 *   changed: (prop: string, value: unknown, change: Change) => void,
 *   later: () => void,
 *   event: (effect: unknown) => void,
 *   shared?:
 *     | Readonly<{
 *         context: DragContext,
 *         element: Element,
 *         hit: (x: number, y: number, past: (element: Element) => boolean, dragged: ItemId | null) => Hit,
 *       }>
 *     | null
 *     | undefined,
 * }>} ComponentOptions
 */

/**
 * What a ready widget is run with beside its parameters: where its views and effects go, the implementations of the
 * questions that leave it (by question name), the binding tables in place of its own (if the app gives any), the
 * platform's clock and scheduler, and whether bindings' `$mod` is Meta
 * @template I, T
 * @typedef {Readonly<{
 *   view: (view: View) => void,
 *   effect: (effect: unknown) => void,
 *   implementations: Readonly<{ [question: string]: Implementation<I> }>,
 *   tables: readonly T[] | undefined,
 *   now: () => number,
 *   schedule: (at: number, run: () => void) => () => void,
 *   mac: boolean,
 * }>} RunHost
 */

/**
 * A ready widget as a generated component or element runs it: its description and messages, its bound values, its
 * default binding table, the view it starts with (before it runs), and how it is run with its bindings
 * @template P, M, A, W, I, T
 * @typedef {Readonly<{
 *   description: ComponentDescription<P, M, A, W, I> & Readonly<{ messages: Messages, collection: string }>,
 *   values: readonly BoundValue<P, M, I>[],
 *   bindings: T,
 *   first: (widget: W, params: A) => View,
 *   run: (widget: W, params: A, host: RunHost<I, T>) => ComponentRunner<I, A>,
 * }>} Ready
 */
/**
 * Starts a ready widget for a component
 * @template P, M, A, W, I
 * @param {ComponentOptions<P, M, A, W, I>} options - What the component gives it
 * @returns {Readonly<{
 *   input: (input: DomInput) => boolean,
 *   update: (props: P) => void,
 *   settle: (props: P) => void,
 *   stop: () => void,
 * }>} Handing it the renderer's input (whether it was taken); new props (new parameters, if they differ); settling the bound values
 *   against the props as the framework has updated them; and stopping
 */
function startComponent(options) {
  const { description } = options
  const implementations = { ...description.implementations, ...options.implementations }
  /** @type {((input: I) => void) | null} */
  let send = null
  /** @type {I[]} */
  const early = []
  const shared = options.shared ?? null
  let latest = options.props
  /** @type {ValueOut<I>} */
  const out = {
    changed: options.changed,
    later: options.later,
    side: (transfer, change) => {
      shared?.context.side(transfer, change)
    },
    send: (input) => {
      if (send === null) {
        early.push(input)
      } else {
        send(input)
      }
    },
  }
  const bound = options.values.map((value) => value.start(options.props, implementations, out))
  let params = description.params(options.props)
  const runner = options.run(description.widget(implementations), params, {
    effect: (effect) => {
      if (isShareDrag(effect)) {
        shared?.context.say(effect.input)
        return
      }
      if (bound.some((one) => one.effect(effect)) || options.carry(effect)) {
        return
      }
      options.event(effect)
    },
    view: options.view,
  })
  ;({ send } = runner)
  for (const input of early.splice(0)) {
    runner.send(input)
  }
  const { container, shared: told } = description
  const leave =
    shared === null || told === undefined
      ? () => {}
      : shared.context.join({
          container: () => container?.(latest) ?? null,
          element: () => shared.element,
          hit: shared.hit,
          send: (input) => {
            runner.send(told(input))
          },
        })
  return {
    input: runner.input,
    settle: (props) => {
      for (const one of bound) {
        one.settle(props)
      }
    },
    stop: () => {
      leave()
      runner.stop()
    },
    update: (props) => {
      latest = props
      const next = description.params(props)
      if (!sameData(next, params)) {
        params = next
        runner.params(next)
        if (description.paramsChanged !== undefined) {
          runner.send(description.paramsChanged(next))
        }
      }
    },
  }
}

/**
 * @param {unknown} effect - An effect a widget made
 * @returns {effect is Readonly<{ type: 'shareDrag', input: SharedDragInput }>} Whether it is what it says to a shared
 *   drag, which goes to the drag's context (and nowhere, where it has none)
 */
function isShareDrag(effect) {
  return (
    typeof effect === 'object' &&
    effect !== null &&
    'type' in effect &&
    effect.type === 'shareDrag' &&
    'input' in effect &&
    typeof effect.input === 'object' &&
    effect.input !== null
  )
}

/**
 * The text a ready widget's item is drawn as when the app draws none: its label, as the description gives it, or its
 * identity's text
 * @template P
 * @param {Readonly<{ itemLabel?: ((props: P, item: ItemId, collection: string) => string) | undefined }>} description - The widget's
 *   description
 * @param {P} props - The component's props now
 * @param {ItemId} item - The item
 * @param {string} collection - The collection it is drawn from
 * @returns {string} The text
 */
function itemText(description, props, item, collection) {
  return description.itemLabel === undefined ? String(item) : description.itemLabel(props, item, collection)
}

/**
 * The view a widget starts with, before it runs: what a server renders, and what a framework draws first and then
 * hydrates or starts the widget over
 * @template A, S
 * @param {Readonly<{
 *   init: (params: A) => readonly [S, readonly unknown[]],
 *   view: (state: S, params: A) => View,
 * }>} widget - The widget
 * @param {A} params - Its parameters
 * @returns {View} The view
 */
function initialView(widget, params) {
  const [state] = widget.init(params)
  return widget.view(state, params)
}

/**
 * A ready widget, as a generated component or element gives it, its functions typed by its description
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {Ready<P, M, A, W, I, T>} It
 */
function readyWidget(ready) {
  return ready
}

export { boundValue, initialView, itemText, readyWidget, sameData, startComponent, writeWhenTaken }
