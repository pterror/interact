/**
 * Prints the test widget's server HTML, rendered with no DOM: run it with plain `bun` (no test preload), with `light`
 * or `shadow`, then any of `open`, `modal`, `active=<item>` and `focus=<part>` over the widget's defaults. It fails if a
 * DOM is there to use.
 */

import { renderToString } from '../src/ssr.js'
import { FRUIT, NAMING, fruitPicker } from './test-widget.js'

/** @import { FruitParams } from './test-widget.js' */

if ('document' in globalThis || 'window' in globalThis || 'Element' in globalThis) {
  throw new Error('The server renderer is run with a DOM there')
}

const [mode = 'light', ...flags] = Bun.argv.slice(2)
/**
 * @param {string} name - A flag that has a value
 * @returns {string | undefined} Its value, if it is given
 */
const valueOf = (name) => flags.find((flag) => flag.startsWith(`${name}=`))?.slice(name.length + 1)
const focus = valueOf('focus')
/** @type {FruitParams} */
const params = {
  ...FRUIT,
  active: valueOf('active') ?? FRUIT.active,
  focus: focus === undefined ? null : { item: null, part: focus },
  modal: flags.includes('modal'),
  open: flags.includes('open'),
}
const [state] = fruitPicker.init(params)
process.stdout.write(renderToString(fruitPicker.view(state, params), { naming: NAMING, shadow: mode === 'shadow' }))
