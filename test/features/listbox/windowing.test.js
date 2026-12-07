import { describe, expect, test } from 'bun:test'

import { fixtureListbox } from './widget.js'

/** @import { FixtureState } from './widget.js' */

const ITEMS = Array.from({ length: 100 }, (_, at) => `item ${String(at)}`)

/**
 * @param {FixtureState} state - The state
 * @returns {readonly (string | number | null)[]} The options drawn
 */
function drawn(state) {
  return fixtureListbox.view(state).root.content.flatMap((one) => ('part' in one ? [one.part.item] : []))
}

describe('windowing, added to the fixture listbox', () => {
  test('a long list draws only the options near the view, and the active one wherever it is', () => {
    let [state] = fixtureListbox.init({ items: ITEMS })
    expect(drawn(state)).toEqual(ITEMS.slice(0, 10))
    ;[state] = fixtureListbox.step(state, { y: 50, type: 'scrolled' })
    expect(drawn(state)).toEqual(ITEMS.slice(45, 60))
    ;[state] = fixtureListbox.step(state, { command: 'next', item: null, now: 0, text: '', type: 'command' })
    expect(drawn(state)).toEqual(['item 0', ...ITEMS.slice(45, 60)])
  })
})
