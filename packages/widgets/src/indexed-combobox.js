/**
 * The combobox ready to use over options indexed in order (behavior's indexed-items.js), each named by its label (its
 * identity's text, without one) and laid out in rows of one height: every question answered in place, by behavior's
 * indexed implementations, and a query keeping the options with each of its words in their labels
 * (indexedWordFilter), so a move costs the same however many options there are.
 */

import { applyIndexedSet } from '@pterror/interact-behavior/apply-indexed-set'
import { indexedDisabled } from '@pterror/interact-behavior/indexed-disabled'
import { indexedGroup } from '@pterror/interact-behavior/indexed-group'
import { indexedItemsAt } from '@pterror/interact-behavior/indexed-items-at'
import { indexedLabel } from '@pterror/interact-behavior/indexed-label'
import { indexedLocate } from '@pterror/interact-behavior/indexed-locate'
import { indexedNeighbor } from '@pterror/interact-behavior/indexed-neighbor'
import { indexedWordFilter } from '@pterror/interact-behavior/indexed-word-filter'
import { rows } from '@pterror/interact-behavior/rows'

import { combobox } from './combobox.js'

/** @import { IndexedItems } from '@pterror/interact-behavior/indexed-items' */
/** @import { ComboboxImplementations } from './combobox.js' */

/**
 * The implementations the combobox is wired with here
 * @type {ComboboxImplementations<IndexedItems, Readonly<{ height: number }>>}
 */
const indexedComboboxImplementations = {
  applySelection: applyIndexedSet,
  disabled: indexedDisabled,
  group: indexedGroup,
  filter: indexedWordFilter,
  itemsAt: indexedItemsAt,
  layout: rows,
  locate: indexedLocate,
  neighbor: indexedNeighbor,
  text: indexedLabel,
}

const indexedCombobox = combobox(indexedComboboxImplementations)

export { indexedCombobox, indexedComboboxImplementations }
