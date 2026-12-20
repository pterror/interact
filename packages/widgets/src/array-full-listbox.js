/**
 * The full listbox ready to use over options held in an array of their identities, each named by its identity, laid out in
 * rows of one height: every question answered in place, by behavior's array implementations.
 */

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { arrayCompare } from '@pterror/interact-behavior/array-compare'
import { arrayDrop } from '@pterror/interact-behavior/array-drop'
import { arrayItemsAt } from '@pterror/interact-behavior/array-items-at'
import { arrayLocate } from '@pterror/interact-behavior/array-locate'
import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { halfGap } from '@pterror/interact-behavior/half-gap'
import { idPrefixFind } from '@pterror/interact-behavior/id-prefix-find'
import { noneDisabled } from '@pterror/interact-behavior/none-disabled'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'
import { rows } from '@pterror/interact-behavior/rows'

import { fullListbox } from './full-listbox.js'

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { FullListboxImplementations } from './full-listbox.js' */

/**
 * The implementations the full listbox is wired with here
 * @type {FullListboxImplementations<readonly ItemId[], Readonly<{ height: number }>>}
 */
const arrayFullListboxImplementations = {
  applyOrder,
  applySelection: applyIntervals,
  compare: arrayCompare,
  disabled: noneDisabled,
  group: noneGrouped,
  drop: arrayDrop,
  find: idPrefixFind,
  gap: halfGap,
  itemsAt: arrayItemsAt,
  layout: rows,
  locate: arrayLocate,
  neighbor: arrayNeighbor,
}

const arrayFullListbox = fullListbox(arrayFullListboxImplementations)

export { arrayFullListbox, arrayFullListboxImplementations }
