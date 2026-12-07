import { describe, expect, test } from 'bun:test'

import { part } from '@pterror/interact-behavior/view'

import { declarativeShadowRoot, renderToString } from '../src/ssr.js'
import { FRUIT, NAMING, fruitPicker } from './test-widget.js'

const PRINT = new URL('test-ssr-print.js', import.meta.url).pathname

/**
 * The test widget's server HTML, rendered in a process with no DOM
 * @param {'light' | 'shadow'} mode - Where it goes
 * @param {readonly string[]} params - The widget's parameters over the defaults, as test-ssr-print.js takes them
 * @returns {Promise<string>} The HTML
 */
async function printed(mode, params) {
  const run = Bun.spawn([process.execPath, PRINT, mode, ...params], { stderr: 'pipe', stdout: 'pipe' })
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

describe('renderToString', () => {
  test('runs with no DOM, and gives what it gives with one', async () => {
    const [state] = fruitPicker.init(FRUIT)
    const view = fruitPicker.view(state, FRUIT)
    expect(await Promise.all([printed('light', []), printed('shadow', [])])).toEqual([
      renderToString(view, { naming: NAMING, shadow: false }),
      renderToString(view, { naming: NAMING, shadow: true }),
    ])
  })

  test('escapes text, attribute values and default item drawings', () => {
    const root = {
      ...part('root', 'root', null),
      aria: { label: 'a "b" & <c>' },
      content: [{ text: '<script>' }, { collection: 'c', item: '<i>' }],
    }
    expect(renderToString({ focus: null, reveal: null, root }, { naming: NAMING, shadow: false })).toStartWith(
      '<div id="fruit-root" aria-label="a &quot;b&quot; &amp; &lt;c&gt;" data-part="root">&lt;script&gt;<span style="display: contents">&lt;i&gt;</span></div><div role="status"',
    )
  })

  test('draws items with the host’s HTML', () => {
    const root = { ...part('root', 'root', null), content: [{ collection: 'c', item: 1 }] }
    const html = renderToString(
      { focus: null, reveal: null, root },
      { item: (item, collection) => `<b>${collection}${String(item)}</b>`, naming: NAMING, shadow: false },
    )
    expect(html).toContain('<span style="display: contents"><b>c1</b></span>')
  })

  test('a declarative shadow root holds it', () => {
    expect(declarativeShadowRoot('<p></p>')).toBe('<template shadowrootmode="open"><p></p></template>')
  })
})
