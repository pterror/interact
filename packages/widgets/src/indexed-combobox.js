/**
 * The combobox ready to use over options indexed from their identities in order (behavior's indexed-items.js), each
 * named by its identity and laid out in rows of one height: every question answered in place, by behavior's indexed
 * implementations, and a query keeping the options with each of its words in their names (indexedWordFilter), so a
 * move costs the same however many options there are.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedWordFilter } from '@pterror/interact-behavior/indexed-word-filter'
import { rows } from '@pterror/interact-behavior/rows'

import { combobox } from './combobox.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { ComboboxImplementations } from './combobox.js' */

/**
 * @param {IndexedItems} _collection - The options
 * @param {ItemId} item - An option
 * @returns {string} Its text: its identity, written as text
 */
function identityText(_collection, item) {
  return String(item)
}

/**
 * The implementations the combobox is wired with here
 * @type {ComboboxImplementations<IndexedItems, Readonly<{ height: number }>>}
 */
const indexedComboboxImplementations = {
  applySelection: applyIndexedSet,
  filter: indexedWordFilter,
  itemsAt: indexedItemsAt,
  layout: rows,
  locate: indexedLocate,
  neighbor: indexedNeighbor,
  text: identityText,
}

const indexedCombobox = combobox(indexedComboboxImplementations)

export { indexedCombobox, indexedComboboxImplementations }
