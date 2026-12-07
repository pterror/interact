import { describe, expect, test } from 'bun:test'

import { part } from '@pterror/interact-behavior/view'

import { declarativeShadowRoot, renderToString } from '../src/ssr.js'
import { printed } from './test-printed.js'
import { FRUIT, NAMING, fruitPicker } from './test-widget.js'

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
