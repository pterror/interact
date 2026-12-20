/**
 * The ready widgets beside the listbox as custom elements in real browsers, where the page lays them out: a slider's
 * thumb follows a real pointer pressed and dragged along its measured track, and its keys move it; axe-core finds no
 * problem with it.
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, audit, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

/** A slider in light DOM, its track 200 px wide from 0 to 10, styled as an app would */
const SLIDER = `<style>
  [data-part='slider'] { position: relative; inline-size: 200px; block-size: 20px; margin: 40px; }
  [data-part='thumb'] { inline-size: 10px; block-size: 20px; translate: -50% 0; background: black; }
</style>
<interact-slider light id="volume" max="10" label="Volume" default-value="2"></interact-slider>`

describe.each(BROWSERS)('the slider element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('follows a pointer along its measured track, and its keys', async () => {
    const { afterDrag, afterKey, afterPress, problems } = await withPage(
      { body: SLIDER, engine, moduleUrl },
      async (page) => {
        await page.evaluate(async () => {
          const slider = await import('../src/slider.js')
          slider.defineSlider()
        })
        const thumb = page.locator('[role="slider"]')
        await thumb.waitFor()
        const track = await page.locator('[data-part="slider"]').boundingBox()
        if (track === null) {
          throw new Error('the track has no box')
        }
        const y = track.y + track.height / 2
        await page.mouse.move(track.x + 150, y)
        await page.mouse.down()
        await page.waitForFunction(() => document.activeElement?.getAttribute('aria-valuenow') === '8')
        const pressed = await thumb.getAttribute('aria-valuenow')
        await page.mouse.move(track.x + 100, y, { steps: 4 })
        await page.mouse.move(track.x + 50, y, { steps: 4 })
        await page.mouse.up()
        const dragged = await thumb.getAttribute('aria-valuenow')
        await page.keyboard.press('ArrowRight')
        const keyed = await thumb.getAttribute('aria-valuenow')
        return {
          afterDrag: dragged,
          afterKey: keyed,
          afterPress: pressed,
          problems: await audit(page, 'interact-slider'),
        }
      },
    )
    expect({ afterDrag, afterKey, afterPress, problems }).toEqual({
      afterDrag: '3',
      afterKey: '4',
      afterPress: '8',
      problems: [],
    })
  }, 30_000)
})
