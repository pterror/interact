/**
 * C4's app with a listbox (docs/architecture.md): the ready listbox over an array, with its default bindings and
 * messages, drawn by the DOM renderer in light DOM. What C4 bundles to see what an app that shows a listbox pays.
 */

import { bindings, defaultTiming } from '../../packages/bindings/src/bindings.js'
import { render } from '../../packages/dom/src/render.js'
import { arrayListbox } from '../../packages/widgets/src/array-listbox.js'
import { listboxBindings, listboxSyntax } from '../../packages/widgets/src/listbox-bindings.js'
import { listboxMessages } from '../../packages/widgets/src/listbox-messages.js'
import { runWithBindings } from '../../packages/widgets/src/run-with-bindings.js'

/** @import { RendererInput } from '../../packages/widgets/src/run-with-bindings.js' */

const OPTIONS = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']

/** A row's height and the listbox's width, in CSS pixels */
const HEIGHT = 24
const WIDTH = 200

const host = document.createElement('div')
document.body.append(host)

const [bound] = bindings.init({
  ...defaultTiming,
  syntax: { ...listboxSyntax, mac: navigator.platform.startsWith('Mac') },
  tables: [listboxBindings],
})

/**
 * The runner, once made: the renderer reports input from its first draw, which happens while the runner is made
 * @type {{ input: (input: RendererInput) => boolean } | null}
 */
let started = null

const drawing = render({
  input: (input) => {
    if (started?.input(input) === true) {
      drawing.effect({ type: 'preventDefault' })
    }
  },
  messages: listboxMessages,
  naming: { outside: {}, prefix: 'fruit' },
  target: host,
})

started = runWithBindings({
  bindings,
  bound,
  effect: (effect) => {
    drawing.effect(effect)
  },
  implementations: {},
  now: () => performance.now(),
  params: {
    active: null,
    collection: OPTIONS,
    count: OPTIONS.length,
    end: 5 * HEIGHT,
    label: 'Fruit',
    layout: { height: HEIGHT },
    overscan: 1,
    pause: 500,
    selected: [],
    start: 0,
    threshold: HEIGHT / 4,
    width: WIDTH,
  },
  schedule: (at, run) => {
    const timer = setTimeout(run, Math.max(0, at - performance.now()))
    return () => {
      clearTimeout(timer)
    }
  },
  view: drawing.draw,
  widget: arrayListbox,
})
