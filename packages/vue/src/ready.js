/**
 * What every generated Vue component and composable runs on: a ready widget run from the component's props, its view
 * drawn by Vue. In generic mode Vue draws each part as the element the DOM renderer would, with the attributes
 * `attributesOf` gives it, so a server renders what the client hydrates; in headless mode the app draws the parts with
 * its own markup, given each part's props. Either way, once Vue has drawn a view, the DOM package's platform finds each
 * part's element by its id and carries out what the view asks of the page (focus, reveal, popups, announcements), and
 * listens for input on the root part's element.
 *
 * A bound value follows `v-model`: `v-model:selected` is the prop `selected` and the event `update:selected` (the
 * app's), or `defaultSelected` (the component's own). A change told to the app is settled once Vue has updated the
 * component after it: by the props it then has, or, if the app passed none, at the next tick, which refuses it;
 * unless the app holds it: the event's listener is given the change beside the value, and `change.wait(promise)`
 * keeps it pending, shown, until the promise settles.
 *
 * Every part's id starts with the component's `id`, by default one from Vue's `useId`, which Vue has from 3.5: before
 * it, the app gives the `id`.
 */

import {
  ITEM_HOLDER,
  LINE_END,
  LIVE_REGION,
  anchorsOf,
  childrenOf,
  elementFor,
  idOf,
  keyOf,
  refOf,
} from '@pterror/interact-dom/attributes'
import { itemText, startComponent } from '@pterror/interact-dom/component'
import { onMac } from '@pterror/interact-dom/input'
import { domPlatform, elementById, partAttributes } from '@pterror/interact-dom/platform'
// oxlint-disable-next-line import/no-namespace -- useId is Vue 3.5's; a named import of it fails to link on 3.3 and 3.4
import * as vue from 'vue'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from '@pterror/interact-dom/attributes' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */
/** @import { Platform } from '@pterror/interact-dom/platform' */
/** @import { ComponentObjectPropsOptions, DefineSetupFnComponent, SetupContext, ShallowRef, SlotsType, VNode } from 'vue' */

const { defineComponent, h, nextTick, onBeforeUnmount, onMounted, shallowRef, watch } = vue

/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */

/**
 * What every ready component takes beside its widget's props: its id, which every part's id starts with (by default
 * one from `useId`, which only Vue 3.5 on has); the ids it gives
 * its parts drawn once in place of those, by part id (`{ trigger: 'fruit' }`, for a `<label for>` or a reference from
 * outside); the ids of the elements outside it its view refers to, by the names it
 * gives them (its visible `label`); the implementations of the questions that leave the widget, by question name; the drag context it is a container of, as it starts (drag-context.js); its
 * binding tables and its messages, in place of the ready ones; and the platform's clock
 * @template I, T
 * @typedef {Readonly<{
 *   id?: string | undefined,
 *   partIds?: Readonly<{ [part: string]: string }> | undefined,
 *   outside?: Readonly<{ [name: string]: string }> | undefined,
 *   hostImplementations?: Readonly<{ [question: string]: Implementation<I> }> | undefined,
 *   dragContext?: DragContext | undefined,
 *   bindings?: readonly T[] | undefined,
 *   messages?: Messages | undefined,
 *   clock?: Clock | undefined,
 * }>} HostProps
 */

/**
 * A ready component's props: its widget's, the host's, and the implementations it swaps in for the ready ones
 * @template P, M, I, T
 * @typedef {P & HostProps<I, T> & Readonly<{ implementations?: Partial<M> | undefined }>} ReadyProps
 */

/**
 * @param {unknown} value - What a component's slots have by a name
 * @returns {value is (scope: object) => VNode[]} Whether it is a slot function, as Vue gives each slot the app fills
 */
function isSlot(value) {
  return typeof value === 'function'
}

/**
 * What a slot the app fills draws, given no scope
 * @param {unknown} slot - The component's slot function by the slot's name, if the app gave one
 * @returns {VNode[] | undefined} What it draws
 */
function slotContent(slot) {
  return isSlot(slot) ? slot({}) : undefined
}

/**
 * A generic component's slots: the `item` slot draws an item, given the item and its collection, in a widget with a
 * collection; each slot of the view is the component's slot by its name (`default` among them), given no scope. An
 * item has a slot of its own so that a widget with both (tabs: the tabs, and the panel's content) keeps them apart
 * @typedef {SlotsType<{ item?: (scope: Readonly<{ item: ItemId, collection: string }>) => VNode[] }>} ItemSlots
 */

/**
 * A part's props for Vue: its attributes
 * @typedef {{ [prop: string]: unknown }} PartProps
 */

/**
 * What the headless composable gives the app: the view, each part's props (bound with `v-bind` on the element the app
 * draws it as), and the live region's (bound on an element the app draws after the parts)
 * @typedef {Readonly<{
 *   view: Readonly<ShallowRef<View>>,
 *   propsOf: (part: Part) => PartProps,
 *   liveRegion: PartProps,
 * }>} Headless
 */

/**
 * The props every ready component declares beside its widget's
 * @satisfies {ComponentObjectPropsOptions<HostProps<unknown, unknown>>}
 */
const hostProps = {
  bindings: null,
  clock: null,
  dragContext: null,
  hostImplementations: null,
  id: null,
  messages: null,
  outside: null,
  partIds: null,
}

/** The real clock */
const PLATFORM_CLOCK = {
  now: () => performance.now(),
  /**
   * @param {number} at - When, on `now`'s clock
   * @param {() => void} run - What to run then
   * @returns {() => void} Clearing it
   */
  schedule: (at, run) => {
    const timer = setTimeout(run, Math.max(0, at - performance.now()))
    return () => {
      clearTimeout(timer)
    }
  },
}

/**
 * @param {string} word - A word
 * @returns {string} It, its first letter capital
 */
function capital(word) {
  return `${word.charAt(0).toUpperCase()}${word.slice(1)}`
}

/**
 * @param {unknown} value - A prop
 * @returns {value is (...args: readonly unknown[]) => unknown} Whether it is a callback
 */
function isCallback(value) {
  return typeof value === 'function'
}

/**
 * Attributes as Vue props
 * @param {readonly (readonly [string, string])[]} attributes - The attributes
 * @returns {PartProps} The props
 */
function vueProps(attributes) {
  return Object.fromEntries(attributes)
}

/**
 * An id the component's parts can start with if the app gives none: Vue's own (from 3.5), else none
 * @returns {string | null} The id
 */
function useOwnId() {
  /** @type {unknown} */
  const use = Reflect.get(vue, 'useId')
  if (!isCallback(use)) {
    return null
  }
  const id = use()
  return typeof id === 'string' ? `i${id.replaceAll(/[^\w-]/gu, '')}` : null
}

/**
 * Runs the ready widget for a component or composable, from its setup: its view (the one it starts with until it
 * runs, after mounting), its naming, and the live region's ref
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {() => ReadyProps<P, M, I, T>} read - The props now, read so Vue tracks them
 * @param {(event: string, ...told: readonly unknown[]) => void} tell - The app told an event (`update:selected`, with
 *   the value and the change that makes it, or the widget's)
 * @returns {Readonly<{
 *   view: ShallowRef<View>,
 *   naming: () => Naming,
 *   live: (element: unknown) => void,
 * }>} The view, the naming, and the live region's ref
 */
function useReady(ready, read, tell) {
  const own = useOwnId()
  const props = read()
  const prefixOf = (/** @type {ReadyProps<P, M, I, T>} */ now) => {
    const prefix = now.id ?? own
    if (prefix === null) {
      throw new Error('A ready component needs an `id` before Vue 3.5, which has `useId`')
    }
    return prefix
  }
  prefixOf(props)
  const view = shallowRef(
    ready.first(
      ready.description.widget({ ...ready.description.implementations, ...props.implementations }),
      ready.description.params(props),
    ),
  )
  /** @type {HTMLElement | null} */
  let live = null
  /** @type {ReturnType<typeof startComponent<ReadyProps<P, M, I, T>, M, A, W, I>> | null} */
  let running = null
  /** @type {Platform | null} */
  let platform = null
  /** @type {View | null} */
  let adopted = null

  const stop = () => {
    running?.stop()
    running = null
    platform?.stop()
    platform = null
    adopted = null
  }

  const start = () => {
    const now = read()
    const prefix = prefixOf(now)
    const region = live
    const root =
      region === null
        ? null
        : elementById(
            region.parentElement ?? region,
            idOf(refOf(view.value.root), { outside: {}, parts: now.partIds, prefix }),
          )
    if (region === null || root === null) {
      return
    }
    const clock = now.clock ?? PLATFORM_CLOCK
    const shown = view.value
    const drawn = domPlatform({
      input: (input) => {
        if (running?.input(input) === true) {
          drawn.effect({ type: 'preventDefault' })
        }
      },
      measure: true,
      messages: { ...ready.description.messages, ...now.messages },
      naming: { outside: now.outside ?? {}, parts: now.partIds, prefix },
      now: clock.now,
      target: root,
    })
    drawn.live(region)
    platform = drawn
    running = startComponent({
      carry: drawn.effect,
      changed: (prop, value, change) => {
        tell(`update:${prop}`, value, change)
      },
      description: ready.description,
      event: (effect) => {
        if (typeof effect === 'object' && effect !== null && 'type' in effect && typeof effect.type === 'string') {
          tell(effect.type, effect)
        }
      },
      implementations: now.implementations,
      later: () => {
        void nextTick(() => {
          running?.settle(read())
        })
      },
      props: now,
      run: (widget, params, out) =>
        ready.run(widget, params, {
          ...out,
          implementations: read().hostImplementations ?? {},
          mac: onMac(),
          now: clock.now,
          schedule: clock.schedule,
          tables: read().bindings,
        }),
      shared: now.dragContext === undefined ? null : { context: now.dragContext, element: root, hit: drawn.hit },
      values: ready.values,
      view: (next) => {
        view.value = next
      },
    })
    drawn.adopt(shown)
    adopted = shown
  }

  onMounted(start)
  onBeforeUnmount(stop)
  watch(
    () => prefixOf(read()),
    () => {
      stop()
      start()
    },
    { flush: 'post' },
  )
  watch(
    [view, read],
    () => {
      const shown = view.value
      const now = read()
      if (shown !== adopted) {
        adopted = shown
        platform?.adopt(shown)
      }
      running?.update(now)
      running?.settle(now)
    },
    { flush: 'post' },
  )

  return {
    live: (element) => {
      live = element instanceof HTMLElement ? element : null
    },
    naming: () => ({ outside: read().outside ?? {}, parts: read().partIds, prefix: prefixOf(read()) }),
    view,
  }
}

/**
 * The live region's props
 * @param {(element: unknown) => void} ref - Its ref
 * @returns {PartProps} The props
 */
function liveRegionProps(ref) {
  return { ...vueProps(LIVE_REGION.attributes), ref }
}

/**
 * Makes a ready widget's generic component: Vue draws the view as the DOM renderer would, each item by the `item`
 * slot (given the item and its collection), by default its label
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {string} name - The component's name, for Vue's tools
 * @param {ComponentObjectPropsOptions<ReadyProps<P, M, I, T>>} props - The props it declares
 * @returns {DefineSetupFnComponent<ReadyProps<P, M, I, T>>} The component
 */
// oxlint-disable-next-line typescript/prefer-readonly-parameter-types -- Vue types a prop declaration as mutable
function readyComponent(ready, name, props) {
  return defineComponent(
    // oxlint-disable-next-line typescript/prefer-readonly-parameter-types -- Vue types the context it hands a setup as mutable
    (/** @type {ReadyProps<P, M, I, T>} */ own, /** @type {SetupContext<{}, ItemSlots>} */ context) => {
      const { live, naming, view } = useReady(
        ready,
        () => ({ ...own }),
        (event, ...told) => {
          context.emit(event, ...told)
        },
      )
      return () => {
        const shown = view.value
        const named = naming()
        const anchors = anchorsOf(shown)
        const drawItem = context.slots.item
        /**
         * @param {Part} part - A part
         * @returns {VNode} It, and what it holds
         */
        const draw = (part) => {
          const children = childrenOf(part).map((child) => {
            if ('part' in child) {
              return draw(child.part)
            }
            if ('text' in child) {
              return child.text
            }
            if ('lineEnd' in child) {
              return h(LINE_END.tag, { key: 'line end' })
            }
            if ('slot' in child) {
              return h(
                ITEM_HOLDER.tag,
                { ...vueProps(ITEM_HOLDER.attributes), key: `slot ${child.slot}` },
                slotContent(Reflect.get(context.slots, child.slot)),
              )
            }
            return h(
              ITEM_HOLDER.tag,
              {
                ...vueProps(ITEM_HOLDER.attributes),
                key: `item ${child.collection} ${typeof child.item} ${String(child.item)}`,
              },
              drawItem === undefined
                ? itemText(ready.description, own, child.item, child.collection)
                : drawItem({ collection: child.collection, item: child.item }),
            )
          })
          const attributes = vueProps(partAttributes(part, shown, anchors, { naming: named, shadow: false }))
          return h(elementFor(part).tag, { ...attributes, key: keyOf(refOf(part)) }, children)
        }
        return [draw(shown.root), h(LIVE_REGION.tag, liveRegionProps(live))]
      }
    },
    { inheritAttrs: false, name, props },
  )
}

/**
 * Makes a ready widget's headless composable, called in the app's setup with a getter giving its props (so Vue tracks
 * them), its bound values and events by `v-model`'s convention (`onUpdate:selected`): the app draws each part with its
 * own markup, binding the props the composable gives for it (its role always among them, whatever element the app
 * draws it as), and the live region after the parts
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: () => ReadyProps<P, M, I, T>) => Headless} The composable
 */
function readyComposable(ready) {
  return (read) => {
    const { live, naming, view } = useReady(ready, read, (event, ...told) => {
      /** @type {unknown} */
      const heard = Reflect.get(read(), `on${capital(event)}`)
      if (isCallback(heard)) {
        heard(...told)
      }
    })
    return {
      liveRegion: liveRegionProps(live),
      propsOf: (part) => {
        const attributes = partAttributes(part, view.value, anchorsOf(view.value), { naming: naming(), shadow: false })
        const withRole =
          part.role !== null && !attributes.some(([key]) => key === 'role')
            ? [
                ...attributes.filter(([key]) => key !== 'type'),
                /** @satisfies {readonly [string, string]} */ (['role', part.role]),
              ]
            : attributes.filter(([key]) => key !== 'type')
        return vueProps(withRole)
      },
      view,
    }
  }
}

export { hostProps, readyComponent, readyComposable }
