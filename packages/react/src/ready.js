/**
 * What every generated React component and hook runs on: a ready widget run from the component's props, its view
 * drawn by React. In generic mode React draws each part as the element the DOM renderer would, with the attributes
 * `attributesOf` gives it, so a server renders what the client hydrates; in headless mode the app draws the parts with
 * its own markup, given each part's props. Either way, once React has committed a view, the DOM package's platform
 * finds each part's element by its id and carries out what the view asks of the page (focus, reveal, popups,
 * announcements), and listens for input on the root part's element.
 *
 * A bound value follows React's convention: `selected` and `onSelectedChange` (the app's), or `defaultSelected` (the
 * component's own). A change told to the app is settled by the props of the next commit, unless the app holds it:
 * `onSelectedChange(value, change)` with `change.wait(promise)` keeps it pending, shown, until the promise settles.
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
import { createElement, Fragment, useEffect, useId, useLayoutEffect, useReducer, useRef, useState } from 'react'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */
/** @import { Platform } from '@pterror/interact-dom/platform' */
/** @import { ReactElement, ReactNode } from 'react' */

/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */

/**
 * What every ready component takes beside its widget's props: its id, which every part's id starts with (by default
 * one from `useId`); the ids it gives its parts drawn once in place of those, by part id (`{ trigger: 'fruit' }`, for
 * a `<label for>` or a reference from outside); the ids of the elements outside it its view refers to, by the names it
 * gives them (its visible `label`); the implementations of the questions that leave the widget, by question name; the drag context it is a container of, as it starts (drag-context.js); its binding tables and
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
 * How a generic component draws the items the host draws: by default, an item's identity as text
 * @typedef {Readonly<{ item?: ((item: ItemId, collection: string) => ReactNode) | undefined }>} ItemProps
 */

/**
 * The app's content for a generic component's slots: the default slot's as its children, each other's as the prop the
 * slot is named
 * @template {string} S
 * @typedef {('default' extends S ? Readonly<{ children?: ReactNode | undefined }> : unknown) &
 *   Readonly<{ [K in Exclude<S, 'default'>]?: ReactNode | undefined }>} SlotProps
 */

/**
 * A part's props for React: its attributes, by React's names where they differ from HTML's
 * @typedef {{ [prop: string]: unknown }} PartProps
 */

/**
 * What the headless hook gives the app: the view, each part's props (spread on the element the app draws it as), and
 * the live region's (spread on an element the app draws after the parts)
 * @typedef {Readonly<{
 *   view: View,
 *   propsOf: (part: Part) => PartProps,
 *   liveRegion: PartProps,
 * }>} Headless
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
 * Runs layout effects where React can (not on a server, where it warns)
 */
const useCommitted = typeof document === 'undefined' ? useEffect : useLayoutEffect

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
 * A CSS declaration's property, as React's style object names it
 * @param {string} property - The property, in CSS
 * @returns {string} Its name in a style object
 */
function styleName(property) {
  return property.startsWith('--') ? property : property.replaceAll(/-[a-z]/gu, (dash) => dash.slice(1).toUpperCase())
}

/**
 * An inline style as React's style object
 * @param {string} style - The declarations, `; `-separated
 * @returns {{ [property: string]: string }} The object
 */
function styleObject(style) {
  /** @type {{ [property: string]: string }} */
  const object = {}
  for (const declaration of style.split('; ')) {
    const colon = declaration.indexOf(': ')
    if (colon > 0) {
      object[styleName(declaration.slice(0, colon))] = declaration.slice(colon + 2)
    }
  }
  return object
}

/**
 * Attributes as React props: by React's names where they aren't HTML's, a boolean attribute as `true`
 * @param {readonly (readonly [string, string])[]} attributes - The attributes
 * @returns {PartProps} The props
 */
function reactProps(attributes) {
  /** @type {PartProps} */
  const props = {}
  for (const [name, value] of attributes) {
    switch (name) {
      case 'tabindex': {
        props['tabIndex'] = Number(value)
        break
      }
      case 'hidden': {
        props['hidden'] = true
        break
      }
      case 'autofocus': {
        props['autoFocus'] = true
        break
      }
      case 'readonly': {
        props['readOnly'] = true
        break
      }
      case 'disabled': {
        props['disabled'] = true
        break
      }
      case 'inputmode': {
        props['inputMode'] = value
        break
      }
      case 'autocomplete': {
        props['autoComplete'] = value
        break
      }
      case 'spellcheck': {
        props['spellCheck'] = value
        break
      }
      case 'contenteditable': {
        // React draws a rich field's runs itself, the platform keeping only its selection
        props['contentEditable'] = value
        props['suppressContentEditableWarning'] = true
        break
      }
      case 'style': {
        props['style'] = styleObject(value)
        break
      }
      default: {
        props[name] = value
      }
    }
  }
  return props
}

/**
 * Runs the ready widget for a component: its view (the one it starts with until it runs, after mounting), its naming,
 * and where the live region is drawn
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {ReadyProps<P, M, I, T>} props - The component's props
 * @returns {Readonly<{
 *   view: View,
 *   naming: Readonly<{ prefix: string, outside: Readonly<{ [name: string]: string }> }>,
 *   live: (element: HTMLElement | null) => void,
 * }>} The view, the naming, and the live region's ref
 */
function useReady(ready, props) {
  const reactId = useId()
  const naming = {
    outside: props.outside ?? {},
    parts: props.partIds,
    prefix: props.id ?? `i${reactId.replaceAll(/[^\w-]/gu, '')}`,
  }
  const [view, setView] = useState(() =>
    ready.first(
      ready.description.widget({ ...ready.description.implementations, ...props.implementations }),
      ready.description.params(props),
    ),
  )
  const [, settleLater] = useReducer((/** @type {number} */ count) => count + 1, 0)
  const latest = useRef(props)
  latest.current = props
  /** @type {{ current: HTMLElement | null }} */
  const live = useRef(null)
  /** @type {{ current: ReturnType<typeof startComponent<ReadyProps<P, M, I, T>, M, A, W, I>> | null }} */
  const running = useRef(null)
  /** @type {{ current: Platform | null }} */
  const platform = useRef(null)
  const prefix = naming.prefix

  useCommitted(() => {
    const region = live.current
    const root =
      region === null
        ? null
        : elementById(
            region.parentElement ?? region,
            idOf(refOf(view.root), { outside: {}, parts: latest.current.partIds, prefix }),
          )
    if (region === null || root === null) {
      return () => {}
    }
    const clock = latest.current.clock ?? PLATFORM_CLOCK
    const drawn = domPlatform({
      input: (input) => {
        if (running.current?.input(input) === true) {
          drawn.effect({ type: 'preventDefault' })
        }
      },
      measure: true,
      messages: { ...ready.description.messages, ...latest.current.messages },
      naming: { outside: latest.current.outside ?? {}, parts: latest.current.partIds, prefix },
      now: clock.now,
      target: root,
    })
    drawn.live(region)
    platform.current = drawn
    running.current = startComponent({
      carry: drawn.effect,
      changed: (prop, value, change) => {
        call(latest.current, `on${capital(prop)}Change`, value, change)
      },
      description: ready.description,
      event: (effect) => {
        if (typeof effect === 'object' && effect !== null && 'type' in effect && typeof effect.type === 'string') {
          call(latest.current, `on${capital(effect.type)}`, effect)
        }
      },
      implementations: latest.current.implementations,
      later: settleLater,
      props: latest.current,
      run: (widget, params, out) =>
        ready.run(widget, params, {
          ...out,
          implementations: latest.current.hostImplementations ?? {},
          mac: onMac(),
          now: clock.now,
          schedule: clock.schedule,
          tables: latest.current.bindings,
        }),
      shared:
        latest.current.dragContext === undefined
          ? null
          : { context: latest.current.dragContext, element: root, hit: drawn.hit },
      values: ready.values,
      view: setView,
    })
    return () => {
      running.current?.stop()
      running.current = null
      drawn.stop()
      platform.current = null
    }
  }, [prefix])

  useCommitted(() => {
    platform.current?.adopt(view)
  }, [view])

  useCommitted(() => {
    running.current?.update(props)
    running.current?.settle(props)
  })

  return {
    live: (element) => {
      live.current = element
    },
    naming,
    view,
  }
}

/**
 * @param {unknown} value - A prop
 * @returns {value is ReactNode} Whether React draws it: a slot's props are typed so
 */
function isNode(value) {
  return value !== undefined
}

/**
 * The live region's props
 * @param {(element: HTMLElement | null) => void} ref - Its ref
 * @returns {PartProps} The props
 */
function liveRegionProps(ref) {
  return { ...reactProps(LIVE_REGION.attributes), ref }
}

/**
 * Makes a ready widget's generic component: React draws the view as the DOM renderer would
 * @template P, M, A, W, I, T
 * @template {string} [S=never]
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {string} displayName - The component's name, for React's tools
 * @param {readonly S[]} [_slots] - The slots its view has, which type its slot props
 * @returns {(props: ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>) => ReactElement}
 *   The component
 */
function readyComponent(ready, displayName, _slots) {
  /**
   * @param {ReadyProps<P, M, I, T> & ItemProps & SlotProps<S>} props - Its props
   * @returns {ReactElement} The widget, drawn
   */
  const Ready = (props) => {
    const { live, naming, view } = useReady(ready, props)
    const anchors = anchorsOf(view)
    /** @type {(item: ItemId, collection: string) => ReactNode} */
    const drawItem = props.item ?? ((item, collection) => itemText(ready.description, props, item, collection))
    /**
     * @param {Part} part - A part
     * @returns {ReactElement} It, and what it holds
     */
    const draw = (part) => {
      const children = childrenOf(part).map((child, at) => {
        if ('part' in child) {
          return draw(child.part)
        }
        if ('text' in child) {
          return createElement(Fragment, { key: `text ${String(at)}` }, child.text)
        }
        if ('lineEnd' in child) {
          return createElement(LINE_END.tag, { key: 'line end' })
        }
        if ('slot' in child) {
          /** @type {unknown} */
          const filled = Reflect.get(props, child.slot === 'default' ? 'children' : child.slot)
          return createElement(
            ITEM_HOLDER.tag,
            { ...reactProps(ITEM_HOLDER.attributes), key: `slot ${child.slot}` },
            isNode(filled) ? filled : null,
          )
        }
        return createElement(
          ITEM_HOLDER.tag,
          {
            ...reactProps(ITEM_HOLDER.attributes),
            key: `item ${child.collection} ${typeof child.item} ${String(child.item)}`,
          },
          drawItem(child.item, child.collection),
        )
      })
      const attributes = reactProps(partAttributes(part, view, anchors, { naming, shadow: false }))
      return createElement(elementFor(part).tag, { ...attributes, key: keyOf(refOf(part)) }, ...children)
    }
    return createElement(Fragment, null, draw(view.root), createElement(LIVE_REGION.tag, liveRegionProps(live)))
  }
  Ready.displayName = displayName
  return Ready
}

/**
 * Makes a ready widget's headless hook: the app draws each part with its own markup, spreading the props the hook gives
 * for it (its role always among them, whatever element the app draws it as), and the live region after the parts
 * @template P, M, A, W, I, T
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @returns {(props: ReadyProps<P, M, I, T>) => Headless} The hook
 */
function readyHook(ready) {
  return (props) => {
    const { live, naming, view } = useReady(ready, props)
    const anchors = anchorsOf(view)
    return {
      liveRegion: liveRegionProps(live),
      propsOf: (part) => {
        const attributes = partAttributes(part, view, anchors, { naming, shadow: false })
        const withRole =
          part.role !== null && !attributes.some(([name]) => name === 'role')
            ? [
                ...attributes.filter(([name]) => name !== 'type'),
                /** @satisfies {readonly [string, string]} */ (['role', part.role]),
              ]
            : attributes.filter(([name]) => name !== 'type')
        return reactProps(withRole)
      },
      view,
    }
  }
}

export { readyComponent, readyHook }
