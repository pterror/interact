/**
 * Vue's ready components: for each ready widget, a module with its generic component (Vue draws the view) and its
 * headless composable (the app draws the parts with its own markup), both running on interact-vue's ready.js.
 */

import { capital, docComment, kebab, readyRecord } from './print-ready.js'

/** @import { Prop, ReadyWidget } from './ready.js' */

/**
 * A prop's declaration, as Vue's object syntax gives it: a flag is cast as a boolean attribute is (present is `true`),
 * and left out stays `undefined`; any other prop is taken as given
 * @param {Prop} prop - The prop
 * @returns {string} Its declaration
 */
function declaration(prop) {
  return prop.kind === 'boolean' ? '{ default: undefined, type: Boolean }' : 'null'
}

/**
 * Vue's modules for the ready widgets, by path under the package's src
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @param {string} header - The line every generated file starts with
 * @returns {ReadonlyMap<string, string>} Each module's text
 */
function printVue(widgets, header) {
  return new Map(
    widgets.map((widget) => {
      const component = capital(widget.name)
      const record = readyRecord(widget)
      return [
        `${kebab(widget.name)}.js`,
        `${header}
${record.imports.join('\n')}

import { hostProps, readyComponent, readyComposable } from './ready.js'

${record.statement}

${docComment(`${widget.doc}\n\nVue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;\n${widget.slots.length === 0 ? 'each item the host draws by the `item` slot, given `{ item, collection }`. A bound value is `v-model:<name>`.' : 'each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by\nthe slot of its name, given no scope. A bound value is `v-model:<name>`.'}`)}
const ${component} = /* @__PURE__ */ readyComponent(ready, '${component}', {
  ...hostProps,
${widget.props.map((prop) => `  ${prop.name}: ${declaration(prop)},`).join('\n')}
})

${docComment(`${widget.doc}\n\nHeadless: called in the app's setup with a getter giving its props, \`onUpdate:<name>\` hearing a\nbound value's changes; the app draws each part of \`view\` with its own markup, binding \`propsOf(part)\` on it, and the\nlive region after the parts, binding \`liveRegion\`.`)}
const use${component} = /* @__PURE__ */ readyComposable(ready)

export { ${component}, use${component} }
`,
      ]
    }),
  )
}

export { printVue }
