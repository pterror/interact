/**
 * The ready custom elements: for each ready widget, a module with its element (a class over interact-elements'
 * ready.js, each prop a property), a way to define it, and its server HTML; and the Custom Elements Manifest
 * (https://github.com/webcomponents/custom-elements-manifest, schema 2.1.0) of them all, which lists each element's
 * attributes, properties, events, CSS parts, slots and custom states as the DOM renderer and ready.js make them.
 */

import { capital, docComment, kebab, readyRecord } from './print-ready.js'

/** @import { PartInfo, Prop, ReadyWidget } from './ready.js' */

/** How long a line of a JSDoc comment's text may be: the formatter's width, less ` * ` */
const LINE = 117

/**
 * The properties every element takes beside its widget's props, their types, and what each is (as ready.js has them)
 * @type {readonly (readonly [string, string, string])[]}
 */
const HOST = [
  [
    'partIds',
    'Readonly<{ [part: string]: string }> | undefined',
    "The ids it gives its parts drawn once, by part id, in place of those its `id` starts (`{ trigger: 'fruit' }`); read when it starts",
  ],
  [
    'outside',
    'Readonly<{ [name: string]: string }> | undefined',
    'The ids of the elements outside it its view refers to, by the names it gives them (its visible `label`); read when it starts',
  ],
  [
    'hostImplementations',
    'Readonly<{ [question: string]: Implementation }> | undefined',
    'The implementations of the questions that leave the widget, by question name; read when it starts',
  ],
  [
    'bindings',
    'readonly BindingTable[] | undefined',
    'Its binding tables, in place of the ready ones; read when it starts',
  ],
  ['messages', 'Messages | undefined', 'Its messages, over the ready ones; read when it starts'],
  [
    'clock',
    'Readonly<{ now: () => number, schedule: (at: number, run: () => void) => () => void }> | undefined',
    "The platform's clock, by default `performance.now()` and `setTimeout`; read when it starts",
  ],
  [
    'item',
    '((item: ItemId, collection: string) => string | Node) | undefined',
    "How an item the host draws is drawn: by default as its identity's text. Setting it draws the items drawn now again",
  ],
]

/**
 * @param {ReadyWidget} widget - A ready widget
 * @returns {string} Its element's tag
 */
function tagOf(widget) {
  return `interact-${kebab(widget.name)}`
}

/**
 * @param {Prop} prop - A prop
 * @returns {prop is Prop & Readonly<{ kind: 'string' | 'number' | 'boolean' }>} Whether an attribute gives it
 */
function isAttribute(prop) {
  return prop.kind !== 'other'
}

/**
 * The event a change to a bound value is, as ready.js names it
 * @param {string} prop - The bound value's prop
 * @returns {string} The event's type
 */
function changeEvent(prop) {
  return `${prop.toLowerCase()}change`
}

/**
 * Text broken into lines that fit a JSDoc comment at the formatter's width
 * @param {string} text - The text, one paragraph
 * @returns {string} Its lines
 */
function wrapped(text) {
  /** @type {string[]} */
  const lines = []
  let line = ''
  for (const word of text.split(' ')) {
    if (line !== '' && line.length + 1 + word.length > LINE) {
      lines.push(line)
      line = word
    } else {
      line = line === '' ? word : `${line} ${word}`
    }
  }
  return [...lines, line].join('\n')
}

/**
 * A ready widget's element module
 * @param {ReadyWidget} widget - The widget
 * @param {string} header - The line every generated file starts with
 * @returns {string} The module
 */
function elementModule(widget, header) {
  const name = capital(widget.name)
  const record = readyRecord(widget)
  const props = `${name}Props`
  const accessors = widget.props
    .map(
      (prop) => `    /** @returns {${props}['${prop.name}']} Its \`${prop.name}\` */
    get ${prop.name}() {
      return this[READ]('${prop.name}')
    }

    /** @param {${props}['${prop.name}']} value - Its \`${prop.name}\` */
    set ${prop.name}(value) {
      this[WRITE]('${prop.name}', value)
    }`,
    )
    .join('\n\n')
  const attributes = widget.props
    .filter((prop) => isAttribute(prop))
    .map((prop) => `    ${prop.name}: '${prop.kind}',`)
    .join('\n')
  const element = wrapped(
    `As a custom element (\`<${tagOf(widget)}>\`): each prop is a property, and those an attribute can give an attribute too, in kebab case.${widget.values.length === 0 ? '' : ` ${widget.values.map((value) => `\`${value}\``).join(' and ')} hold the value now, and a change to one is a cancelable ${widget.values.map((value) => `\`${changeEvent(value)}\``).join(' or ')} event (\`detail.value\` the value after it), which the property takes unless the event is canceled.`} It draws in a shadow root of its own, or into itself with the \`light\` attribute; server HTML (\`${widget.name}HTML\`) is hydrated where it draws.`,
  )
  const doc = `${widget.doc}\n\n${element}`
  return `${header}
${record.imports.join('\n')}

import { READ, WRITE, readyElement } from './ready.js'

/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */

${record.statement}

/** @typedef {PropsOf<typeof ready>} ${props} */
/** @typedef {ElementOf<typeof ready>} ${name}Element */

const element = /* @__PURE__ */ readyElement(ready, {
  attributes: {
${attributes}
  },
  empty: {},
  props: [${widget.props.map((prop) => `'${prop.name}'`).join(', ')}],
  tag: '${tagOf(widget)}',
})

${docComment(`${doc}\n@returns {new () => ${name}Element} The element's class, made anew each call, for the app to define`)}
function ${widget.name}Element() {
  return class ${name}Element extends element.base() {
${accessors}
  }
}

/**
 * Defines the element in a registry (by default the page's), under a tag (by default \`${tagOf(widget)}\`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
function define${name}(registry = customElements, tag = '${tagOf(widget)}') {
  if (registry.get(tag) === undefined) {
    registry.define(tag, ${widget.name}Element())
  }
}

/**
 * The element as a server renders it, from its props: its tag, its attributes (its \`id\`, \`light\`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {${props}} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
function ${widget.name}HTML(props, options) {
  return element.html(props, options)
}

export { define${name}, ${widget.name}Element, ${widget.name}HTML }
`
}

/**
 * The elements' modules, by path under the package's src
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @param {string} header - The line every generated file starts with
 * @returns {ReadonlyMap<string, string>} Each module's text
 */
function printElements(widgets, header) {
  return new Map(widgets.map((widget) => [`${kebab(widget.name)}.js`, elementModule(widget, header)]))
}

/**
 * The names a part's `part` attribute can hold: its own, and each of its states'
 * @param {readonly PartInfo[]} parts - The parts
 * @returns {readonly Readonly<{ name: string, description: string }>[]} Each CSS part, once
 */
function cssParts(parts) {
  /** @type {Map<string, string>} */
  const found = new Map()
  for (const part of parts) {
    found.set(part.name, `The ${part.role ?? 'part'} \`${part.name}\`${part.perItem ? ', one per item' : ''}`)
  }
  for (const part of parts) {
    for (const state of part.states) {
      if (!found.has(state)) {
        const holders = parts.filter((one) => one.states.includes(state)).map((one) => `\`${one.name}\``)
        found.set(state, `A part in state \`${state}\` (${holders.join(', ')}), beside its own name`)
      }
    }
  }
  return Array.from(found, ([name, description]) => ({ description, name }))
}

/**
 * The custom states the element has: the states of the parts drawn once
 * @param {readonly PartInfo[]} parts - The parts
 * @returns {readonly Readonly<{ name: string, description: string }>[]} Each state, once
 */
function cssStates(parts) {
  /** @type {Map<string, string[]>} */
  const found = new Map()
  for (const part of parts.filter((one) => !one.perItem)) {
    for (const state of part.states) {
      found.set(state, [...(found.get(state) ?? []), `\`${part.name}\``])
    }
  }
  return Array.from(found, ([name, holders]) => ({ description: `${holders.join(', ')} is \`${name}\``, name }))
}

/**
 * The Custom Elements Manifest of every ready widget's element
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @returns {string} The manifest, as JSON
 */
function elementsManifest(widgets) {
  const modules = widgets.map((widget) => {
    const name = `${capital(widget.name)}Element`
    const path = `src/${kebab(widget.name)}.js`
    const props = `${capital(widget.name)}Props`
    /**
     * @param {string} prop - A prop
     * @returns {string} What it is
     */
    const described = (prop) =>
      widget.values.includes(prop)
        ? `The bound value \`${prop}\` now; a change to it is a \`${changeEvent(prop)}\` event`
        : `The widget's \`${prop}\``
    return {
      declarations: [
        {
          attributes: [
            ...widget.props
              .filter((prop) => isAttribute(prop))
              .map((prop) => ({
                description: described(prop.name),
                fieldName: prop.name,
                name: kebab(prop.name),
                type: { text: prop.kind },
              })),
            {
              description: 'Draws into the element itself (light DOM) rather than a shadow root; read when it starts',
              name: 'light',
              type: { text: 'boolean' },
            },
          ],
          cssParts: cssParts(widget.parts),
          cssStates: cssStates(widget.parts),
          customElement: true,
          description: widget.doc,
          events: widget.values.map((value) => ({
            description: `\`${value}\` changes: \`detail.value\` is the value after the change; canceling the event refuses it`,
            name: changeEvent(value),
            type: { text: `CustomEvent<{ value: ${props}['${value}'] }>` },
          })),
          kind: 'class',
          members: [
            ...widget.props.map((prop) => ({
              description: described(prop.name),
              kind: 'field',
              name: prop.name,
              type: { text: `${props}['${prop.name}']` },
              ...(isAttribute(prop) ? { attribute: kebab(prop.name) } : {}),
            })),
            ...HOST.map(([field, text, description]) => ({ description, kind: 'field', name: field, type: { text } })),
          ],
          name,
          slots: widget.slots.map((slot) => ({
            description:
              slot === 'default'
                ? "The default slot: the element's children without a `slot` attribute"
                : `The \`${slot}\` slot: the element's children with \`slot="${slot}"\``,
            name: slot === 'default' ? '' : slot,
          })),
          superclass: { name: 'HTMLElement', package: 'global:' },
          tagName: tagOf(widget),
        },
        {
          description: "The element's class, made anew each call, for the app to define",
          kind: 'function',
          name: `${widget.name}Element`,
          return: { type: { text: `new () => ${name}` } },
        },
        {
          description: `Defines the element in a registry (by default the page's), under a tag (by default \`${tagOf(widget)}\`), unless the registry has that tag already`,
          kind: 'function',
          name: `define${capital(widget.name)}`,
          parameters: [
            { name: 'registry', optional: true, type: { text: 'CustomElementRegistry' } },
            { name: 'tag', optional: true, type: { text: 'string' } },
          ],
        },
        {
          description: 'The element as a server renders it, from its props',
          kind: 'function',
          name: `${widget.name}HTML`,
          parameters: [
            { name: 'props', type: { text: props } },
            { name: 'options', optional: true, type: { text: 'ServerOptions' } },
          ],
          return: { type: { text: 'string' } },
        },
      ],
      exports: [
        ...[`${widget.name}Element`, `define${capital(widget.name)}`, `${widget.name}HTML`].map((exported) => ({
          declaration: { module: path, name: exported },
          kind: 'js',
          name: exported,
        })),
        { declaration: { module: path, name }, kind: 'custom-element-definition', name: tagOf(widget) },
      ],
      kind: 'javascript-module',
      path,
    }
  })
  return `${JSON.stringify({ modules, schemaVersion: '2.1.0' }, null, 2)}\n`
}

export { elementsManifest, printElements }
