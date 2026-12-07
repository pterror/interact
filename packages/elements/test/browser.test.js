/**
 * The ready listbox element in real browsers. C8: its server HTML (rendered with no DOM, in a declarative shadow root
 * and in light DOM) is loaded by the page and hydrated when the element is defined, with no change to the DOM and the
 * same accessibility tree, and C1's script then shows what the host alone shows, as it does on a page that drew it on
 * the client. The custom states it has through the script are those its Custom Elements Manifest lists.
 * @import { Run } from './page-elements.js'
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { BROWSERS, BROWSER_SETUP_MS, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'
import { declared } from './test-manifest.js'

beforeAll(startBrowsers, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

const PRINT = new URL('test-print.js', import.meta.url).pathname
/** How long a run of the script in a page may take */
const RUN_MS = 30_000

/**
 * The element's server HTML, rendered by test-print.js in a process of its own, where there is no DOM
 * @param {boolean} light - Whether it draws in light DOM
 * @returns {Promise<string>} The HTML
 * @throws {Error} If rendering failed
 */
async function printed(light) {
  const run = Bun.spawn([process.execPath, PRINT, light ? 'light' : 'shadow'], { stderr: 'pipe', stdout: 'pipe' })
  const [html, errors, code] = await Promise.all([
    new Response(run.stdout).text(),
    new Response(run.stderr).text(),
    run.exited,
  ])
  if (code !== 0) {
    throw new Error(errors)
  }
  return html
}

describe.each(BROWSERS)('the listbox element (%s)', (engine) => {
  const moduleUrl = import.meta.url

  for (const light of [false, true]) {
    const where = light ? 'light DOM' : 'a declarative shadow root'
    test(
      `hydrates server HTML in ${where} with no change, then runs C1's script as on the client (C8)`,
      async () => {
        const html = await printed(light)
        const { after, before, run } = await withPage({ body: html, engine, moduleUrl }, async (page) => {
          const element = page.locator('interact-full-listbox')
          const snapshot = await element.ariaSnapshot()
          const running = page.evaluate(async (inLight) => {
            const elements = await import('./page-elements.js')
            return elements.hydrated(inLight)
          }, light)
          await page.waitForFunction(() => document.documentElement.dataset['hydrated'] !== undefined)
          const hydratedSnapshot = await element.ariaSnapshot()
          await page.evaluate(async () => {
            const elements = await import('./page-elements.js')
            elements.resume()
          })
          return { after: hydratedSnapshot, before: snapshot, run: await running }
        })
        expect(run.changes).toEqual([])
        expect(after).toBe(before)
        expect(run.shown).toEqual(run.expected)
        const client = await withPage({ engine, moduleUrl }, async (page) =>
          page.evaluate(async (inLight) => {
            const elements = await import('./page-elements.js')
            return elements.client(inLight)
          }, light),
        )
        expect(run.shown).toEqual(client.shown)
      },
      RUN_MS,
    )
  }

  test(
    'has the custom states its manifest lists, and no others',
    async () => {
      /** @type {Run} */
      const run = await withPage({ engine, moduleUrl }, async (page) =>
        page.evaluate(async () => {
          const elements = await import('./page-elements.js')
          return elements.client(false)
        }),
      )
      const { cssStates: listed } = await declared('interact-full-listbox')
      expect(run.shown).toEqual(run.expected)
      expect((run.seen['states'] ?? []).filter((state) => !listed.includes(state))).toEqual([])
      expect(run.seen['states']?.length ?? 0).toBeGreaterThan(0)
    },
    RUN_MS,
  )
})
