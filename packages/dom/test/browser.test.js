/**
 * The DOM renderer in real browsers: focus as state, popups and modality, hydration of server HTML without a change
 * (C8) in light and shadow DOM, a view first drawn out of the page, and axe-core on the test widget.
 * @import { Page } from 'playwright-core'
 * @import { Shown } from './page-dom.js'
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, audit, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'
import { declarativeShadowRoot } from '../src/ssr.js'
import { printed } from './test-printed.js'

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

const OUTSIDE = '<button id="outside">Outside</button>'

/**
 * Draws the widget on the client
 * @param {Page} page - The page
 * @param {boolean} shadow - Whether in a shadow root
 * @param {readonly string[]} flags - Its parameters
 * @returns {Promise<void>} When it is drawn
 */
async function mountClient(page, shadow, flags) {
  await page.evaluate(
    async ([inShadow, given]) => {
      const dom = await import('./page-dom.js')
      dom.mountClient(inShadow, given)
    },
    /** @type {const} */ ([shadow, flags]),
  )
}

/**
 * @param {Page} page - The page
 * @returns {Promise<Shown>} What it shows
 */
async function shown(page) {
  return page.evaluate(async () => {
    const dom = await import('./page-dom.js')
    return dom.shown()
  })
}

/**
 * C1's script, shortened: open with a key, move down, pick with the pointer, open again, close with Escape
 * @param {Page} page - The page
 * @returns {Promise<string>} The widget's markup after
 */
async function script(page) {
  await page.focus('#fruit-trigger')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await page.click('[id="fruit-option.scherry"]')
  await page.keyboard.press('Escape')
  await page.keyboard.press('ArrowDown')
  const after = await shown(page)
  return after.markup
}

describe.each(BROWSERS)('the DOM renderer (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('focus is state: the view moves it, and focus the platform moves comes back', async () => {
    await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      await mountClient(page, false, [])
      await page.focus('#fruit-trigger')
      expect(await shown(page)).toMatchObject({ focus: 'trigger' })
      await page.keyboard.press('ArrowDown')
      expect(await shown(page)).toMatchObject({ focus: 'listbox', focused: 'fruit-listbox', open: true })
      await page.keyboard.press('Escape')
      expect(await shown(page)).toMatchObject({ focus: 'trigger', focused: 'fruit-trigger', open: false })
      await page.focus('#outside')
      expect(await shown(page)).toMatchObject({ focus: null, focused: 'outside' })
    })
  })

  test('a popup is shown in the top layer, against its anchor, and a press outside is a press on no part', async () => {
    await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      await mountClient(page, false, [])
      await page.click('#fruit-trigger')
      expect(await shown(page)).toMatchObject({ open: true })
      const { anchored, listbox, trigger } = await page.evaluate(async () => {
        const dom = await import('./page-dom.js')
        return dom.boxes()
      })
      if (anchored) {
        expect([listbox.left, listbox.top]).toEqual([trigger.left, trigger.bottom])
      }
      await page.mouse.click(600, 500)
      expect(await shown(page)).toMatchObject({ open: false })
    })
  })

  test('a modal popup makes the rest inert and the document still, and gives both back', async () => {
    await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      await mountClient(page, false, ['modal'])
      await page.focus('#fruit-trigger')
      await page.keyboard.press('ArrowDown')
      expect(await shown(page)).toMatchObject({ focused: 'fruit-listbox', inert: true, open: true, overflow: 'hidden' })
      await page.keyboard.press('Escape')
      expect(await shown(page)).toMatchObject({ focused: 'fruit-trigger', inert: false, open: false, overflow: '' })
    })
  })

  test('the host carries the states of the parts drawn once as custom states', async () => {
    await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      await mountClient(page, true, [])
      await page.click('#fruit-trigger')
      expect(await shown(page)).toMatchObject({ open: true, states: ['open'] })
      expect(await page.evaluate(() => document.querySelector('#app')?.matches(':state(open)'))).toBe(true)
    })
  })

  for (const shadow of [false, true]) {
    const where = shadow ? 'shadow' : 'light'
    test(`hydrates server HTML without changing it, in ${where} DOM (C8)`, async () => {
      const flags = ['focus=trigger']
      const html = await printed(where, flags)
      const body = shadow
        ? `<fruit-host id="app">${declarativeShadowRoot(html)}</fruit-host>${OUTSIDE}`
        : `<div id="app">${html}</div>${OUTSIDE}`
      const hydrated = await withPage({ body, engine, moduleUrl }, async (page) => {
        const before = await page.locator('#app').ariaSnapshot()
        const changes = await page.evaluate(async (/** @type {readonly string[]} */ given) => {
          const dom = await import('./page-dom.js')
          return dom.hydrate(given)
        }, flags)
        expect(changes).toEqual([])
        expect(await page.locator('#app').ariaSnapshot()).toBe(before)
        expect(await shown(page)).toMatchObject({ focused: 'fruit-trigger' })
        return script(page)
      })
      const client = await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
        await mountClient(page, shadow, flags)
        return script(page)
      })
      expect(hydrated).toBe(client)
    })
  }

  test('axe-core finds nothing, open or closed', async () => {
    await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      await mountClient(page, false, [])
      expect(await audit(page, '#app')).toEqual([])
      await page.click('#fruit-trigger')
      expect(await audit(page, '#app')).toEqual([])
    })
  })
})

/**
 * @param {string} position - A holder's position
 * @returns {unknown} It in light and shadow DOM, the placed part 30px down it in each
 */
function both(position) {
  return { light: { offset: 30, position }, shadow: { offset: 30, position } }
}

describe.each(BROWSERS)('a part holding placed parts (%s)', (engine) => {
  const moduleUrl = import.meta.url

  /**
   * @param {string} css - The app's stylesheet
   * @returns {Promise<unknown>} How the holder came out, in a fresh page
   */
  const placingUnder = (css) =>
    withPage({ engine, moduleUrl }, (page) =>
      page.evaluate(async (style) => {
        const { placing } = await import('./page-placing.js')
        return placing(style)
      }, css),
    )

  test('is what they are placed against while the app leaves it static, in light and shadow DOM', async () => {
    expect(await placingUnder('')).toEqual(both('relative'))
  })

  test('keeps the app’s position, from a rule with no specificity or in a layer of the app’s', async () => {
    const absolute = ':where([data-part="body"]) { position: absolute } .host::part(body) { position: absolute }'
    expect(await placingUnder(absolute)).toEqual(both('absolute'))
    const sticky = '@layer app { [data-part="body"] { position: sticky } .host::part(body) { position: sticky } }'
    expect(await placingUnder(sticky)).toEqual(both('sticky'))
  })
})

describe.each(BROWSERS)('a view first drawn out of the page (%s)', (engine) => {
  const moduleUrl = import.meta.url

  test('drawn in a template’s document, is placed and shows its modal popup once put in the page', async () => {
    const seen = await withPage({ body: OUTSIDE, engine, moduleUrl }, async (page) => {
      const threw = await page.evaluate(async () => {
        const { drawDetached } = await import('./page-detached.js')
        return drawDetached()
      })
      await page.evaluate(async () => {
        const { putInPage } = await import('./page-detached.js')
        putInPage()
      })
      // The platform finds the target in the page within a frame
      await page.waitForFunction(() => document.querySelector('#d-dialog')?.matches(':popover-open'), null, {
        timeout: 2000,
      })
      const after = await page.evaluate(async () => {
        const { seen: drawn } = await import('./page-detached.js')
        return drawn()
      })
      return { ...after, threw }
    })
    expect(seen).toEqual({ position: 'relative', shown: true, threw: null })
  })
})
