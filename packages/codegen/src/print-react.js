/**
 * React's ready components: for each ready widget, a module with its generic component (React draws the view) and its
 * headless hook (the app draws the parts with its own markup), both running on interact-react's ready.js.
 */

import { capital, docComment, kebab, readyRecord, slotsArgument, slotsDoc } from './print-ready.js'

/** @import { ReadyWidget } from './ready.js' */

/**
 * React's modules for the ready widgets, by path under the package's src
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @param {string} header - The line every generated file starts with
 * @returns {ReadonlyMap<string, string>} Each module's text
 */
function printReact(widgets, header) {
  return new Map(
    widgets.map((widget) => {
      const component = capital(widget.name)
      const record = readyRecord(widget)
      return [
        `${kebab(widget.name)}.js`,
        `${header}
${record.imports.join('\n')}

import { readyComponent, readyHook } from './ready.js'

${record.statement}

${docComment(`${widget.doc}\n\nReact draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates.${slotsDoc(widget, 'the default slot with its children, any other by the prop of its name')}`)}
const ${component} = /* @__PURE__ */ readyComponent(ready, '${component}'${slotsArgument(widget)})

${docComment(`${widget.doc}\n\nHeadless: the app draws each part of \`view\` with its own markup, spreading \`propsOf(part)\` on it, and the live region\nafter the parts, spreading \`liveRegion\`.`)}
const use${component} = /* @__PURE__ */ readyHook(ready)

export { ${component}, use${component} }
`,
      ]
    }),
  )
}

export { printReact }
