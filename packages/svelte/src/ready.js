/**
 * What every generated Svelte component and headless store runs on, in both syntaxes (runes for Svelte 5, the legacy
 * syntax for Svelte 3 and 4): a ready widget run from the component's props, its view drawn by Svelte. The view is a
 * store, so a component of either syntax, and an app's own markup in headless mode, draws it the same way: in generic
 * mode Svelte draws each part as the element the DOM renderer would, with the attributes `attributesOf` gives it, so a
 * server renders what the client hydrates; in headless mode the app draws the parts with its own markup, given each
 * part's attributes. Either way, once Svelte has drawn a view, the DOM package's platform finds each part's element by
 * its id and carries out what the view asks of the page (focus, reveal, popups, announcements), and listens for input
 * on the root part's element. The platform starts when the live region is drawn: it is the `live` action's element.
 *
 * A bound value follows Svelte's convention: the bindable prop (`bind:selected`), which each change is written to,
 * and `onSelectedChange`, told each change; a value the app neither passes nor binds is the component's own, starting
 * from `defaultSelected`. A change written to the app's value is settled by the props once Svelte next updates.
 * `onSelectedChange(value, change)` can hold a change instead (`change.wait(promise)`): it is written, and settled,
 * once the promise fulfills, and refused if it rejects.
 */

import { ITEM_HOLDER, LIVE_REGION, anchorsOf, elementFor, idOf, keyOf, refOf } from '@pterror/interact-dom/attributes'
import { itemText, startComponent, writeWhenTaken } from '@pterror/interact-dom/component'
import { onMac } from '@pterror/interact-dom/input'
import { domPlatform, elementById, partAttributes } from '@pterror/interact-dom/platform'
import { onDestroy, tick } from 'svelte'
import { writable } from 'svelte/store'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Child, Naming } from '@pterror/interact-dom/attributes' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */
/** @import { Platform } from '@pterror/interact-dom/platform' */
/** @import { Readable } from 'svelte/store' */

/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */

/**
 * What every ready component takes beside its widget's props: its id, which every part's id starts with (by default
 * one Svelte makes); the ids it gives
 * its parts drawn once in place of those, by part id (`{ trigger: 'fruit' }`, for a `<label for>` or a reference from
 * outside); the ids of the elements outside it its view refers to, by the names it gives them (its visible
 * `label`); the implementations of the questions that leave the widget, by question name; the drag context it is a container of, as it starts (drag-context.js); its binding tables and
 * its messages, in place of the ready ones; and the platform's clock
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
 * The props of a ready widget's component
 * @template R
 * @typedef {R extends Ready<infer P, infer M, infer _A, infer _W, infer I, infer T> ? ReadyProps<P, M, I, T> : never}
 *   PropsOf
 */

/**
 * A part's attributes for Svelte: each attribute's value, `true` for one that is there with no value
 * @typedef {{ [attribute: string]: string | true }} PartAttributes
 */

/**
 * A view as Svelte draws it: the view, and each part's attributes in it
 * @typedef {Readonly<{ view: View, attributesOf: (part: Part) => PartAttributes, label: (item: ItemId, collection: string) => string }>} Drawn
 */

/**
 * The live region's action: the platform starts when its element is drawn, and stops when it goes
 * @typedef {(element: HTMLElement) => Readonly<{ destroy: () => void }>} LiveAction
 */

/**
 * A ready widget run for a component: the view as drawn (a store), the live region's action, new props from the app,
 * and letting it go once the component is destroyed
 * @template P
 * @typedef {Readonly<{
 *   drawn: Readable<Drawn>,
 *   live: LiveAction,
 *   update: (props: P) => void,
 *   destroy: () => void,
 * }>} ReadyRun
 */

/**
 * What the headless store gives the app: the view as drawn, which the app draws each part of with its own markup,
 * spreading `attributesOf(part)` on it (its role always among them), and the live region's attributes, spread on an
 * element the app draws after the parts with the `live` action on it; new props from the app, as it updates them
 * @template P
 * @typedef {Readable<Drawn> & Readonly<{ liveRegion: PartAttributes, live: LiveAction, setProps: (props: P) => void }>}
 *   Headless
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
 * The prefixes components running now hold, by number: each takes the least one free, so a server's render (whose
 * components are all destroyed when it ends) and the hydration of what it drew, the first components a page makes,
 * count alike
 * @type {Set<number>}
 */
const held = new Set()

/**
 * Takes the least prefix no running component holds
 * @returns {Readonly<{ prefix: string, release: () => void }>} It, and letting it go
 */
function claim() {
  let number = 1
  while (held.has(number)) {
    number += 1
  }
  held.add(number)
  return {
    prefix: `s${String(number)}`,
    release: () => {
      held.delete(number)
    },
  }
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
 * @param {unknown} props - The props
 * @param {string} name - The callback's prop
 * @param {readonly unknown[]} told - What it is given
 * @returns {void}
 */
function call(props, name, ...told) {
  /** @type {unknown} */
  const heard = typeof props === 'object' && props !== null ? Reflect.get(props, name) : undefined
  if (isCallback(heard)) {
    heard(...told)
  }
}

/**
 * Attributes as Svelte spreads them: a boolean attribute (`hidden`, `autofocus`) as `true`, which both syntaxes
 * write as the attribute (Svelte 4 sets the property a string names, and the empty string turns it off)
 * @param {readonly (readonly [string, string])[]} attributes - The attributes
 * @returns {PartAttributes} The record
 */
function svelteAttributes(attributes) {
  /** @type {PartAttributes} */
  const record = {}
  for (const [name, value] of attributes) {
    record[name] = BOOLEAN_ATTRIBUTES.has(name) ? true : value
  }
  return record
}

/** The boolean attributes, as svelteAttributes writes them */
const BOOLEAN_ATTRIBUTES = new Set(['autofocus', 'disabled', 'hidden', 'readonly'])

/** The live region's attributes */
const LIVE_ATTRIBUTES = svelteAttributes(LIVE_REGION.attributes)

/** The attributes of the element that holds the host's drawing of an item */
const ITEM_ATTRIBUTES = svelteAttributes(ITEM_HOLDER.attributes)

/**
 * A child of a part's element, as a keyed each block keys it
 * @param {Child} child - The child
 * @param {number} at - Where it is among its part's children
 * @returns {string} Its key
 */
function childKey(child, at) {
  if ('part' in child) {
    return keyOf(refOf(child.part))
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
  return `item ${child.collection} ${typeof child.item} ${String(child.item)}`
}

/**
 * The element a part is drawn as in generic mode
 * @param {Part} part - The part
 * @returns {string} Its tag
 */
function tagOf(part) {
  return elementFor(part).tag
}

/**
 * An id Svelte makes as an id prefix: only the characters an id prefix keeps
 * @param {string} id - The id
 * @returns {string} The prefix
 */
function prefixOf(id) {
  return `i${id.replaceAll(/[^\w-]/gu, '')}`
}

/**
 * A view as Svelte draws it
 * @param {View} view - The view
 * @param {Naming} naming - The naming
 * @param {boolean} headless - Whether the app draws the parts (so each part's role is always among its attributes,
 *   and a button's `type` never is)
 * @param {(item: ItemId, collection: string) => string} label - The text an item of a collection is drawn as when the app draws none
 * @returns {Drawn} The view, its parts' attributes, and its items' texts
 */
function drawnOf(view, naming, headless, label) {
  const anchors = anchorsOf(view)
  return {
    label,
    attributesOf: (part) => {
      const attributes = partAttributes(part, view, anchors, { naming, shadow: false })
      if (!headless) {
        return svelteAttributes(attributes)
      }
      const own = attributes.filter(([name]) => name !== 'type')
      return svelteAttributes(
        part.role !== null && !attributes.some(([name]) => name === 'role')
          ? [...own, /** @satisfies {readonly [string, string]} */ (['role', part.role])]
          : own,
      )
    },
    view,
  }
}

/**
 * Runs a ready widget for a component: its view, the first until the live region is drawn and the widget starts, as
 * a store; the platform once the live region is drawn; the app told each change to a bound value, and the change
 * written to the bindable prop
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {Readonly<{
 *   props: () => ReadyProps<P, M, I, T>,
 *   prefix: string | undefined,
 *   write: (prop: string, value: unknown) => void,
 *   headless: boolean,
 * }>} options - The component's props now; the id prefix Svelte made, if it makes one (otherwise the least free one
 *   is taken); writing a bound value's bindable prop; and whether the app draws the parts
 * @returns {ReadyRun<ReadyProps<P, M, I, T>>} It
 */
function readyRun(ready, options) {
  const first = options.props()
  const claimed = first.id === undefined && options.prefix === undefined ? claim() : null
  /** @type {Naming} */
  const naming = {
    outside: first.outside ?? {},
    parts: first.partIds,
    prefix: first.id ?? options.prefix ?? claimed?.prefix ?? '',
  }
  let shown = ready.first(
    ready.description.widget({ ...ready.description.implementations, ...first.implementations }),
    ready.description.params(first),
  )
  /**
   * @param {ItemId} item - An item
   * @param {string} collection - Its collection
   * @returns {string} The text it is drawn as when the app draws none
   */
  const label = (item, collection) => itemText(ready.description, options.props(), item, collection)
  const drawn = writable(drawnOf(shown, naming, options.headless, label))
  /** @type {ReturnType<typeof startComponent<ReadyProps<P, M, I, T>, M, A, W, I>> | null} */
  let running = null
  /** @type {Platform | null} */
  let platform = null
  let adopting = false
  /**
   * The platform adopts the view Svelte draws, once it has drawn it
   * @returns {Promise<void>} When it has
   */
  const adoptLater = async () => {
    await tick()
    adopting = false
    platform?.adopt(shown)
  }
  /**
   * The bound values settled by the props, once Svelte has updated
   * @returns {Promise<void>} When they are
   */
  const settleOnUpdate = async () => {
    await tick()
    running?.settle(options.props())
  }
  /**
   * @param {View} view - A view the widget made: Svelte draws it, and the platform adopts what it drew. The platform
   *   is drawing from here until it adopts: Svelte focuses an element it makes `autofocus` as it makes it, before the
   *   platform knows the element's part, and focus moved meanwhile is told once the parts are known
   */
  const show = (view) => {
    shown = view
    if (!adopting) {
      platform?.begin()
    }
    drawn.set(drawnOf(view, naming, options.headless, label))
    if (!adopting) {
      adopting = true
      void adoptLater()
    }
  }
  const settleLater = () => {
    void settleOnUpdate()
  }
  /** @type {LiveAction} */
  const live = (region) => {
    const props = options.props()
    const root = elementById(region.parentElement ?? region, idOf(refOf(shown.root), naming))
    if (root === null) {
      return { destroy: () => {} }
    }
    const clock = props.clock ?? PLATFORM_CLOCK
    const at = domPlatform({
      input: (input) => {
        if (running?.input(input) === true) {
          at.effect({ type: 'preventDefault' })
        }
      },
      measure: true,
      messages: { ...ready.description.messages, ...props.messages },
      naming,
      now: clock.now,
      target: root,
    })
    at.live(region)
    platform = at
    const drawing = shown
    running = startComponent({
      carry: at.effect,
      changed: (prop, value, change) => {
        const handed = writeWhenTaken(change, () => {
          options.write(prop, value)
        })
        call(options.props(), `on${capital(prop)}Change`, value, handed.change)
        if (!handed.held()) {
          options.write(prop, value)
        }
      },
      description: ready.description,
      event: (effect) => {
        if (typeof effect === 'object' && effect !== null && 'type' in effect && typeof effect.type === 'string') {
          call(options.props(), `on${capital(effect.type)}`, effect)
        }
      },
      implementations: props.implementations,
      later: settleLater,
      props,
      run: (widget, params, out) =>
        ready.run(widget, params, {
          ...out,
          implementations: options.props().hostImplementations ?? {},
          mac: onMac(),
          now: clock.now,
          schedule: clock.schedule,
          tables: options.props().bindings,
        }),
      shared: props.dragContext === undefined ? null : { context: props.dragContext, element: root, hit: at.hit },
      values: ready.values,
      view: show,
    })
    at.adopt(drawing)
    return {
      destroy: () => {
        running?.stop()
        running = null
        at.stop()
        platform = null
      },
    }
  }
  return {
    destroy: () => {
      claimed?.release()
    },
    drawn: { subscribe: drawn.subscribe },
    live,
    update: (props) => {
      running?.update(props)
      running?.settle(props)
    },
  }
}

/**
 * Makes a ready widget's headless store, for the app to draw each part with its own markup. It is made while a
 * component is initialized (it lets its id go when that component is destroyed)
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: ReadyProps<P, M, I, T>) => Headless<ReadyProps<P, M, I, T>>} Making the store, from the first props
 */
function readyHeadless(ready) {
  return (props) => {
    let now = props
    const run = readyRun(ready, { headless: true, prefix: undefined, props: () => now, write: () => {} })
    onDestroy(run.destroy)
    return {
      live: run.live,
      liveRegion: LIVE_ATTRIBUTES,
      setProps: (next) => {
        now = next
        run.update(next)
      },
      subscribe: run.drawn.subscribe,
    }
  }
}

export { ITEM_ATTRIBUTES, LIVE_ATTRIBUTES, childKey, prefixOf, readyHeadless, readyRun, tagOf }
