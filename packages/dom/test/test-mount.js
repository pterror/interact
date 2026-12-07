/**
 * Runs the test widget in a page: the behavior host runs it, the DOM renderer draws it and reports its input.
 */

import { host } from '@pterror/interact-behavior/host'

import { render } from '../src/render.js'
import { NAMING, fruitImplementations, fruitPicker } from './test-widget.js'

/** @import { View } from '@pterror/interact-behavior/view' */
/** @import { DomInput } from '../src/input.js' */
/** @import { States } from '../src/platform.js' */
/** @import { FruitInput, FruitParams } from './test-widget.js' */

/**
 * Where the widget is drawn and how
 * @typedef {Readonly<{
 *   target: Element | ShadowRoot,
 *   params: FruitParams,
 *   hydrate?: boolean,
 *   states?: States,
 * }>} MountOptions
 */

/**
 * Draws and runs the test widget
 * @param {MountOptions} options - Where and how
 * @returns {Readonly<{
 *   send: (input: FruitInput) => void,
 *   inputs: readonly DomInput[],
 *   views: readonly View[],
 *   renderer: ReturnType<typeof render>,
 *   stop: () => void,
 * }>} Sending it input as if from elsewhere, what the renderer reported, the views drawn, the renderer, and stopping
 */
function mountFruit(options) {
  /** @type {DomInput[]} */
  const inputs = []
  /** @type {View[]} */
  const views = []
  /** @type {((input: FruitInput) => void) | undefined} */
  let send = undefined
  const renderer = render({
    hydrate: options.hydrate ?? false,
    input: (input) => {
      inputs.push(input)
      send?.(input)
    },
    item: (item, _collection, holder, hydrated) => {
      if (!hydrated) {
        holder.textContent = String(item)
      }
    },
    messages: { active: (values) => `${String(values['item'])} active` },
    now: () => 0,
    naming: NAMING,
    target: options.target,
    ...(options.states === undefined ? {} : { states: options.states }),
  })
  const run = host(fruitPicker, options.params, {
    effect: (effect) => {
      renderer.effect(effect)
    },
    implementations: fruitImplementations(options.params.items),
    now: () => 0,
    schedule: () => () => {},
    time: () => /** @type {const} */ ({ type: 'stop' }),
    view: (view) => {
      views.push(view)
      renderer.draw(view)
    },
  })
  send = run.send
  return {
    inputs,
    renderer,
    send: run.send,
    stop: () => {
      run.stop()
      renderer.stop()
    },
    views,
  }
}

export { mountFruit }
