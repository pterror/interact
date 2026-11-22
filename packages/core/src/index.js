/**
 * interact's core, as a proof: the contract, composition, the pending-change rule, five widgets, the host (with list
 * sources and announcement messages), the page binding web renderers share, what generated components share, and the
 * DOM and terminal renderers.
 */

export {
  descriptionAt,
  formValue,
  hostOptions,
  inForm,
  initialUncontrolled,
  isUncontrolled,
  itemSources,
  itemsProp,
  outsideElement,
  outsideIds,
  propsAt,
  resolveProps,
  route,
  uncontrolledAt,
  widgetProps,
  withUncontrolled,
} from './components.js'
export { compose, deliver, isRecord, resolve, same, start } from './compose.js'
export { part, ref } from './contract.js'
export { dialog } from './dialog.js'
export { prefixedIds } from './dom-ids.js'
export { renderDom } from './dom.js'
export { arraySource, host } from './host.js'
export { list } from './list.js'
export { menu } from './menu.js'
export { change, optimisticValue, pending, reject, syncFromProps } from './pending.js'
export { reorderList } from './reorder.js'
export { select } from './select.js'
export { identity } from './target.js'
export { layout, parseInput, renderTerminal } from './terminal.js'
export { ARIA_STATES, attributesOf, elementFor, idOf, itemText, page, partName, statesOf } from './web.js'
export { announcement, englishMessages, formatMessage } from './messages.js'

/** @typedef {import('./contract.js').Key} Key */
/** @typedef {import('./components.js').Description} Description */
/** @typedef {import('./components.js').ResolvedProps} ResolvedProps */
/** @typedef {import('./components.js').Uncontrolled} Uncontrolled */
/** @typedef {import('./components.js').HostProps} HostProps */
/** @typedef {import('./components.js').Item} Item */
/** @template P @template {string} S @typedef {import('./components.js').Sourced<P, S>} Sourced */
/** @typedef {import('./components.js').Names} Names */
/** @typedef {import('./components.js').OutsideRef} OutsideRef */
/** @typedef {import('./components.js').Props} Props */
/** @typedef {import('./components.js').Routed} Routed */
/** @typedef {import('./compose.js').AnyWidget} AnyWidget */
/** @template W @typedef {import('./compose.js').PropsOf<W>} PropsOf */
/** @template W @typedef {import('./compose.js').EffectOf<W>} EffectOf */
/** @typedef {import('./contract.js').Ref} Ref */
/** @typedef {import('./compose.js').Node} Node */
/** @typedef {import('./compose.js').Out} Out */
/** @typedef {import('./host.js').Host} Host */
/** @typedef {import('./host.js').Source} Source */
/** @typedef {import('./web.js').Naming} Naming */
/** @typedef {import('./web.js').Page} Page */
/** @typedef {import('./web.js').PageOptions} PageOptions */
/** @typedef {import('./messages.js').Messages} Messages */
