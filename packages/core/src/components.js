/**
 * What every framework's generated components share: a widget described for a component, the widget's props that a
 * component's props give, and where an effect that reaches the app goes. A component passes some of the widget's props
 * through as they are, binds one value (the prop a `change` effect from the widget itself is about), turns the
 * widget's other own effects into events, and may take another component's props inside one of the widget's props (a
 * dialog's `content`). Which framework names each of these is the framework's: this works on the widget's names.
 */

import { isRecord } from './compose.js'
import { arraySource } from './host.js'

/** @import { AnyGenerated, Out } from './compose.js' */
/** @import { Data, Key, Path } from './contract.js' */
/** @import { Source } from './host.js' */
/** @import { Naming, PageOptions } from './web.js' */
/** @import { Messages } from './messages.js' */

/**
 * The value a component binds: the widget's prop, whether the widget takes it as `{ value }` (with `null` for none
 * given: the select's `value`) or as it is (the dialog's `open`), the value before any is given or chosen, and what it
 * holds as an attribute can give it (a key as text)
 * @typedef {Readonly<{ prop: string, wrapped: boolean, empty: Data, kind: 'string' | 'number' | 'boolean' | 'other' }>} Bound
 */

/**
 * A widget as a component runs it (its generated in-place code): its props passed through, its bound value, the types of its own effects that are
 * the app's, the widget props that take another component's props (by that component's description), and the props
 * that name a collection, which the component can be given the items of instead (`items` for `source`)
 * @typedef {Readonly<{
 *   widget: AnyGenerated,
 *   props: readonly string[],
 *   sources: readonly string[],
 *   value: Bound | null,
 *   events: readonly string[],
 *   inside: Readonly<{ [prop: string]: Description }>,
 * }>} Description
 */

/**
 * A component's props in the widget's names: each prop passed through, the bound value as it shows now (the app's,
 * or the component's own), and the props of each component inside
 * @typedef {Readonly<{ [prop: string]: unknown }>} ResolvedProps
 */

/**
 * Where an effect that reached the app goes: the component it is for (the props it is inside, from the outermost),
 * and either the bound value it changes (with the change's id) or the event it is
 * @typedef {Readonly<{ inside: readonly string[], change: Readonly<{ value: unknown, id: number }> }>
 *   | Readonly<{ inside: readonly string[], event: string, effect: Readonly<{ [field: string]: unknown }> }>} Routed
 */

/**
 * A framework's props as a record
 * @typedef {Readonly<{ [prop: string]: unknown }>} Props
 */

/**
 * The names a framework gives a bound value's props: the value's, and the one holding where the component's own value
 * starts (React's `value` and `defaultValue`; Vue's `modelValue` and `defaultValue`)
 * @typedef {Readonly<{ value: (prop: string) => string, initial: (prop: string) => string }>} Names
 */

/**
 * The values a component holds for bound values the app doesn't give: its own, and those of the components inside
 * @typedef {Readonly<{ value: unknown, inside: Readonly<{ [prop: string]: Uncontrolled }> }>} Uncontrolled
 */

/**
 * An element outside a component that its widget refers to, as an app gives it: its id (which a server draws), the
 * element, or what holds it (a React ref's `current`, a Vue ref's `value`, a function giving it)
 * @typedef {string | Element | Readonly<{ current: Element | null }> | Readonly<{ value: Element | null }>
 *   | (() => Element | null) | null | undefined} OutsideRef
 */

/**
 * The ids of the elements outside a component given by id, by name, for its naming
 * @param {Readonly<{ [name: string]: OutsideRef }> | undefined} outside - The elements outside, by name
 * @returns {Readonly<{ [name: string]: string }> | undefined} Their ids, or none if none is given by id
 */
function outsideIds(outside) {
  /** @type {{ [name: string]: string }} */
  const ids = {}
  for (const [name, one] of Object.entries(outside ?? {})) {
    if (typeof one === 'string') {
      ids[name] = one
    }
  }
  return Object.keys(ids).length === 0 ? undefined : ids
}

/**
 * An element outside a component given as an element, or by what holds it, as it is now
 * @param {Readonly<{ [name: string]: unknown }> | undefined} outside - The elements outside, by name
 * @param {string} name - Which
 * @returns {Element | null} The element, or `null` for one given by id or not at all
 */
function outsideElement(outside, name) {
  const one = outside?.[name]
  /** @type {unknown} */
  const held =
    typeof one === 'function'
      ? Reflect.apply(one, undefined, [])
      : isRecord(one) && !(one instanceof Element)
        ? (one['current'] ?? one['value'])
        : one
  return held instanceof Element ? held : null
}

/**
 * What a component takes beside its widget's props, in every framework: how an item is named in announcements (by
 * default its text, for items given), how ids are made, the sources the widget asks about, the messages announcements
 * use, key rebinding, and the elements outside it the widget refers to, by the names it gives them
 * @typedef {Readonly<{
 *   itemName?: ((key: Key) => string) | undefined,
 *   naming?: Naming | undefined,
 *   sources?: Readonly<{ [name: string]: Source }> | undefined,
 *   translate?: ((input: Readonly<{ [field: string]: unknown }>) => Readonly<{ [field: string]: unknown }> | null) | undefined,
 *   messages?: Messages | undefined,
 *   outside?: Readonly<{ [name: string]: OutsideRef }> | undefined,
 * }>} HostProps
 */

/**
 * The page's options from a component's host props: its naming (the app's, or the framework's) with the ids of the
 * elements outside given by id, the elements outside given otherwise as they are when the page looks, the app's
 * sources and those made from items given, and the rest as given
 * @param {HostProps} props - The component's props
 * @param {Naming} framework - The naming the framework makes, from its ids
 * @param {() => HostProps} latest - The component's props as they are now
 * @param {Readonly<{ [name: string]: Source }>} made - The sources made from items given
 * @returns {Omit<PageOptions, 'widget' | 'props' | 'effect'> & Readonly<{ naming: Naming }>} The options
 */
function hostOptions(props, framework, latest, made = {}) {
  const { translate, messages } = props
  const naming = props.naming ?? framework
  const ids = outsideIds(props.outside)
  const [first] = Object.values(made)
  const name = props.itemName ?? first?.text
  const sources = Object.keys(made).length === 0 ? props.sources : { ...props.sources, ...made }
  return {
    naming: ids === undefined ? naming : { ...naming, outside: { ...naming.outside, ...ids } },
    outside: (named) => outsideElement(latest().outside, named),
    ...(name === undefined ? {} : { name }),
    ...(sources === undefined ? {} : { sources }),
    ...(translate === undefined ? {} : { translate }),
    ...(messages === undefined ? {} : { messages }),
  }
}

/**
 * An item given to a component in place of a source: its key, its key and text, or text that is its key
 * @typedef {Key | Readonly<{ key: Key, text: string }>} Item
 */

/**
 * A component's props `P` with each prop in `S` naming a collection made optional, and a prop taking the collection's
 * items in its place (`items` for `source`)
 * @template P
 * @template {string} S
 * @typedef {Omit<P, S> & { readonly [K in S & keyof P]?: P[K] } & {
 *   readonly [K in S as K extends 'source' ? 'items' : `${K}Items`]?: readonly Item[]
 * }} Sourced
 */

/**
 * The prop a component takes the items of a collection by, for the widget prop naming it
 * @param {string} prop - The widget's prop (`source`)
 * @returns {string} The component's prop (`items`)
 */
function itemsProp(prop) {
  return prop === 'source' ? 'items' : `${prop}Items`
}

/**
 * Each item's key and text
 * @param {readonly unknown[]} items - The items
 * @returns {Readonly<{ keys: Key[], texts: Map<Key, string> }>} The keys in order, and the texts
 */
function parseItems(items) {
  /** @type {Key[]} */
  const keys = []
  /** @type {Map<Key, string>} */
  const texts = new Map()
  for (const item of items) {
    const key = isRecord(item) ? item['key'] : item
    if (typeof key === 'string' || typeof key === 'number') {
      keys.push(key)
      texts.set(key, isRecord(item) && typeof item['text'] === 'string' ? item['text'] : String(key))
    }
  }
  return { keys, texts }
}

/**
 * The sources a component makes from the items it is given in place of a collection's name, one per prop for its life:
 * `read` gives its props with each such prop naming the source made for it, and those sources; the items given since
 * are put in each source by `apply`, which tells what asked about it, so a framework calls it once it has drawn
 * @returns {Readonly<{
 *   read: (description: Description, props: Props) => Readonly<{ props: Props, sources: Readonly<{ [name: string]: ReturnType<typeof arraySource> }> }>,
 *   apply: () => void,
 * }>} The sources
 */
function itemSources() {
  /** @type {Map<string, { source: ReturnType<typeof arraySource>, items: readonly unknown[], texts: Map<Key, string> }>} */
  const made = new Map()
  /** @type {Map<string, readonly unknown[]>} */
  const waiting = new Map()
  /**
   * Makes the source for a prop, holding the items it is given first
   * @param {string} name - The source's name
   * @param {readonly unknown[]} items - The items
   * @returns {{ source: ReturnType<typeof arraySource>, items: readonly unknown[], texts: Map<Key, string> }} It
   */
  const make = (name, items) => {
    const { keys, texts } = parseItems(items)
    /** @type {{ source: ReturnType<typeof arraySource>, items: readonly unknown[], texts: Map<Key, string> }} */
    const held = { items, source: arraySource(keys, (key) => held.texts.get(key) ?? String(key)), texts }
    made.set(name, held)
    return held
  }

  /**
   * A component's props with its sources made, and those inside it
   * @param {Description} description - Its widget
   * @param {Props} props - Its props
   * @param {readonly string[]} inside - Where it is, by the props it is inside
   * @returns {Readonly<{ props: Props, sources: Readonly<{ [name: string]: ReturnType<typeof arraySource> }> }>} Its
   *   props, and the sources made for it and those inside it
   */
  const visit = (description, props, inside) => {
    /** @type {{ [prop: string]: unknown }} */
    const given = { ...props }
    /** @type {{ [name: string]: ReturnType<typeof arraySource> }} */
    const sources = {}
    for (const prop of description.sources) {
      const items = props[itemsProp(prop)]
      if (Array.isArray(items) && props[prop] === undefined) {
        const name = `items:${[...inside, prop].join('/')}`
        const held = made.get(name) ?? make(name, items)
        if (held.items !== items) {
          waiting.set(name, items)
        }
        given[prop] = name
        sources[name] = held.source
      }
    }
    for (const [name, inner] of Object.entries(description.inside)) {
      const visited = visit(inner, propsIn(props, name), [...inside, name])
      given[name] = visited.props
      Object.assign(sources, visited.sources)
    }
    return { props: given, sources }
  }
  return {
    apply: () => {
      for (const [name, items] of waiting) {
        const held = made.get(name)
        if (held !== undefined) {
          const { keys, texts } = parseItems(items)
          held.items = items
          held.texts = texts
          held.source.set(keys)
        }
      }
      waiting.clear()
    },
    read: (description, props) => visit(description, props, []),
  }
}

/**
 * What a component's form field holds: its bound value as text, when it is a key (`null` for none chosen)
 * @param {Description} description - The component's widget
 * @param {ResolvedProps} resolved - Its props, in the widget's names
 * @returns {string | null} The value, or `null` for a widget whose value is no key, or none
 */
function formValue(description, resolved) {
  const { value } = description
  if (value === null || (value.kind !== 'string' && value.kind !== 'number')) {
    return null
  }
  const now = resolved[value.prop]
  return typeof now === 'string' || typeof now === 'number' ? String(now) : null
}

/**
 * Whether a component takes part in a form: its bound value is a key
 * @param {Description} description - The component's widget
 * @returns {boolean} Whether it does
 */
function inForm(description) {
  const { value } = description
  return value !== null && (value.kind === 'string' || value.kind === 'number')
}

/**
 * The props given to the component inside a prop
 * @param {Props} props - The props
 * @param {string} name - The prop
 * @returns {Props} Its props, or none
 */
function propsIn(props, name) {
  const inner = props[name]
  return isRecord(inner) ? inner : {}
}

/**
 * The props given to a component, from the outermost one's
 * @param {Props} props - The outermost component's props
 * @param {readonly string[]} inside - The component, by the props it is inside
 * @returns {Props} Its props
 */
function propsAt(props, inside) {
  return inside.reduce((at, name) => propsIn(at, name), props)
}

/**
 * The values a component holds at first: each bound value where the props start it, or its empty value
 * @param {Description} description - The component's widget
 * @param {Props} props - Its props
 * @param {Names} names - The framework's names
 * @returns {Uncontrolled} What it holds
 */
function initialUncontrolled(description, props, names) {
  const { value } = description
  /** @type {{ [prop: string]: Uncontrolled }} */
  const inside = {}
  for (const [name, inner] of Object.entries(description.inside)) {
    inside[name] = initialUncontrolled(inner, propsIn(props, name), names)
  }
  const initial = value === null ? undefined : props[names.initial(value.prop)]
  return { inside, value: initial === undefined ? (value?.empty ?? null) : initial }
}

/**
 * Whether a component's bound value is its own: the app gives none
 * @param {Description} description - The component's widget
 * @param {Props} props - Its props
 * @param {Names} names - The framework's names
 * @returns {boolean} Whether it is
 */
function isUncontrolled(description, props, names) {
  const { value } = description
  return value !== null && props[names.value(value.prop)] === undefined
}

/**
 * A component's props in the widget's names: its bound value the app's, or its own
 * @param {Description} description - The component's widget
 * @param {Props} props - Its props
 * @param {Uncontrolled} uncontrolled - What it holds
 * @param {Names} names - The framework's names
 * @returns {ResolvedProps} Its props, in the widget's names
 */
function resolveProps(description, props, uncontrolled, names) {
  /** @type {{ [prop: string]: unknown }} */
  const resolved = {}
  for (const name of description.props) {
    resolved[name] = props[name]
  }
  const { value } = description
  if (value !== null) {
    resolved[value.prop] = isUncontrolled(description, props, names)
      ? uncontrolled.value
      : props[names.value(value.prop)]
  }
  for (const [name, inner] of Object.entries(description.inside)) {
    resolved[name] = resolveProps(
      inner,
      propsIn(props, name),
      uncontrolled.inside[name] ?? initialUncontrolled(inner, {}, names),
      names,
    )
  }
  return resolved
}

/**
 * What is held, with one component's value changed
 * @param {Uncontrolled} uncontrolled - What is held
 * @param {readonly string[]} inside - The component, by the props it is inside
 * @param {unknown} value - The value
 * @returns {Uncontrolled} What is held after
 */
function withUncontrolled(uncontrolled, inside, value) {
  const [name, ...rest] = inside
  if (name === undefined) {
    return { ...uncontrolled, value }
  }
  const inner = uncontrolled.inside[name] ?? { inside: {}, value: null }
  return { ...uncontrolled, inside: { ...uncontrolled.inside, [name]: withUncontrolled(inner, rest, value) } }
}

/**
 * The value held for a component
 * @param {Uncontrolled} uncontrolled - What is held
 * @param {readonly string[]} inside - The component, by the props it is inside
 * @returns {unknown} Its value
 */
function uncontrolledAt(uncontrolled, inside) {
  let at = uncontrolled
  for (const name of inside) {
    at = at.inside[name] ?? { inside: {}, value: null }
  }
  return at.value
}

/**
 * The widget's props, from a component's props in the widget's names
 * @param {Description} description - The component's widget
 * @param {ResolvedProps} resolved - Its props
 * @returns {Readonly<{ [prop: string]: unknown }>} The widget's props
 */
function widgetProps(description, resolved) {
  /** @type {{ [prop: string]: unknown }} */
  const props = {}
  for (const name of description.props) {
    props[name] = resolved[name]
  }
  const { value } = description
  if (value !== null) {
    const now = resolved[value.prop] === undefined ? value.empty : resolved[value.prop]
    props[value.prop] = value.wrapped ? { value: now } : now
  }
  for (const [name, inner] of Object.entries(description.inside)) {
    const nested = resolved[name]
    props[name] = widgetProps(inner, isRecord(nested) ? nested : {})
  }
  return props
}

/**
 * Where an effect that reached the app goes, or `null` for one no component takes: a `change` from a widget with a
 * bound value changes it; any other effect of a type the widget names as its own is an event
 * @param {Description} description - The outermost component's widget
 * @param {Out} out - The effect, with where it came from
 * @returns {Routed | null} Where it goes
 */
function route(description, out) {
  /** @type {string[]} */
  const inside = []
  let at = description
  /** @type {Path} */
  let from = out.from
  for (let next = at.inside[from[0] ?? '']; next !== undefined; next = at.inside[from[0] ?? '']) {
    inside.push(from[0] ?? '')
    at = next
    from = from.slice(1)
  }
  const record = out.effect
  if (!isRecord(record)) {
    return null
  }
  const type = String(record['type'])
  if (type === 'change' && at.value !== null && from.length === 0) {
    return { change: { id: Number(record['id']), value: record['value'] }, inside }
  }
  return at.events.includes(type) ? { effect: record, event: type, inside } : null
}

/**
 * The description of the component a route goes to
 * @param {Description} description - The outermost component's widget
 * @param {readonly string[]} inside - The props it is inside
 * @returns {Description} Its widget
 */
function descriptionAt(description, inside) {
  let at = description
  for (const name of inside) {
    const next = at.inside[name]
    if (next === undefined) {
      throw new TypeError(`No component inside ${name}`)
    }
    at = next
  }
  return at
}

export {
  descriptionAt,
  formValue,
  hostOptions,
  inForm,
  initialUncontrolled,
  isUncontrolled,
  itemSources,
  itemsProp,
  outsideElement,
  outsideIds,
  propsAt,
  resolveProps,
  route,
  uncontrolledAt,
  widgetProps,
  withUncontrolled,
}
