/**
 * A part holding a placed part, drawn in a browser page in light DOM and in a shadow root under the app's style, for
 * the renderer's browser tests: where the part is placed, and how its holder is positioned.
 */

import { part } from '@pterror/interact-behavior/view'

import { render } from '../src/render.js'

/**
 * How the holder came out in each: its computed `position`, and the placed part's offset from the holder's top
 * @typedef {Readonly<{ position: string, offset: number }>} Placing
 */

/** A holder, holding a row placed 30px down it */
const VIEW = {
  focus: null,
  reveal: null,
  root: {
    ...part('body', 'body', null),
    content: [
      {
        part: {
          ...part('row', 'row', null),
          content: [{ text: 'row' }],
          geometry: { rect: { height: 10, width: 50, x: 0, y: 30 }, span: null, translate: null },
        },
      },
    ],
  },
}

/**
 * @param {Element | ShadowRoot} target - Where the view is drawn
 * @returns {Placing} How its holder came out
 * @throws {Error} If the view isn't drawn
 */
function placingIn(target) {
  render({ input: () => {}, naming: { outside: {}, prefix: 'p' }, target }).draw(VIEW)
  const holder = target.querySelector('#p-body')
  const row = target.querySelector('#p-row')
  if (holder === null || row === null) {
    throw new Error('not drawn')
  }
  return {
    offset: Math.round(row.getBoundingClientRect().top - holder.getBoundingClientRect().top),
    position: getComputedStyle(holder).position,
  }
}

/**
 * Draws the view in light DOM and in a shadow root, under a stylesheet of the app's
 * @param {string} css - The app's stylesheet (light DOM hooks, and `::part()` for the shadow root's)
 * @returns {Readonly<{ light: Placing, shadow: Placing }>} How the holder came out in each
 */
function placing(css) {
  const style = document.createElement('style')
  style.textContent = css
  document.head.append(style)
  const light = document.createElement('div')
  const host = document.createElement('div')
  host.className = 'host'
  document.body.append(light, host)
  return { light: placingIn(light), shadow: placingIn(host.attachShadow({ mode: 'open' })) }
}

export { placing }
