/**
 * C9's type checks for the listbox, run by the type checker over this file: each implementation of the wrong shape is a
 * type error (`@ts-expect-error`, which fails the check when nothing is wrong), swapping one is one parameter, and the
 * collection's and layout's types are inferred, with no type argument written.
 */

import { expect, test } from 'bun:test'

import { applyIntervals } from '@pterror/interact-behavior/apply-intervals'
import { applyOrder } from '@pterror/interact-behavior/apply-order'
import { applyScalar } from '@pterror/interact-behavior/apply-scalar'
import { arrayCompare } from '@pterror/interact-behavior/array-compare'
import { arrayDrop } from '@pterror/interact-behavior/array-drop'
import { arrayItemsAt } from '@pterror/interact-behavior/array-items-at'
import { arrayLocate } from '@pterror/interact-behavior/array-locate'
import { arrayNeighbor } from '@pterror/interact-behavior/array-neighbor'
import { groupsDrop } from '@pterror/interact-behavior/groups-drop'
import { halfGap } from '@pterror/interact-behavior/half-gap'
import { idPrefixFind } from '@pterror/interact-behavior/id-prefix-find'
import { measuredRows } from '@pterror/interact-behavior/measured-rows'
import { noneDisabled } from '@pterror/interact-behavior/none-disabled'
import { noneGrouped } from '@pterror/interact-behavior/none-grouped'
import { pointGap } from '@pterror/interact-behavior/point-gap'
import { prefixFind } from '@pterror/interact-behavior/prefix-find'
import { rows } from '@pterror/interact-behavior/rows'
import { wrapNeighbor } from '@pterror/interact-behavior/wrap-neighbor'

import { fullListbox } from '../src/full-listbox.js'

const ARRAYS = {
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

test('swapping an implementation is one parameter, inferred; the wrong shape is a type error', () => {
  const wrapping = fullListbox({ ...ARRAYS, neighbor: wrapNeighbor(arrayNeighbor) })
  const measured = fullListbox({ ...ARRAYS, layout: measuredRows })
  const late = fullListbox({ ...ARRAYS, compare: null, find: null, itemsAt: null, locate: null, neighbor: null })
  const [state] = measured.init({
    active: null,
    collection: ['a', 'b'],
    count: 2,
    end: 40,
    groupLabels: {},
    label: null,
    layout: measuredRows.empty(20),
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    threshold: 4,
    width: 100,
  })
  expect(measured.order(state)).toEqual(['a', 'b'])
  expect([wrapping, late].every((one) => typeof one.step === 'function')).toBe(true)

  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Find is no Neighbor
    neighbor: idPrefixFind,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Neighbor is no Find
    find: arrayNeighbor,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: an ItemsAt is no Compare
    compare: arrayItemsAt,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Compare is no ItemsAt
    itemsAt: arrayCompare,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: an ItemsAt is no Locate
    locate: arrayItemsAt,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Gap at a point in a container lands no item in a list
    gap: pointGap,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Gap is no layout
    layout: halfGap,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a selection's `apply` doesn't reorder a collection
    applyOrder: applyIntervals,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a scalar's `apply` doesn't change a selection
    applySelection: applyScalar,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Find over items with texts doesn't read a collection of identities
    find: prefixFind,
  })
  fullListbox({
    ...ARRAYS,
    // @ts-expect-error: a Drop over groups doesn't read a collection of identities
    drop: groupsDrop,
  })
})
