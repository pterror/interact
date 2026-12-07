import { describe, expect, test } from 'bun:test'

import { fixtureListbox } from './widget.js'

/** @import { FixtureState } from './widget.js' */

/**
 * @param {FixtureState} state - The state
 * @param {'down' | 'move' | 'up'} phase - What the pointer does
 * @param {number} y - Where, from the listbox's top
 * @returns {readonly [FixtureState, readonly unknown[]]} The state after, and what it made
 */
function pointer(state, phase, y) {
  return fixtureListbox.step(state, { button: 0, item: 'cherry', phase, pointer: 1, type: 'pointer', x: 1, y })
}

describe('reorder by drag, added to the fixture listbox', () => {
  test('a press on an option that moves drags it, and its release reorders it optimistically', () => {
    let [state] = fixtureListbox.init({ items: ['apple', 'banana', 'cherry'] })
    ;[state] = pointer(state, 'down', 2.5)
    ;[state] = pointer(state, 'move', 0.25)
    expect(fixtureListbox.view(state).root.states['dragging']).toBe(true)
    const [dropped, made] = pointer(state, 'up', 0.25)
    expect(made).toContainEqual({
      id: 1,
      op: { after: false, item: 'cherry', target: 'apple', type: 'reorder' },
      type: 'change',
    })
    const order = fixtureListbox.view(dropped).root.content.flatMap((one) => ('part' in one ? [one.part.item] : []))
    expect(order).toEqual(['cherry', 'apple', 'banana'])
  })
})
