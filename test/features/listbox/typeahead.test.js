import { describe, expect, test } from 'bun:test'

import { fixtureListbox } from './widget.js'

describe('typeahead, added to the fixture listbox', () => {
  test('typed text makes the option it starts active, and the prefix clears after a pause', () => {
    let [state] = fixtureListbox.init({ items: ['apple', 'banana', 'blueberry'] })
    ;[state] = fixtureListbox.step(state, { command: 'type', item: null, now: 0, text: 'b', type: 'command' })
    ;[state] = fixtureListbox.step(state, { command: 'type', item: null, now: 100, text: 'l', type: 'command' })
    expect(fixtureListbox.view(state).root.aria['activedescendant']).toEqual({ item: 'blueberry', part: 'option' })
    expect(fixtureListbox.view(state).root.states['typing']).toBe(true)
    ;[state] = fixtureListbox.step(state, { now: 700, type: 'time' })
    expect(fixtureListbox.view(state).root.states['typing']).toBe(false)
  })
})
