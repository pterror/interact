/**
 * Renders the generic listbox on a server, for the hydration test: run with Svelte's server build (`bun --conditions
 * node`), given the listbox's props as JSON (the ones the view it starts with depends on), it prints the HTML
 */

import { MAJOR, compiled, load } from './test-ready.js'

const out = await compiled('server')
const { default: FullListbox } = await load(`${out}/${MAJOR >= 5 ? '' : 'legacy/'}full-listbox.svelte.js`)
/** @type {unknown} */
const parsed = JSON.parse(process.argv[2] ?? '{}')
/** @type {Record<string, unknown>} */
const props = typeof parsed === 'object' && parsed !== null ? Object.fromEntries(Object.entries(parsed)) : {}

/**
 * Whether a compiled module's export is a Svelte 5 component: a function
 * @param {unknown} value - The export
 * @returns {value is import('svelte').Component<Record<string, unknown>>} Whether it is
 */
function isComponent(value) {
  return typeof value === 'function'
}

/**
 * Whether a value is Svelte 4's server render
 * @param {unknown} value - The value
 * @returns {value is (props: Readonly<Record<string, unknown>>) => unknown} Whether it is a function
 */
function isRender(value) {
  return typeof value === 'function'
}

if (MAJOR >= 5) {
  const { render } = await import('svelte/server')
  if (!isComponent(FullListbox)) {
    throw new TypeError('No listbox')
  }
  process.stdout.write(render(FullListbox, { props }).body)
} else {
  /** @type {unknown} */
  const legacyRender =
    typeof FullListbox === 'object' && FullListbox !== null && 'render' in FullListbox ? FullListbox.render : null
  const rendered = isRender(legacyRender) ? legacyRender(props) : null
  process.stdout.write(
    typeof rendered === 'object' && rendered !== null && 'html' in rendered ? String(rendered.html) : '',
  )
}
