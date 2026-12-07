/**
 * Renders the ready listbox on a server, for C8: run with Solid's server build (`bun --conditions node`, and the
 * conditions its version's tests are given), it prints the HTML of the listbox with the props C1 mounts it with, those
 * of them a server render reads (the rest are callbacks and the client's clock, which a server never runs)
 */

import { ITEMS } from '@pterror/interact-widgets/test/test-listbox'
import { PX } from '@pterror/interact-widgets/test/test-targets'
import { createComponent } from 'solid-js'

import { FullListbox } from '#test-listbox'
import { renderToString } from '#test-solid'

/** The props C1 mounts the listbox with that are data */
const SERVER_PROPS = {
  id: 'fruit',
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
}

if (import.meta.main) {
  process.stdout.write(renderToString(() => createComponent(FullListbox, SERVER_PROPS)))
}

export { SERVER_PROPS }
