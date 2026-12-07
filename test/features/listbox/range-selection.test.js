import { describe, expect, test } from 'bun:test'

import { fixtureListbox } from './widget.js'

/** @import { FixtureCommand } from './widget.js' */

describe('range selection, added to the fixture listbox', () => {
  test('Shift with Down selects from the anchor to the active option', () => {
    /** @type {readonly FixtureCommand[]} */
    const commands = ['next', 'toggle', 'extendNext', 'extendNext']
    const state = commands.reduce(
      (now, command) => fixtureListbox.step(now, { command, item: null, now: 0, text: '', type: 'command' })[0],
      fixtureListbox.init({ items: ['apple', 'banana', 'cherry', 'date'] })[0],
    )
    const selected = fixtureListbox
      .view(state)
      .root.content.flatMap((one) => ('part' in one && one.part.states['selected'] === true ? [one.part.item] : []))
    expect(selected).toEqual(['apple', 'banana', 'cherry'])
  })
})
