/**
 * Solid's ready components: for each ready widget, a module for Solid 1 (`<name>.js`) and one for Solid 2
 * (`2/<name>.js`), each with its generic component (Solid draws the view) and its headless primitive (the app draws the
 * parts with its own markup), both running on interact-solid's ready.js over that version's adapter.
 */

import { capital, docComment, kebab, readyRecord, slotsArgument, slotsDoc } from './print-ready.js'

/** @import { ReadyWidget } from './ready.js' */

/**
 * One version's module for a ready widget
 * @param {ReadyWidget} widget - The widget
 * @param {string} header - The line every generated file starts with
 * @param {Readonly<{ up: string, adapter: string, version: string }>} at - The way from the module to the package's
 *   src, the version's adapter there, and the version, as its doc names it
 * @returns {string} The module's text
 */
function solidModule(widget, header, at) {
  const component = capital(widget.name)
  const record = readyRecord(widget)
  return `${header}
${record.imports.join('\n')}

import { readyComponent, readyPrimitive } from '${at.up}ready.js'
import { adapter } from '${at.up}${at.adapter}'

${record.statement}

${docComment(`${widget.doc}\n\nSolid draws it (${at.version}): each part as the element the DOM renderer would draw, so a server renders what the\nclient hydrates.${slotsDoc(widget, 'the default slot with its children, any other by the prop of its name')}`)}
const ${component} = /* @__PURE__ */ readyComponent(adapter, ready${slotsArgument(widget)})

${docComment(`${widget.doc}\n\nHeadless (${at.version}): the app draws each part of \`view()\` with its own markup, spreading \`propsOf(part)\` on it\n(which follows that part as the view changes), and the live region after the parts, spreading \`liveRegion\`.`)}
const create${component} = /* @__PURE__ */ readyPrimitive(adapter, ready)

export { ${component}, create${component} }
`
}

/**
 * Solid's modules for the ready widgets, by path under the package's src
 * @param {readonly ReadyWidget[]} widgets - The ready widgets
 * @param {string} header - The line every generated file starts with
 * @returns {ReadonlyMap<string, string>} Each module's text
 */
function printSolid(widgets, header) {
  return new Map(
    widgets.flatMap((widget) => [
      [
        `${kebab(widget.name)}.js`,
        solidModule(widget, header, { adapter: 'solid-1/adapter.js', up: './', version: 'Solid 1.8+' }),
      ],
      [
        `2/${kebab(widget.name)}.js`,
        solidModule(widget, header, { adapter: 'solid-2/adapter.js', up: '../', version: 'Solid 2' }),
      ],
    ]),
  )
}

export { printSolid }
