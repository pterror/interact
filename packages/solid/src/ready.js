/**
 * What every generated Solid component and primitive runs on, for either major version (given its adapter): a ready
 * widget run from the component's props, its view a signal. In generic mode Solid draws each part as the element the
 * DOM renderer would, with the attributes `attributesOf` gives it, once per part by identity, so a server renders what
 * the client hydrates and a step changes only what it changed; in headless mode the app draws the parts with its own
 * markup, given each part's props, which follow that part as the view changes. Either way, once Solid has drawn a
 * view, the DOM package's platform finds each part's element by its id and carries out what the view asks of the page
 * (focus, reveal, popups, announcements), and listens for input on the root part's element.
 *
 * A bound value follows Solid's convention: `selected` and `onSelectedChange` (the app's), or `defaultSelected` (the
 * component's own). A change told to the app is settled against the props once Solid has applied what the app did
 * about it: when the props next change, or, if the app changes nothing, a microtask after Solid's next update;
 * unless the app holds it: `onSelectedChange(value, change)` with `change.wait(promise)` keeps it pending, shown,
 * until the promise settles.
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
import { itemText, sameData, startComponent } from '@pterror/interact-dom/component'
import { onMac } from '@pterror/interact-dom/input'
import { domPlatform, elementById, partAttributes } from '@pterror/interact-dom/platform'
import { createUniqueId, untrack } from 'solid-js'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Naming } from '@pterror/interact-dom/attributes' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */
/** @import { Platform } from '@pterror/interact-dom/platform' */
/** @import { Accessor } from 'solid-js' */
/** @import { Adapter, Props, SolidElement } from './adapter.js' */

/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */

/**
 * What every ready component takes beside its widget's props: its id, which every part's id starts with (by default
 * one from `createUniqueId`, which a server and the client it hydrates agree on); the ids it gives
 * its parts drawn once in place of those, by part id (`{ trigger: 'fruit' }`, for a `<label for>` or a reference from
 * outside); the ids of the elements outside it
 * its view refers to, by the names it gives them (its visible `label`); the implementations of the questions that
 * leave the widget, by question name; its binding tables and its messages, in place of the ready ones; and the
 * platform's clock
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
 * How a generic component draws the items the host draws: by default, an item's identity as text
 * @typedef {Readonly<{ item?: ((item: ItemId, collection: string) => SolidElement) | undefined }>} ItemProps
 */

/**
 * The app's content for a generic component's slots: the default slot's as its children, each other's as the prop the
 * slot is named
 * @template {string} S
 * @typedef {('default' extends S ? Readonly<{ children?: SolidElement | undefined }> : unknown) &
 *   Readonly<{ [K in Exclude<S, 'default'>]?: SolidElement | undefined }>} SlotProps
 */

/**
 * What the headless primitive gives the app: the view; each part's props (spread on the element the app draws it as),
 * which follow the part with its identity as the view changes; and the live region's (spread on an element the app
 * draws after the parts)
 * @typedef {Readonly<{
 *   view: Accessor<View>,
 *   propsOf: (part: Part) => Props,
 *   liveRegion: Props,
 * }>} Headless
 */

/**
 * A part as drawn by identity: the part as it is now, the keys of what its element holds, and each of those by key
 * @typedef {Readonly<{
 *   part: Part,
 *   entries: readonly string[],
 *   content: ReadonlyMap<string, ReturnType<typeof childrenOf>[number]>,
 * }>} Flat
 */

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
 * Calls a callback prop, if it is given
 * @param {object} props - The props
 * @param {string} name - The callback's prop
 * @param {readonly unknown[]} told - What it is given
 * @returns {void}
 */
function call(props, name, ...told) {
  /** @type {unknown} */
  const heard = Reflect.get(props, name)
  if (isCallback(heard)) {
    heard(...told)
  }
}

/**
 * The key of one of a part's children, unique among them: a part's by its identity, an item's by its collection and
 * identity, a text's by its place, a slot's by its name
 * @param {ReturnType<typeof childrenOf>[number]} child - The child
 * @param {number} at - Its place
 * @returns {string} The key
 */
function entryOf(child, at) {
  if ('part' in child) {
    return `part ${keyOf(refOf(child.part))}`
  }
  if ('text' in child) {
    return `text ${String(at)}`
  }
  if ('slot' in child) {
    return `slot ${child.slot}`
  }
  if ('lineEnd' in child) {
    return 'line end'
  }
  return `item ${child.collection} ${keyOf({ item: child.item, part: '' })}`
}

/**
 * @param {unknown} value - A prop
 * @returns {value is SolidElement} Whether Solid draws it: a slot's props are typed so
 */
function isElement(value) {
  return value !== undefined
}

/**
 * Every part of a view, by key
 * @param {View} view - The view
 * @returns {ReadonlyMap<string, Flat>} Each part, with what its element holds
 */
function flatten(view) {
  /** @type {Map<string, Flat>} */
  const parts = new Map()
  /** @type {Part[]} */
  const pending = [view.root]
  for (let part = pending.pop(); part !== undefined; part = pending.pop()) {
    const children = childrenOf(part)
    const entries = children.map((child, at) => entryOf(child, at))
    parts.set(keyOf(refOf(part)), {
      content: new Map(children.map((child, at) => [entries[at] ?? '', child])),
      entries,
      part,
    })
    for (const child of children) {
      if ('part' in child) {
        pending.push(child.part)
      }
    }
  }
  return parts
}

/**
 * Runs the ready widget for a component: its view (the one it starts with, until it runs once drawn), the naming, and
 * where the live region is drawn. Its bound values are settled against the props a microtask after Solid has applied a
 * change to them, or the update after a change was told to the app, so the widget is never told while it is taking a
 * step
 * @template P, M, A, W, I, T
 * @param {Adapter} solid - The version's adapter
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {ReadyProps<P, M, I, T>} props - The component's props
 * @returns {Readonly<{
 *   view: Accessor<View>,
 *   naming: Accessor<Naming>,
 *   live: (element: HTMLElement) => void,
 * }>} The view, the naming, and the live region's ref
 */
function runReady(solid, ready, props) {
  const { description } = ready
  const prefix = untrack(() => props.id) ?? `i${createUniqueId().replaceAll(/[^\w-]/gu, '')}`
  /** @returns {Naming} The naming, as the props give it now */
  const naming = () => ({ outside: props.outside ?? {}, parts: props.partIds, prefix })
  const [view, setView] = solid.signal(
    untrack(() =>
      ready.first(
        description.widget({ ...description.implementations, ...props.implementations }),
        description.params(props),
      ),
    ),
  )
  /** @type {HTMLElement | undefined} */
  let region = undefined
  /** @type {ReturnType<typeof startComponent<ReadyProps<P, M, I, T>, M, A, W, I>> | undefined} */
  let running = undefined
  /** @type {Platform | undefined} */
  let platform = undefined
  let told = 0
  const [tellings, setTellings] = solid.signal(told)
  let settling = false

  /** @returns {void} */
  const settleSoon = () => {
    if (settling) {
      return
    }
    settling = true
    queueMicrotask(() => {
      settling = false
      running?.update(props)
      running?.settle(props)
    })
  }

  // Made on a server too, where none runs: Solid 2 keys hydration by the computations made before each element
  solid.effect(
    () => {
      tellings()
      return Object.keys(props).map((key) => Reflect.get(props, key))
    },
    settleSoon,
    true,
  )
  solid.effect(
    view,
    (next) => {
      platform?.adopt(next)
    },
    true,
  )
  solid.settled(() => {
    const live = region
    const root =
      live === undefined
        ? null
        : elementById(live.parentElement ?? live, idOf(refOf(untrack(view).root), untrack(naming)))
    if (live === undefined || root === null) {
      return undefined
    }
    const clock = props.clock ?? PLATFORM_CLOCK
    const drawn = domPlatform({
      input: (input) => {
        if (running?.input(input) === true) {
          drawn.effect({ type: 'preventDefault' })
        }
      },
      measure: true,
      messages: { ...description.messages, ...props.messages },
      naming: untrack(naming),
      now: clock.now,
      target: root,
    })
    drawn.live(live)
    platform = drawn
    running = startComponent({
      carry: drawn.effect,
      changed: (prop, value, change) => {
        call(props, `on${capital(prop)}Change`, value, change)
      },
      description,
      event: (effect) => {
        if (typeof effect === 'object' && effect !== null && 'type' in effect && typeof effect.type === 'string') {
          call(props, `on${capital(effect.type)}`, effect)
        }
      },
      implementations: props.implementations,
      later: () => {
        told += 1
        setTellings(told)
      },
      props,
      run: (widget, params, out) =>
        ready.run(widget, params, {
          ...out,
          implementations: props.hostImplementations ?? {},
          mac: onMac(),
          now: clock.now,
          schedule: clock.schedule,
          tables: props.bindings,
        }),
      shared: props.dragContext === undefined ? null : { context: props.dragContext, element: root, hit: drawn.hit },
      values: ready.values,
      view: setView,
    })
    // Once the component runs: the first draw reports focus already in the elements, which it would not hear before
    drawn.adopt(untrack(view))
    return () => {
      running?.stop()
      running = undefined
      drawn.stop()
      platform = undefined
    }
  })

  return {
    live: (element) => {
      region = element
    },
    naming,
    view,
  }
}

/**
 * The live region, drawn after the parts
 * @param {Adapter} solid - The version's adapter
 * @param {(element: HTMLElement) => void} ref - Its ref
 * @returns {Props} Its props
 */
function liveRegionProps(solid, ref) {
  return { ...solid.attributes(LIVE_REGION.attributes), ref }
}

/**
 * Makes a ready widget's generic component: Solid draws the view as the DOM renderer would, each part once by identity
 * @template P, M, A, W, I, T
 * @template {string} [S=never]
 * @param {Adapter} solid - The version's adapter
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {readonly S[]} [_slots] - The slots its view has, which type its slot props
 * @returns {(props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => SolidElement} The component
 */
function readyComponent(solid, ready, _slots) {
  return (props) => {
    const { live, naming, view } = runReady(solid, ready, props)
    const parts = solid.memo(
      () => flatten(view()),
      () => false,
    )
    const anchors = solid.memo(
      () => anchorsOf(view()),
      () => false,
    )

    /**
     * Draws a part: made once, its attributes updated when they change, its contents a keyed list
     * @param {string} key - The part's key
     * @returns {SolidElement} Its element
     */
    const draw = (key) => {
      const first = untrack(parts).get(key)
      if (first === undefined) {
        throw new TypeError(`No part ${key}`)
      }
      let last = first
      // A part keeps its last state while the list that holds it lets it go
      const now = solid.memo(
        () => {
          last = parts().get(key) ?? last
          return last
        },
        (one, other) => one === other,
      )
      const attributes = solid.memo(
        () => solid.attributes(partAttributes(now().part, view(), anchors(), { naming: naming(), shadow: false })),
        sameData,
      )
      const entries = solid.memo(() => now().entries, sameData)
      const children = solid.contents(entries, (entry) => drawEntry(now, entry))
      return solid.element(elementFor(first.part).tag, attributes, {
        get children() {
          return children().map((child) => (typeof child === 'function' ? child() : child))
        },
      })
    }

    /**
     * Draws one of a part's children
     * @param {Accessor<Flat>} holder - The part, as it is now
     * @param {string} entry - The child's key
     * @returns {SolidElement | (() => string)} Its element, or its text as it is now
     */
    const drawEntry = (holder, entry) => {
      const child = untrack(holder).content.get(entry)
      if (child === undefined || 'text' in child) {
        return () => {
          const now = holder().content.get(entry)
          return now !== undefined && 'text' in now ? now.text : ''
        }
      }
      if ('part' in child) {
        return draw(keyOf(refOf(child.part)))
      }
      if ('lineEnd' in child) {
        return solid.element(LINE_END.tag, solid.attributes(LINE_END.attributes))
      }
      if ('slot' in child) {
        const prop = child.slot === 'default' ? 'children' : child.slot
        return solid.element(ITEM_HOLDER.tag, solid.attributes(ITEM_HOLDER.attributes), {
          get children() {
            /** @type {unknown} */
            const filled = Reflect.get(props, prop)
            return isElement(filled) ? filled : undefined
          },
        })
      }
      return solid.element(ITEM_HOLDER.tag, solid.attributes(ITEM_HOLDER.attributes), {
        get children() {
          return props.item === undefined
            ? itemText(ready.description, props, child.item, child.collection)
            : props.item(child.item, child.collection)
        },
      })
    }

    return [draw(keyOf(refOf(untrack(view).root))), solid.element(LIVE_REGION.tag, liveRegionProps(solid, live))]
  }
}

/**
 * Makes a ready widget's headless primitive: the app draws each part with its own markup, spreading the props the
 * primitive gives for it (its role always among them, whatever element the app draws it as), and the live region after
 * the parts
 * @template P, M, A, W, I, T
 * @param {Adapter} solid - The version's adapter
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: ReadyProps<P, M, I, T>) => Headless} The primitive
 */
function readyPrimitive(solid, ready) {
  return (props) => {
    const { live, naming, view } = runReady(solid, ready, props)
    const parts = solid.memo(
      () => flatten(view()),
      () => false,
    )
    const anchors = solid.memo(
      () => anchorsOf(view()),
      () => false,
    )
    return {
      liveRegion: liveRegionProps(solid, live),
      propsOf: (part) => {
        const key = keyOf(refOf(part))
        let last = part
        return solid.merge(() => {
          last = parts().get(key)?.part ?? last
          const attributes = partAttributes(last, view(), anchors(), { naming: naming(), shadow: false })
          const role = last.role
          return solid.attributes([
            ...attributes.filter(([name]) => name !== 'type'),
            ...(role !== null && !attributes.some(([name]) => name === 'role')
              ? [/** @satisfies {readonly [string, string]} */ (['role', role])]
              : []),
          ])
        })
      },
      view,
    }
  }
}

export { readyComponent, readyPrimitive }
