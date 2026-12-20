/**
 * The full listbox ready to use over options indexed from their identities in order (behavior's indexed-items.js),
 * each named by its identity, laid out in rows of one height: every question answered in place, by behavior's indexed
 * implementations, so a move, a search or a reorder costs the same however many options there are.
 */

import { applyIndexedOrder } from '@pterror/interact-behavior/apply-indexed-order'
import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { halfGap } from '@pterror/interact-behavior/half-gap'
import { indexedCompare } from '@pterror/interact-behavior/indexed-compare'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedDrop } from '@pterror/interact-behavior/indexed-drop'
import { indexedGroup } from '@pterror/interact-behavior/indexed-group'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedPrefixFind } from '@pterror/interact-behavior/indexed-prefix-find'
import { rows } from '@pterror/interact-behavior/rows'

import { fullListbox } from './full-listbox.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { FullListboxImplementations } from './full-listbox.js' */

/**
 * The implementations the full listbox is wired with here
 * @type {FullListboxImplementations<IndexedItems, Readonly<{ height: number }>>}
 */
const indexedFullListboxImplementations = {
  applyOrder: applyIndexedOrder,
  applySelection: applyIntervals,
  compare: indexedCompare,
  disabled: indexedDisabled,
  group: indexedGroup,
  drop: indexedDrop,
  find: indexedPrefixFind,
  gap: halfGap,
  itemsAt: indexedItemsAt,
  layout: rows,
  locate: indexedLocate,
  neighbor: indexedNeighbor,
}

const indexedFullListbox = fullListbox(indexedFullListboxImplementations)

export { indexedFullListbox, indexedFullListboxImplementations }
