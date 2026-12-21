/**
 * What every generated custom element runs on: a ready widget run from the element's properties, its view drawn by the
 * DOM renderer, and what a server renders for it.
 *
 * Where it draws: an instance draws in a shadow root of its own (styled by `::part(<part> <state>…)`, and `:state()` on
 * the element for the states of the parts drawn once), unless it has the `light` attribute when it starts, when it
 * draws into itself as its children (styled by `data-part` and `data-<state>`). One that already has a shadow root
 * when it starts (a declarative one, from server HTML) draws in it. A drawing already where it draws when it starts is
 * taken for server HTML and hydrated: adopted as it is, and listened to. In light DOM that is children that end with
 * the live region; any other children are the app's content for the view's slots.
 *
 * The app fills a slot of the view with the element's own children: in a shadow root each is a `<slot>` (the default
 * slot unnamed), which the children with that `slot` attribute fill; in light DOM the children are moved into the
 * slot's place when it starts, each by its `slot` attribute (those without one into the default slot).
 *
 * Its parts' ids start with its own `id`; in a shadow root, where ids are the root's own, an element without one uses
 * its tag, and in light DOM one is made for it (so light DOM is hydrated only with an `id` the server used too). Its
 * `partIds` property gives parts drawn once the ids it chooses in place of those, by part id (`{ trigger: 'fruit' }`).
 *
 * Each of its widget's props is a property, and those whose kind an attribute can give (text, a number, a flag) an
 * attribute too, in kebab case. A bound value is a property holding the value now: a change to it is a cancelable
 * `<prop>change` event (`selectedchange`) whose `detail.value` is the value after it; unless it is canceled, the
 * property takes that value. A handler can hold the change instead (`detail.change.wait(until)`): the widget shows it,
 * and the property takes the value once `until` fulfills, or the widget goes back from it if `until` rejects. Once the event is handled, the property's value settles the change, as in a framework's
 * controlled convention: the value confirms the changes it reflects and refuses the rest (a canceled event refuses
 * its change, and a value the app sets in the handler stands). The widget's other effects for the app are events of
 * their type, the effect as `detail`. An item the host draws is drawn by the `item` property, by default as its
 * identity's text.
 *
 * It starts when it is connected, from the properties it has then (those set before the element was defined too), and
 * stops when it is disconnected (not when it is only moved), leaving what it drew. Properties set while it runs reach
 * the widget together, once the current task's microtasks run. `partIds`, `outside`, `hostImplementations`, `bindings`,
 * `messages` and `clock` are read when it starts.
 */

import { itemText, startComponent, writeWhenTaken } from '@pterror/interact-dom/component'
import { onMac } from '@pterror/interact-dom/input'
import { render } from '@pterror/interact-dom/render'
import { declarativeShadowRoot, escapeHtml, renderToString } from '@pterror/interact-dom/ssr'

/** @import { Implementation } from '@pterror/interact-behavior/host' */
/** @import { ItemId, Part, View } from '@pterror/interact-behavior/view' */
/** @import { Ready } from '@pterror/interact-dom/component' */
/** @import { DragContext } from '@pterror/interact-dom/drag-context' */
/** @import { Messages } from '@pterror/interact-dom/messages' */

/**
 * What a prop holds, as an attribute gives it
 * @typedef {'string' | 'number' | 'boolean'} AttributeKind
 */

/**
 * The platform's clock and scheduler: by default `performance.now()` and `setTimeout`
 * @typedef {Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }>} Clock
 */

/**
 * How an element draws an item the host draws: as text, or as a node it puts in the item's place
 * @typedef {(item: ItemId, collection: string) => string | Node} DrawItem
 */

/**
 * A ready widget's element: its tag by default, its widget's props (each a property), the kinds of those an attribute
 * gives, and its props when none is given (for the type, `{}`)
 * @template P
 * @typedef {Readonly<{
 *   tag: string,
 *   props: readonly (keyof P & string)[],
 *   attributes: Readonly<{ [prop: string]: AttributeKind }>,
 *   empty: NoInfer<P>,
 * }>} ElementSpec
 */

/**
 * How a server renders an element: its `id` (needed in light DOM), whether it draws in light DOM, its tag (by default
 * the element's), the ids of its parts drawn once in place of those its `id` starts, the ids of the elements outside it its view refers to, the HTML an item is drawn as (by default
 * its identity's text), and the HTML of the app's content for each slot (by default none): in light DOM in the slot's
 * place, in a shadow root as the element's children after it (a named slot's in a `<span slot>` of its name)
 * @typedef {Readonly<{
 *   id?: string | undefined,
 *   light?: boolean | undefined,
 *   tag?: string | undefined,
 *   partIds?: Readonly<{ [part: string]: string }> | undefined,
 *   outside?: Readonly<{ [name: string]: string }> | undefined,
 *   item?: ((item: ItemId, collection: string) => string) | undefined,
 *   slot?: ((slot: string) => string) | undefined,
 * }>} ServerOptions
 */

/**
 * What every ready element has beside its widget's props: the properties every element takes, and the generated
 * accessors' way to its props
 * @template P, I, T
 * @typedef {HTMLElement & {
 *   partIds: Readonly<{ [part: string]: string }> | undefined,
 *   outside: Readonly<{ [name: string]: string }> | undefined,
 *   hostImplementations: Readonly<{ [question: string]: Implementation<I> }> | undefined,
 *   dragContext: DragContext | undefined,
 *   bindings: readonly T[] | undefined,
 *   messages: Messages | undefined,
 *   clock: Clock | undefined,
 *   item: DrawItem | undefined,
 *   [READ]: <K extends keyof P>(prop: K) => P[K],
 *   [WRITE]: <K extends keyof P & string>(prop: K, value: P[K]) => void,
 * }} ReadyElementBase
 */

/**
 * The props of a ready widget
 * @template R
 * @typedef {R extends Ready<infer P, infer _M, infer _A, infer _W, infer _I, infer _T> ? P : never} PropsOf
 */

/**
 * A ready widget's element: each of its props a property
 * @template R
 * @typedef {R extends Ready<infer P, infer _M, infer _A, infer _W, infer I, infer T>
 *   ? ReadyElementBase<P, I, T> & { -readonly [K in keyof P]: P[K] }
 *   : never} ElementOf
 */

/**
 * An item drawn into its holder: the item, and its collection
 * @typedef {Readonly<{ item: ItemId, collection: string }>} Held
 */

/** Reads a prop, for the accessors the generated element declares */
const READ = Symbol('read')
/** Writes a prop, for the accessors the generated element declares */
const WRITE = Symbol('write')

/** The properties every element takes beside its widget's props */
const HOST = ['partIds', 'outside', 'hostImplementations', 'dragContext', 'bindings', 'messages', 'clock', 'item']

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
 * @param {string} name - A camel-case name
 * @returns {string} It in kebab case
 */
function kebab(name) {
  return name.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`)
}

/**
 * The event a change to a bound value is: `<prop>change`, lower case, as the DOM names its own
 * @param {string} prop - The bound value's prop
 * @returns {string} The event's type
 */
function changeEvent(prop) {
  return `${prop.toLowerCase()}change`
}

/**
 * An attribute's value as a prop of a kind: a flag is whether it is there, and text or a number is left out when it
 * isn't
 * @param {AttributeKind} kind - The prop's kind
 * @param {string | null} text - The attribute's value
 * @returns {unknown} The prop
 */
function parse(kind, text) {
  if (kind === 'boolean') {
    return text !== null
  }
  if (text === null) {
    return undefined
  }
  return kind === 'number' ? Number(text) : text
}

/**
 * @param {unknown} effect - An effect
 * @returns {effect is Readonly<{ type: string }>} Whether it has a type
 */
function isTyped(effect) {
  return typeof effect === 'object' && effect !== null && 'type' in effect && typeof effect.type === 'string'
}

/**
 * The attributes a server writes on an element: its `id`, `light`, and each prop an attribute gives that the props hold
 * @param {Readonly<{ [prop: string]: AttributeKind }>} kinds - The kinds of the props attributes give
 * @param {object} props - The props
 * @param {ServerOptions} options - How it renders
 * @returns {string} The attributes, as HTML
 */
function serverAttributes(kinds, props, options) {
  /** @type {(readonly [string, string])[]} */
  const attributes = []
  if (options.id !== undefined) {
    attributes.push(['id', options.id])
  }
  if (options.light === true) {
    attributes.push(['light', ''])
  }
  for (const [prop, kind] of Object.entries(kinds)) {
    /** @type {unknown} */
    const value = Reflect.get(props, prop)
    if (kind === 'boolean' ? value === true : value !== undefined && value !== null) {
      attributes.push([kebab(prop), kind === 'boolean' ? '' : String(value)])
    }
  }
  return attributes.map(([name, value]) => ` ${name}="${escapeHtml(value)}"`).join('')
}

/**
 * The slots a part and the parts in it have, each once, in order
 * @param {Part} part - The part
 * @returns {readonly string[]} The slots
 */
function slotsOf(part) {
  /** @type {Set<string>} */
  const found = new Set()
  /** @type {Part[]} */
  const pending = [part]
  for (let next = pending.shift(); next !== undefined; next = pending.shift()) {
    for (const content of next.content) {
      if ('slot' in content) {
        found.add(content.slot)
      } else if ('part' in content) {
        pending.push(content.part)
      }
    }
  }
  return [...found]
}

/**
 * The app's content for a slot as a shadow root's host holds it: the default slot's as it is, a named slot's in a
 * `<span>` that has its name
 * @param {string} slot - The slot
 * @param {string} html - The content, as HTML
 * @returns {string} The host's children, as HTML
 */
function slotChildren(slot, html) {
  if (html === '') {
    return ''
  }
  return slot === 'default' ? html : `<span slot="${escapeHtml(slot)}">${html}</span>`
}

/**
 * Whether an element's children are a drawing, which ends with the live region, rather than the app's content
 * @param {Element} element - The element
 * @returns {boolean} Whether they are
 */
function holdsDrawing(element) {
  return element.lastElementChild?.getAttribute('role') === 'status'
}

/**
 * Takes an element's children out of it, as the app's content for the slots of a view drawn into it in light DOM: each
 * by its `slot` attribute, those without one (and text) for the default slot
 * @param {Element} element - The element
 * @returns {ReadonlyMap<string, readonly Node[]>} The content, by slot
 */
function takeSlotted(element) {
  /** @type {Map<string, Node[]>} */
  const slotted = new Map()
  for (let node = element.firstChild; node !== null; node = element.firstChild) {
    const slot = node instanceof Element ? (node.getAttribute('slot') ?? 'default') : 'default'
    const content = slotted.get(slot) ?? []
    content.push(node)
    slotted.set(slot, content)
    node.remove()
  }
  return slotted
}

/**
 * Makes a ready widget's element: the class a generated element extends (in a call, so that importing a module defines
 * no class over `HTMLElement`, which a server doesn't have), and its server HTML
 * @template M, A, W, I, T
 * @template {Readonly<{ implementations?: Partial<M> | undefined }>} P
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {ElementSpec<P>} spec - Its element
 * @returns {Readonly<{
 *   base: () => new () => ReadyElementBase<P, I, T>,
 *   html: (props: P, options?: ServerOptions) => string,
 * }>} The class, made anew each call, and the element as a server renders it: its tag, attributes, and drawing (in a
 *   declarative shadow root unless it is in light DOM)
 */
function readyElement(ready, spec) {
  return {
    base: () => elementClass(ready, spec),
    html: (props, options = {}) => {
      const tag = options.tag ?? spec.tag
      const light = options.light === true
      if (light && options.id === undefined) {
        throw new Error(`<${tag}> needs an id to be rendered into light DOM, the same one the client's element has`)
      }
      const view = ready.first(
        ready.description.widget({ ...ready.description.implementations, ...props.implementations }),
        ready.description.params(props),
      )
      const item =
        options.item ?? ((one, collection) => escapeHtml(itemText(ready.description, props, one, collection)))
      const fill = options.slot ?? (() => '')
      const drawn = renderToString(view, {
        item,
        naming: { outside: options.outside ?? {}, parts: options.partIds, prefix: options.id ?? tag },
        shadow: !light,
        slot: fill,
      })
      const attributes = serverAttributes(spec.attributes, props, options)
      const children = light
        ? ''
        : slotsOf(view.root)
            .map((slot) => slotChildren(slot, fill(slot)))
            .join('')
      return `<${tag}${attributes}>${light ? drawn : `${declarativeShadowRoot(drawn)}${children}`}</${tag}>`
    },
  }
}

/**
 * The class a ready widget's generated element extends
 * @template M, A, W, I, T
 * @template {Readonly<{ implementations?: Partial<M> | undefined }>} P
 * @param {Ready<P, M, A, W, I, T>} ready - The ready widget
 * @param {ElementSpec<P>} spec - Its element
 * @returns {new () => ReadyElementBase<P, I, T>} The class
 */
function elementClass(ready, spec) {
  /** @type {Map<string, Readonly<{ prop: string, kind: AttributeKind }>>} */
  const attributes = new Map()
  for (const [prop, kind] of Object.entries(spec.attributes)) {
    attributes.set(kebab(prop), { kind, prop })
  }
  for (const prop of [...spec.props, ...HOST]) {
    if (prop in HTMLElement.prototype) {
      throw new Error(`<${spec.tag}>'s \`${prop}\` is an HTMLElement property already`)
    }
  }

  /**
   * A ready widget's element, running while it is connected
   */
  class ReadyElement extends HTMLElement {
    static observedAttributes = ['id', ...attributes.keys()]

    /** @type {P} */
    #props = spec.empty

    /** @type {ElementInternals | null} */
    /** @readonly */
    #internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null

    /**
     * @type {Readonly<{
     *   component: ReturnType<typeof startComponent<P, M, A, W, I>>,
     *   drawn: ReturnType<typeof render>,
     *   held: Map<HTMLElement, Held>,
     *   prefix: string,
     *   target: Element | ShadowRoot,
     * }> | null}
     */
    #running = null

    /** @type {Readonly<{ [part: string]: string }> | undefined} */
    #partIds = undefined

    /** @type {Readonly<{ [name: string]: string }> | undefined} */
    #outside = undefined

    /** @type {Readonly<{ [question: string]: Implementation<I> }> | undefined} */
    #hostImplementations = undefined
    /** @type {DragContext | undefined} */
    #dragContext = undefined

    /** @type {readonly T[] | undefined} */
    #bindings = undefined

    /** @type {Messages | undefined} */
    #messages = undefined

    /** @type {Clock | undefined} */
    #clock = undefined

    /** @type {DrawItem | undefined} */
    #item = undefined

    #flushing = false

    #leaving = false

    /** @type {Set<string> | null} The props written while a change event is handled */
    #written = null

    constructor() {
      super()
      for (const name of [...spec.props, ...HOST]) {
        if (Object.hasOwn(this, name)) {
          /** @type {unknown} */
          const value = Reflect.get(this, name)
          Reflect.deleteProperty(this, name)
          Reflect.set(this, name, value)
        }
      }
    }

    /**
     * The ids it gives its parts drawn once, by part id, in place of those its `id` starts
     * @returns {Readonly<{ [part: string]: string }> | undefined} They
     */
    get partIds() {
      return this.#partIds
    }

    /** @param {Readonly<{ [part: string]: string }> | undefined} value - They */
    set partIds(value) {
      this.#partIds = value
    }

    /**
     * The ids of the elements outside it its view refers to, by the names it gives them (its visible `label`)
     * @returns {Readonly<{ [name: string]: string }> | undefined} They
     */
    get outside() {
      return this.#outside
    }

    /** @param {Readonly<{ [name: string]: string }> | undefined} value - They */
    set outside(value) {
      this.#outside = value
    }

    /**
     * The implementations of the questions that leave the widget, by question name
     * @returns {Readonly<{ [question: string]: Implementation<I> }> | undefined} They
     */
    get hostImplementations() {
      return this.#hostImplementations
    }

    /** @param {Readonly<{ [question: string]: Implementation<I> }> | undefined} value - They */
    set hostImplementations(value) {
      this.#hostImplementations = value
    }

    /**
     * The drag context it is a container of (drag-context.js), joined as it starts
     * @returns {DragContext | undefined} It
     */
    get dragContext() {
      return this.#dragContext
    }

    /** @param {DragContext | undefined} value - It */
    set dragContext(value) {
      this.#dragContext = value
    }

    /**
     * Its binding tables, in place of the ready ones
     * @returns {readonly T[] | undefined} They
     */
    get bindings() {
      return this.#bindings
    }

    /** @param {readonly T[] | undefined} value - They */
    set bindings(value) {
      this.#bindings = value
    }

    /**
     * Its messages, over the ready ones
     * @returns {Messages | undefined} They
     */
    get messages() {
      return this.#messages
    }

    /** @param {Messages | undefined} value - They */
    set messages(value) {
      this.#messages = value
    }

    /**
     * The platform's clock, by default the page's
     * @returns {Clock | undefined} It
     */
    get clock() {
      return this.#clock
    }

    /** @param {Clock | undefined} value - It */
    set clock(value) {
      this.#clock = value
    }

    /**
     * How an item the host draws is drawn: by default, as its identity's text. Setting it draws the items drawn now
     * again
     * @returns {DrawItem | undefined} It
     */
    get item() {
      return this.#item
    }

    /** @param {DrawItem | undefined} value - It */
    set item(value) {
      this.#item = value
      for (const [holder, held] of this.#running?.held ?? []) {
        this.#drawItem(holder, held)
      }
    }

    /**
     * A prop
     * @template {keyof P} K
     * @param {K} prop - Its name
     * @returns {P[K]} Its value
     */
    [READ](prop) {
      return this.#props[prop]
    }

    /**
     * Sets a prop
     * @template {keyof P & string} K
     * @param {K} prop - Its name
     * @param {P[K]} value - Its value
     * @returns {void}
     */
    [WRITE](prop, value) {
      this.#write(prop, value)
    }

    /** @returns {void} */
    connectedCallback() {
      this.#leaving = false
      if (this.#running === null) {
        this.#start()
      }
    }

    /** @returns {void} */
    disconnectedCallback() {
      this.#leaving = true
      queueMicrotask(() => {
        if (this.#leaving && !this.isConnected) {
          this.#stop()
        }
      })
    }

    /**
     * @param {string} name - The attribute
     * @param {string | null} _before - Its value before
     * @param {string | null} value - Its value now
     * @returns {void}
     */
    attributeChangedCallback(name, _before, value) {
      const running = this.#running
      if (name === 'id') {
        if (running !== null && running.prefix !== this.#prefix(running.target !== this)) {
          this.#stop()
          running.target.replaceChildren()
          this.#start()
        }
        return
      }
      const attribute = attributes.get(name)
      if (attribute !== undefined) {
        this.#write(attribute.prop, parse(attribute.kind, value))
      }
    }

    /**
     * Sets a prop, and has the widget take it
     * @param {string} prop - Its name
     * @param {unknown} value - Its value
     * @returns {void}
     */
    #write(prop, value) {
      this.#written?.add(prop)
      this.#props = { ...this.#props, [prop]: value }
      this.#later()
    }

    /**
     * Has the widget take the props once the current task's microtasks run, and settle the changes told against them
     * @returns {void}
     */
    #later() {
      if (this.#flushing || this.#running === null) {
        return
      }
      this.#flushing = true
      queueMicrotask(() => {
        this.#flushing = false
        const component = this.#running?.component
        component?.update(this.#props)
        component?.settle(this.#props)
      })
    }

    /**
     * Its parts' id prefix
     * @param {boolean} shadow - Whether it draws in a shadow root
     * @returns {string} The prefix
     */
    #prefix(shadow) {
      if (this.id !== '') {
        return this.id
      }
      return shadow ? this.localName : `${this.localName}-${crypto.randomUUID()}`
    }

    /**
     * Draws an item into its holder
     * @param {HTMLElement} holder - The holder
     * @param {Held} held - The item
     * @returns {void}
     */
    #drawItem(holder, held) {
      holder.replaceChildren(
        this.#item === undefined
          ? itemText(ready.description, this.#props, held.item, held.collection)
          : this.#item(held.item, held.collection),
      )
    }

    /** @returns {void} */
    #start() {
      const internals = this.#internals
      const existing = internals?.shadowRoot ?? this.shadowRoot
      const shadow = existing !== null || !this.hasAttribute('light')
      const target = existing ?? (shadow ? this.attachShadow({ mode: 'open' }) : this)
      const hydrate = shadow ? target.hasChildNodes() : holdsDrawing(this)
      /** @type {ReadonlyMap<string, readonly Node[]>} */
      const slotted = shadow || hydrate ? new Map() : takeSlotted(this)
      const prefix = this.#prefix(shadow)
      for (const value of ready.values) {
        if (Reflect.get(this.#props, value.prop) === undefined) {
          this.#props = { ...this.#props, [value.prop]: value.initial(this.#props) }
        }
      }
      const clock = this.#clock ?? PLATFORM_CLOCK
      /** @type {Map<HTMLElement, Held>} */
      const held = new Map()
      /** @type {ReturnType<typeof startComponent<P, M, A, W, I>> | null} */
      let component = null
      const drawn = render({
        hydrate,
        input: (input) => {
          if (component?.input(input) === true) {
            drawn.effect({ type: 'preventDefault' })
          }
        },
        item: (item, collection, holder, hydrated) => {
          const one = { collection, item }
          held.set(holder, one)
          if (!hydrated) {
            this.#drawItem(holder, one)
          }
          return () => {
            held.delete(holder)
          }
        },
        measure: true,
        messages: { ...ready.description.messages, ...this.#messages },
        slot: (slot, holder, hydrated) => {
          if (!hydrated) {
            holder.replaceChildren(...(slotted.get(slot) ?? []))
          }
        },
        naming: { outside: this.#outside ?? {}, parts: this.#partIds, prefix },
        now: clock.now,
        target,
        ...(shadow && internals !== null ? { states: internals.states } : {}),
      })
      component = startComponent({
        carry: drawn.effect,
        changed: (prop, value, change) => {
          const handed = writeWhenTaken(change, () => {
            this.#write(prop, value)
          })
          const event = new CustomEvent(changeEvent(prop), {
            bubbles: true,
            cancelable: true,
            detail: { change: handed.change, value },
          })
          const outer = this.#written
          /** @type {Set<string>} */
          const written = new Set()
          this.#written = written
          let taken = false
          try {
            taken = this.dispatchEvent(event)
          } finally {
            this.#written = outer
          }
          if (taken && !handed.held() && !written.has(prop)) {
            this.#write(prop, value)
          }
        },
        description: ready.description,
        event: (effect) => {
          if (isTyped(effect)) {
            this.dispatchEvent(new CustomEvent(effect.type, { bubbles: true, detail: effect }))
          }
        },
        implementations: this.#props.implementations,
        later: () => {
          this.#later()
        },
        props: this.#props,
        run: (widget, params, out) =>
          ready.run(widget, params, {
            ...out,
            implementations: this.#hostImplementations ?? {},
            mac: onMac(),
            now: clock.now,
            schedule: clock.schedule,
            tables: this.#bindings,
          }),
        shared: this.#dragContext === undefined ? null : { context: this.#dragContext, element: this, hit: drawn.hit },
        values: ready.values,
        view: (/** @type {View} */ view) => {
          drawn.draw(view)
        },
      })
      this.#running = { component, drawn, held, prefix, target }
    }

    /** @returns {void} */
    #stop() {
      const running = this.#running
      this.#running = null
      running?.component.stop()
      running?.drawn.stop()
    }
  }
  return ReadyElement
}

export { READ, WRITE, changeEvent, readyElement }
