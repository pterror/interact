/**
 * The adapter for Solid 1.8+: `solid-js`, with its DOM runtime `solid-js/web`.
 */

import {
  batch,
  createComponent,
  createComputed,
  createEffect,
  createMemo,
  createRenderEffect,
  createSignal,
  getListener,
  mapArray,
  mergeProps,
  on,
  onCleanup,
  onMount,
  untrack,
} from 'solid-js'
import { Dynamic, isServer } from 'solid-js/web'

/** @import { Adapter } from '../adapter.js' */

/**
 * An attribute as Solid 1 props name it: `style` as an attribute (Solid 1 sets a style prop even while hydrating), and
 * the boolean attributes (`hidden`, `autofocus`, `disabled`, `readonly`) as the boolean properties it sets them as: an
 * empty string set as `disabled` would leave a field enabled
 * @param {readonly [string, string]} attribute - The attribute and its value
 * @returns {readonly [string, string | boolean]} The prop and its value
 */
function attributeProp([name, value]) {
  if (name === 'style') {
    return ['attr:style', value]
  }
  return [name, BOOLEAN_ATTRIBUTES.has(name) ? true : value]
}

/** The attributes the DOM renderer gives as present or absent, which Solid sets as boolean properties */
const BOOLEAN_ATTRIBUTES = new Set(['autofocus', 'disabled', 'hidden', 'readonly'])

/** @type {Adapter} */
const adapter = {
  attributes: (attributes) => Object.fromEntries(attributes.map((attribute) => attributeProp(attribute))),
  batch: (run) => {
    batch(run)
  },
  contents: (list, map) =>
    isServer ? () => list().map((value, index) => map(value, () => index)) : mapArray(list, map),
  effect: (compute, apply, defer) => {
    createEffect(on(compute, apply, { defer }))
  },
  element: (tag, ...sources) => createComponent(Dynamic, mergeProps(...sources, { component: tag })),
  isServer,
  memo: (compute, equals) => createMemo(compute, undefined, { equals }),
  merge: (...sources) => mergeProps(...sources),
  renderEffect: (compute, apply, defer) => {
    createRenderEffect(on(compute, apply, { defer }))
  },
  settled: (run) => {
    onMount(() => {
      const stop = run()
      if (stop !== undefined) {
        onCleanup(stop)
      }
    })
  },
  signal: (value) => {
    const [get, set] = createSignal(value)
    return [
      get,
      (next) => {
        set(() => next)
      },
    ]
  },
  tracking: () => getListener() !== null,
  watch: (compute, apply) => {
    createComputed(() => {
      const value = compute()
      untrack(() => {
        apply(value)
      })
    })
  },
}

export { adapter }
