/**
 * The listbox ready to use over options held in an array of their identities, each named by its identity: every
 * question answered in place, by behavior's array implementations.
 */

import { applySet } from '@pterror/interact-behavior/apply-set'
import { arrayItemsAt } from '@pterror/interact-behavior/array-items-at'
import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { noneDisabled } from '@pterror/interact-behavior/none-disabled'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'

import { listbox } from './listbox.js'

/** @import { ItemId } from '@pterror/interact-behavior/view' */
/** @import { ListboxImplementations } from './listbox.js' */

/**
 * The implementations the listbox is wired with here
 * @type {ListboxImplementations<readonly ItemId[]>}
 */
const arrayListboxImplementations = {
  applySelection: applySet,
  disabled: noneDisabled,
  group: noneGrouped,
  itemsAt: arrayItemsAt,
  neighbor: arrayNeighbor,
}

const arrayListbox = listbox(arrayListboxImplementations)

export { arrayListbox, arrayListboxImplementations }
