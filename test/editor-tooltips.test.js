/**
 * An editor's tooltips in every browser: suggestions, a hover tooltip and a tooltip the page adds itself are each drawn
 * in the editor's open popover, inside the editor in the DOM, placed at what they are shown for, and on top of a box
 * that clips the editor and of an element painted over it; the popover closes when no tooltip is left.
 * @import { Page } from 'playwright-core'
 * @import { TooltipState } from './page-editor-tooltips.js'
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, startBrowsers, stopBrowsers, withPage } from './browser.js'

/** Longer than CodeMirror's hover delay and its measuring */
const SETTLE_MS = 400
/** How far from what it is shown for a tooltip may start, in CSS pixels */
const NEAR_PX = 8

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

/**
 * The tooltips shown, once placed
 * @param {Page} page - The page
 * @returns {Promise<TooltipState[]>} Each
 */
async function snapshot(page) {
  await page.waitForTimeout(SETTLE_MS)
  return page.evaluate(async () => {
    const tooltips = await import('./page-editor-tooltips.js')
    return tooltips.tooltipsState()
  })
}

/**
 * Whether a tooltip is shown as the top layer shows it, where it belongs
 * @param {TooltipState} tooltip - The tooltip
 * @returns {boolean} Whether it is in an open popover in the editor, on top and starting near what it is shown for
 */
function inTopLayerAtAnchor(tooltip) {
  return (
    tooltip.open &&
    tooltip.inEditor &&
    tooltip.onTop &&
    Math.abs(tooltip.below) <= NEAR_PX &&
    Math.abs(tooltip.across) <= NEAR_PX
  )
}

describe.each(BROWSERS)('an editor’s tooltips, in %s', (engine) => {
  test('are in a popover, placed at what they are shown for, over what clips or covers the editor', async () => {
    await withPage({ engine, moduleUrl: import.meta.url }, async (page) => {
      await page.evaluate(async () => {
        const tooltips = await import('./page-editor-tooltips.js')
        tooltips.mountEditor()
        tooltips.suggest()
      })
      const suggested = await snapshot(page)
      expect(suggested.map((tooltip) => tooltip.kind)).toEqual(['suggestions'])
      expect(suggested.filter((tooltip) => !inTopLayerAtAnchor(tooltip))).toEqual([])

      await page.keyboard.press('Escape')
      await page.evaluate(async () => {
        const tooltips = await import('./page-editor-tooltips.js')
        tooltips.pinAtStart(true)
      })
      const pinned = await snapshot(page)
      expect(pinned.map((tooltip) => tooltip.kind)).toEqual(['pinned'])
      expect(pinned.filter((tooltip) => !inTopLayerAtAnchor(tooltip))).toEqual([])

      const word = await page.evaluate(async () => {
        const tooltips = await import('./page-editor-tooltips.js')
        tooltips.pinAtStart(false)
        return tooltips.firstWord()
      })
      await page.mouse.move(word.x, word.y)
      const hovered = await snapshot(page)
      expect(hovered.map((tooltip) => tooltip.kind)).toEqual(['hover'])
      expect(hovered.filter((tooltip) => !inTopLayerAtAnchor(tooltip))).toEqual([])
    })
  })

  test('closes the popover when no tooltip is left', async () => {
    await withPage({ engine, moduleUrl: import.meta.url }, async (page) => {
      await page.evaluate(async () => {
        const tooltips = await import('./page-editor-tooltips.js')
        tooltips.mountEditor()
        tooltips.pinAtStart(true)
      })
      const shown = await snapshot(page)
      expect(shown.map((tooltip) => tooltip.open)).toEqual([true])
      expect(
        await page.evaluate(() => {
          const open = document.querySelector(':popover-open')
          return open !== null && open.parentElement?.classList.contains('cm-editor') === true
        }),
      ).toBe(true)
      await page.evaluate(async () => {
        const tooltips = await import('./page-editor-tooltips.js')
        tooltips.pinAtStart(false)
      })
      expect(await snapshot(page)).toEqual([])
      expect(await page.evaluate(() => document.querySelectorAll(':popover-open').length)).toBe(0)
    })
  })
})
