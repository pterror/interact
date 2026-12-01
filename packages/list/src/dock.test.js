import { describe, expect, test } from 'bun:test'

import { dock } from './dock.js'

describe('dock', () => {
  test('docks items to the sides in order, the last filling what is left', () => {
    /** @type {Readonly<Record<string, readonly ['left' | 'right' | 'top' | 'bottom' | 'fill', number]>>} */
    const panels = {
      bar: ['top', 30],
      body: ['fill', 0],
      side: ['left', 200],
      status: ['bottom', 20],
      tools: ['right', 50],
    }
    const layout = dock({
      extentOf: (key) => panels[key]?.[1] ?? 0,
      keys: () => ['bar', 'side', 'tools', 'status', 'body'],
      sideOf: (key) => panels[key]?.[0] ?? 'fill',
      size: () => ({ height: 400, width: 800 }),
      watch: () => () => undefined,
    })
    expect(['bar', 'side', 'tools', 'status', 'body', 'gone'].map((key) => layout.place(key))).toEqual([
      { height: 30, width: 800, x: 0, y: 0 },
      { height: 370, width: 200, x: 0, y: 30 },
      { height: 370, width: 50, x: 750, y: 30 },
      { height: 20, width: 550, x: 200, y: 380 },
      { height: 350, width: 550, x: 200, y: 30 },
      { height: 0, width: 0, x: 0, y: 0 },
    ])
  })
})
