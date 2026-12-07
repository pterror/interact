/**
 * What every framework's printer of ready components shares: names made from a ready widget's, its documentation as a
 * JSDoc comment, and the module that gives a ready widget's bindings, bound values and run as one record
 * (`readyWidget`), which every framework's component runs.
 */

/** @import { ReadyWidget } from './ready.js' */

/**
 * @param {string} name - A name
 * @returns {string} It, its first letter capital
 */
function capital(name) {
  return `${name.charAt(0).toUpperCase()}${name.slice(1)}`
}

/**
 * @param {string} name - A camel-case name
 * @returns {string} It in kebab case
 */
function kebab(name) {
  return name.replaceAll(/[A-Z]/gu, (letter) => `-${letter.toLowerCase()}`)
}

/**
 * A JSDoc comment's lines
 * @param {string} text - What it says
 * @param {string} [indent] - The indentation it is written at
 * @returns {string} The comment
 */
function docComment(text, indent = '') {
  return [
    `${indent}/**`,
    ...text.split('\n').map((line) => `${indent} *${line === '' ? '' : ` ${line}`}`),
    `${indent} */`,
  ].join('\n')
}

/**
 * The statement making a ready widget's record (`ready`), from its description, its default bindings and their key
 * syntax: what every framework's generated module for it starts with
 * @param {ReadyWidget} widget - The widget
 * @returns {Readonly<{ imports: readonly string[], statement: string }>} What it imports, and the statement
 */
function readyRecord(widget) {
  const bindings = `${widget.name}Bindings`
  const syntax = `${widget.name}Syntax`
  const description = widget.exported
  return {
    imports: [
      "import { bindings, defaultTiming } from '@pterror/interact-bindings/bindings'",
      "import { boundValue, initialView, readyWidget } from '@pterror/interact-dom/component'",
      `import { ${bindings}, ${syntax} } from '@pterror/interact-widgets'`,
      `import { ${description} } from '${widget.module}'`,
      "import { runWithBindings } from '@pterror/interact-widgets/run-with-bindings'",
    ],
    statement: `const ready = /* @__PURE__ */ readyWidget({
  bindings: ${bindings},
  description: ${description},
  first: initialView,
  run: (widget, params, host) => {
    const [bound] = bindings.init({
      ...defaultTiming,
      syntax: { ...${syntax}, mac: host.mac },
      tables: host.tables ?? [${bindings}],
    })
    return runWithBindings({ ...host, bindings, bound, params, widget })
  },
  values: [
${widget.values.map((value) => `    boundValue('${value}', ${description}.values.${value}),`).join('\n')}
  ],
})`,
  }
}

export { capital, docComment, kebab, readyRecord }
