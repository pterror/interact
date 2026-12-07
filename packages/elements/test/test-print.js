/**
 * Prints the ready listbox element's server HTML with the props C1's harness gives it, rendered with no DOM: run it
 * with plain `bun` (no test preload), with `light` or `shadow`. It fails if a DOM is there to use.
 */

import { ITEMS } from '../../widgets/test/test-listbox.js'
import { PX } from '../../widgets/test/test-targets.js'
import { fullListboxHTML } from '../src/full-listbox.js'

if ('document' in globalThis || 'window' in globalThis || 'Element' in globalThis) {
  throw new Error('The server renderer is run with a DOM there')
}

const [mode = 'shadow'] = Bun.argv.slice(2)
process.stdout.write(
  fullListboxHTML(
    {
      implementations: { compare: null, find: null, itemsAt: null, locate: null, neighbor: null },
      items: ITEMS,
      label: 'Fruit',
      overscan: 1,
      pause: 500,
      rowHeight: PX.height,
      rows: 5,
      selected: [],
      threshold: PX.height / 4,
      width: PX.width,
    },
    { id: 'fruit', light: mode === 'light' },
  ),
)
