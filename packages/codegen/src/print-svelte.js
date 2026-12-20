/**
 * Svelte's ready components: for each ready widget, a module with its ready record and its headless store (the app
 * draws the parts with its own markup), its generic component in runes for Svelte 5, and the same component in the
 * legacy syntax for Svelte 3 and 4 (under `legacy/`), all running on interact-svelte's ready.js. Each bound value is
 * a bindable prop. A legacy component's comments are in its script: Svelte 4's server render keeps the whitespace
 * beside a comment outside it as text its hydration then removes.
 */

import { capital, docComment, kebab, readyRecord, slotsDoc } from './print-ready.js'

/** @import { ReadyWidget } from './ready.js' */

/**
 * An HTML comment's lines, as a component's documentation
 * @param {string} text - What it says
 * @returns {string} The comment
 */
function htmlComment(text) {
  return ['<!--', ...text.split('\n').map((line) => (line === '' ? '' : `  ${line}`)), '-->'].join('\n')
}

/**
 * The function writing a bound value's bindable prop, by the prop's name
 * @param {readonly string[]} values - The bound values
 * @returns {string} Its declaration, in a component's script
 */
function writer(values) {
  if (values.length === 0) {
    return `  /** @type {(prop: string, written: unknown) => void} */
  const write = () => {}`
  }
  const branches = values.map((value) => `if (prop === '${value}') {\n      ${value} = written\n    }`)
  return `  /** @type {(prop: string, written: unknown) => void} */
  const write = (prop, written) => {
    ${branches.join(' else ')}
  }`
}

/**
 * A generic component's documentation
 * @param {ReadyWidget} widget - The widget
 * @param {string} items - How the app draws an item the host draws
 * @param {string} slots - How the app fills a default slot and a named one
 * @returns {string} What its comment says
 */
function componentDoc(widget, items, slots) {
  return `${widget.doc}

Svelte draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates.
${widget.values.length === 0 ? '' : `Each bound value is a bindable prop (\`bind:${widget.values[0] ?? 'value'}\`), and \`on<Value>Change\` is told each change.\n`}${items}, by default as its identity.${slotsDoc(widget, slots)}`
}

/**
 * The name a slot's snippet prop has in Svelte 5: the default slot's `children`
 * @param {string} slot - The slot
 * @returns {string} The prop
 */
function snippetProp(slot) {
  return slot === 'default' ? 'children' : slot
}

/**
 * A legacy component's slots, forwarded to the ready component's `app` slot by name
 * @param {ReadyWidget} widget - The widget
 * @returns {string} The fragment, none when its view has no slots
 */
function legacySlots(widget) {
  if (widget.slots.length === 0) {
    return ''
  }
  const branches = widget.slots.map(
    (slot) => `{#if fill === '${slot}'}<slot${slot === 'default' ? '' : ` name="${slot}"`} />{/if}`,
  )
  return `<svelte:fragment slot="app" let:fill>${branches.join('')}</svelte:fragment>`
}

/**
 * Svelte's modules for the ready widgets, by path under the package's src
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @param {string} header - The line every generated JavaScript file starts with
 * @returns {ReadonlyMap<string, string>} Each module's text
 */
function printSvelte(widgets, header) {
  const markupHeader = header.replace(/^\/\/ (?<text>.*)$/u, '<!-- $<text> -->')
  return new Map(
    widgets.flatMap((widget) => {
      const component = capital(widget.name)
      const file = kebab(widget.name)
      const record = readyRecord(widget)
      const props = `import('./ready.js').PropsOf<typeof ready>`
      return [
        [
          `${file}.js`,
          `${header}
${record.imports.join('\n')}

import { readyHeadless } from './ready.js'

${record.statement.replace('const ready =', `${docComment('The ready widget its components run')}\nconst ready =`)}

${docComment(`${widget.doc}\n\nHeadless: made while a component is initialized, from its first props, it is a store of the view; the app draws\neach part of \`view\` with its own markup, spreading \`attributesOf(part)\` on it, and the live region after the parts,\nspreading \`liveRegion\` and with the \`live\` action, and gives it new props by \`setProps\`.`)}
const create${component} = /* @__PURE__ */ readyHeadless(ready)

export { create${component}, ready }
`,
        ],
        [
          `${file}.svelte`,
          `${markupHeader}
${htmlComment(componentDoc(widget, 'The `item` snippet draws an item the host draws', 'the default slot with its children, any other by the snippet prop of its name'))}
<script>
  import { ready } from './${file}.js'
  import Ready from './ready.svelte'

  /** @type {${props} & { item?: import('svelte').Snippet<[import('@pterror/interact-behavior/view').ItemId, string]>${widget.slots.map((slot) => `, ${snippetProp(slot)}?: import('svelte').Snippet`).join('')} }} */
  let { ${widget.values.map((value) => `${value} = $bindable(), `).join('')}item, ${widget.slots.map((slot) => `${snippetProp(slot)}, `).join('')}...rest } = $props()

${writer(widget.values)}
</script>

<Ready {ready} {item}${widget.slots.length === 0 ? '' : ` slots={{ ${widget.slots.map((slot) => (slot === 'default' ? 'default: children' : slot)).join(', ')} }}`} props={() => ({ ...rest${widget.values.map((value) => `, ${value}`).join('')} })} {write} />
`,
        ],
        [
          `legacy/${file}.svelte`,
          `<script>
  ${header}
${docComment(`${componentDoc(widget, 'The `item` slot draws an item the host draws (given `item` and `collection`)', 'the default slot with its children, any other by the slot of its name')}\n\nFor Svelte 3 and 4.`, '  ')}
  import { ready } from '../${file}.js'
  import Ready from './ready.svelte'

${widget.values.map((value) => `  /** @type {${props.replace('./', '../')}['${value}']} */\n  export let ${value} = undefined`).join('\n')}

${writer(widget.values)}
</script>

<Ready {ready} props={{ ...$$restProps${widget.values.map((value) => `, ${value}`).join('')} }} {write}><svelte:fragment slot="item" let:item let:collection let:label><slot name="item" {item} {collection}>{label}</slot></svelte:fragment>${legacySlots(widget)}</Ready>
`,
        ],
      ]
    }),
  )
}

export { printSvelte }
