/**
 * C8 for React in real browsers: the ready listbox React renders on a server (Bun, no DOM) is loaded in Chrome,
 * Firefox and WebKit and hydrated with no change to the DOM, and C1's script then shows after every step what it shows
 * drawn on the client. (The platform measures the listbox in a browser, so its window follows the page's layout; C1's
 * comparison with behavior's host alone runs in happy-dom, src/listbox.test.js.) And React's select, drawn a frame after
 * its widget made each view, takes keys when focus leaves and comes back in between. The pages' modules are bundled for
 * the browser here, since React ships CommonJS.
 * @import { Page } from 'playwright-core'
 * @import { Shown } from '@pterror/interact-widgets/test/test-components'
 * @import { Step } from '@pterror/interact-widgets/test/test-script'
 */

import { afterAll, beforeAll, describe, expect, test } from 'bun:test'

import { C1_PROPS } from '@pterror/interact-widgets/test/test-components'
import { SCRIPT } from '@pterror/interact-widgets/test/test-script'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'

import { BROWSERS, BROWSER_SETUP_MS, startBrowsers, stopBrowsers, withPage } from '../../../test/browser.js'
import { FullListbox } from '../src/full-listbox.js'

const ROOT = new URL('../../..', import.meta.url).pathname
const PAGES = `${ROOT}node_modules/.cache/interact-react-pages`
/** The bundled page module, as the page imports it */
const PAGE = `/${PAGES.slice(ROOT.length)}/page-listbox.js`
/** The bundled select page's module, as the page imports it */
const SELECT_PAGE = `/${PAGES.slice(ROOT.length)}/page-select.js`
/** The bundled page of widgets focused before they listen, as the page imports it */
const FOCUSED_PAGE = `/${PAGES.slice(ROOT.length)}/page-focused.js`
/** How long two pages may take to run the script, each step a round trip to the browser */
const PAGES_MS = 30_000

beforeAll(async () => {
  const built = await Bun.build({
    define: { 'process.env.NODE_ENV': '"development"' },
    entrypoints: [
      new URL('page-listbox.js', import.meta.url).pathname,
      new URL('page-select.js', import.meta.url).pathname,
      new URL('page-focused.js', import.meta.url).pathname,
    ],
    format: 'esm',
    outdir: PAGES,
    target: 'browser',
  })
  if (!built.success) {
    throw new AggregateError(built.logs, 'the page did not bundle')
  }
  await startBrowsers()
}, BROWSER_SETUP_MS)
afterAll(stopBrowsers, BROWSER_SETUP_MS)

/**
 * Takes one step of the script in the page: keys with the browser's real keyboard, the rest in the page
 * @param {Page} page - The page
 * @param {Step} step - The step
 * @returns {Promise<Shown>} What shows after it
 */
async function take(page, step) {
  if (step.do === 'key') {
    const { key } = step
    const held = [key.ctrl ? 'Control+' : '', key.alt ? 'Alt+' : '', key.shift ? 'Shift+' : ''].join('')
    await page.keyboard.press(`${held}${key.key === ' ' ? 'Space' : key.key}`)
    return page.evaluate(async (module) => {
      /** @type {typeof import('./page-listbox.js')} */
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-listbox.js, bundled
      const listbox = await import(module)
      return listbox.shown()
    }, PAGE)
  }
  return page.evaluate(
    async ([module, other]) => {
      /** @type {typeof import('./page-listbox.js')} */
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-listbox.js, bundled
      const listbox = await import(module)
      return listbox.act(other)
    },
    /** @type {const} */ ([PAGE, step]),
  )
}

/**
 * Draws the listbox in a page and runs the script
 * @param {Page} page - The page
 * @param {string} [html] - Server HTML to hydrate; without it, it draws on the client
 * @returns {Promise<Readonly<{ changes: readonly string[], shown: readonly Shown[] }>>} The changes hydrating made,
 *   and what shows after each step
 */
async function run(page, html) {
  const changes = await page.evaluate(
    async ([module, given]) => {
      /** @type {typeof import('./page-listbox.js')} */
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-listbox.js, bundled
      const listbox = await import(module)
      return listbox.start(given)
    },
    /** @type {const} */ ([PAGE, html]),
  )
  /** @type {Shown[]} */
  const shown = []
  for (const step of SCRIPT) {
    // oxlint-disable-next-line no-await-in-loop -- each step lands before the next is taken
    shown.push(await take(page, step))
  }
  return { changes, shown }
}

describe.each(BROWSERS)('C8: React’s server HTML in a browser (%s)', (engine) => {
  test(
    'hydrates with no change, and the script then runs as on the client',
    async () => {
      const html = renderToString(createElement(FullListbox, C1_PROPS))
      const moduleUrl = import.meta.url
      const hydrated = await withPage({ engine, moduleUrl }, async (page) => run(page, html))
      const client = await withPage({ engine, moduleUrl }, async (page) => run(page))
      expect(hydrated.changes).toEqual([])
      expect(hydrated.shown).toEqual(client.shown)
    },
    PAGES_MS,
  )
})

/**
 * Runs one of the select page's functions in the page
 * @param {Page} page - The page
 * @param {'start' | 'awayAndBack' | 'expanded'} name - The function
 * @returns {Promise<boolean | void>} What it returned
 */
async function inSelectPage(page, name) {
  return page.evaluate(
    async ([module, what]) => {
      /** @type {typeof import('./page-select.js')} */
      // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-select.js, bundled
      const select = await import(module)
      return select[what]()
    },
    /** @type {const} */ ([SELECT_PAGE, name]),
  )
}

describe.each(BROWSERS)('React’s select in a browser (%s)', (engine) => {
  test('takes keys when focus leaves it and comes back before React draws again, after a choice', async () => {
    const moduleUrl = import.meta.url
    const expanded = await withPage({ body: '<input id="outside">', engine, moduleUrl }, async (page) => {
      await inSelectPage(page, 'start')
      await page.focus('#fruit-trigger')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('ArrowDown')
      await page.keyboard.press('Enter')
      await inSelectPage(page, 'awayAndBack')
      await page.keyboard.press('ArrowDown')
      return inSelectPage(page, 'expanded')
    })
    expect(expanded).toBe(true)
  })
})

describe.each(BROWSERS)('React’s widgets focused before they listen, in a browser (%s)', (engine) => {
  const moduleUrl = import.meta.url
  for (const [which, key] of /** @type {const} */ ([
    ['button', 'Enter'],
    ['combobox', 'ArrowDown'],
  ])) {
    test(`the ${which} takes keys at once`, async () => {
      const seen = await withPage({ body: '', engine, moduleUrl }, async (page) => {
        await page.evaluate(
          async ([module, what]) => {
            /** @type {typeof import('./page-focused.js')} */
            // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
            const focused = await import(module)
            await focused.start(what)
          },
          /** @type {const} */ ([FOCUSED_PAGE, which]),
        )
        await page.keyboard.press(key)
        return page.evaluate(async (module) => {
          /** @type {typeof import('./page-focused.js')} */
          // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
          const focused = await import(module)
          return focused.shown()
        }, FOCUSED_PAGE)
      })
      expect(seen).toEqual(
        which === 'button'
          ? { expanded: 'none', focused: 'button', presses: 1 }
          : { expanded: 'true', focused: 'input', presses: 0 },
      )
    })
  }
})

describe.each(BROWSERS)('React’s text field in a browser (%s)', (engine) => {
  test('takes a replacement of its whole text, as fill() makes, in place of the text it had', async () => {
    const moduleUrl = import.meta.url
    const value = await withPage({ body: '', engine, moduleUrl }, async (page) => {
      await page.evaluate(async (module) => {
        /** @type {typeof import('./page-focused.js')} */
        // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
        const focused = await import(module)
        await focused.startField()
      }, FOCUSED_PAGE)
      const field = page.locator('input')
      await field.fill('Grace')
      await field.fill('Grace Hopper')
      await page.evaluate(async (module) => {
        /** @type {typeof import('./page-focused.js')} */
        // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
        const focused = await import(module)
        await focused.settled()
      }, FOCUSED_PAGE)
      return field.inputValue()
    })
    expect(value).toBe('Grace Hopper')
  })
})

describe.each(BROWSERS)('React’s button started in a document of its own, in a browser (%s)', (engine) => {
  test('takes focus, keys and presses once it is moved into the page', async () => {
    const moduleUrl = import.meta.url
    const seen = await withPage({ body: '', engine, moduleUrl }, async (page) => {
      await page.evaluate(async (module) => {
        /** @type {typeof import('./page-focused.js')} */
        // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
        const focused = await import(module)
        await focused.startDetached()
      }, FOCUSED_PAGE)
      await page.focus('button')
      await page.keyboard.press('Enter')
      await page.click('button')
      return page.evaluate(async (module) => {
        /** @type {typeof import('./page-focused.js')} */
        // oxlint-disable-next-line typescript/no-unsafe-assignment -- the module is this directory's page-focused.js, bundled
        const focused = await import(module)
        return focused.shown()
      }, FOCUSED_PAGE)
    })
    expect(seen).toEqual({ expanded: 'none', focused: 'button', presses: 2 })
  })
})
