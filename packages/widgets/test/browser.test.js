/**
 * C1 in real browsers: C0's listbox, drawn by the DOM renderer in light DOM and in a shadow root in Chrome, Firefox
 * and WebKit and driven through the script with the browser's real keyboard and mouse, shows after every step what it
 * shows run by the host alone, makes the same changes and announcements, and the DOM read back is the view.
 * @import { Page } from 'playwright-core'
 * @import { Shown, Step } from './test-script.js'
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'
import { SCRIPT, runOn } from './test-script.js'
import { hostTarget } from './test-targets.js'

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

/**
 * @param {readonly Shown[]} shown - What a target showed after each step
 * @returns {readonly unknown[]} The views, changes and announcements in it, which every target shares
 */
function shared(shown) {
  return shown.map((one) => ({ made: one.made, view: one.view }))
}

/**
 * @param {Page} page - The page
 * @param {string} item - An option
 * @param {number} down - How far down it, as a fraction of its height
 * @returns {Promise<Readonly<{ x: number, y: number }>>} Where that is in the viewport
 */
async function pointIn(page, item, down) {
  return page.evaluate(
    async ([option, fraction]) => {
      const listbox = await import('./page-listbox.js')
      return listbox.pointIn(option, fraction)
    },
    /** @type {const} */ ([item, down]),
  )
}

/**
 * Takes one step of the script in the page: keys and the pointer as the browser's real input, the rest in the page
 * @param {Page} page - The page
 * @param {Step} step - The step
 * @returns {Promise<Shown>} What shows after it
 */
async function take(page, step) {
  if (step.do === 'key') {
    const { key } = step
    const held = [key.ctrl ? 'Control+' : '', key.alt ? 'Alt+' : '', key.shift ? 'Shift+' : ''].join('')
    await page.keyboard.press(`${held}${key.key === ' ' ? 'Space' : key.key}`)
  } else if (step.do === 'press') {
    const at = await pointIn(page, step.item, 0.5)
    await page.mouse.click(at.x, at.y)
  } else if (step.do === 'drag') {
    const from = await pointIn(page, step.item, 0.5)
    const to = await pointIn(page, step.before, 0.25)
    await page.mouse.move(from.x, from.y)
    await page.mouse.down()
    await page.mouse.move(to.x, to.y, { steps: 3 })
    await page.mouse.up()
  } else {
    return page.evaluate(async (other) => {
      const listbox = await import('./page-listbox.js')
      return listbox.act(other)
    }, step)
  }
  return page.evaluate(async () => {
    const listbox = await import('./page-listbox.js')
    return listbox.shown()
  })
}

describe.each(BROWSERS)('C1 in a browser (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test.each([false, true])('the DOM renderer (in a shadow root: %p) shows what the host alone does', async (shadow) => {
    const host = hostTarget()
    const expected = shared(runOn(host, SCRIPT))
    host.stop()
    const shown = await withPage({ engine, moduleUrl }, async (page) => {
      await page.evaluate(async (inShadow) => {
        const listbox = await import('./page-listbox.js')
        listbox.start(inShadow)
      }, shadow)
      return SCRIPT.reduce(
        async (/** @type {Promise<readonly Shown[]>} */ before, step) => [...(await before), await take(page, step)],
        Promise.resolve(/** @type {readonly Shown[]} */ ([])),
      )
    })
    for (const [at, one] of shown.entries()) {
      expect({ at, dom: one.dom }).toEqual({ at, dom: one.expected })
    }
    expect(shared(shown)).toEqual(expected)
  })
})
