/**
 * The full listbox for the generator's tests with every question let out: each implementation but the layout and the two
 * `apply`s is `null`, so the generator folds away every branch answering in place, and each question leaves the widget
 * under a route and is answered, late, by input.
 */

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { rows } from '@pterror/interact-behavior/rows'
import { fullListbox } from '@pterror/interact-widgets/full-listbox'

const lateListbox = fullListbox({
  applyOrder,
  applySelection: applyIntervals,
  compare: null,
  drop: null,
  find: null,
  gap: null,
  itemsAt: null,
  layout: rows,
  locate: null,
  neighbor: null,
})

export { lateListbox }
