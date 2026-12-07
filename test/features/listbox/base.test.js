import { describe, expect, test } from 'bun:test'

import { fixtureListbox } from './widget.js'

/** @import { FixtureCommand, FixtureState } from './widget.js' */

const ITEMS = ['apple', 'banana', 'cherry']

/**
 * The fixture after commands
 * @param {readonly FixtureCommand[]} commands - The commands
 * @returns {FixtureState} Its state
 */
function after(commands) {
  return commands.reduce(
    (state, command) => fixtureListbox.step(state, { command, item: null, now: 0, text: '', type: 'command' })[0],
    fixtureListbox.init({ items: ITEMS })[0],
  )
}

describe('the fixture listbox', () => {
  test('moves the active option and toggles it', () => {
    const view = fixtureListbox.view(after(['next', 'next', 'toggle', 'previous']))
    expect(view.root.aria['activedescendant']).toEqual({ item: 'apple', part: 'option' })
    const banana = view.root.content.find((one) => 'part' in one && one.part.item === 'banana')
    expect(banana !== undefined && 'part' in banana ? banana.part.states['selected'] : null).toBe(true)
  })
})
