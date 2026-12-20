/**
 * The feed's default bindings, as data: the keyboard table of the WAI-ARIA APG feed pattern
 * (https://www.w3.org/WAI/ARIA/apg/patterns/feed/#keyboardinteraction). Its scope is the feed's part name, so they
 * apply with focus on an article or on a control the host draws in one. Page Down and Page Up move to the next article
 * and the one before; Ctrl with End and Home (Meta on a Mac) move out of the feed, to what takes focus after it or
 * before it.
 *
 * The app uses the tables as they are, rebinds them through `rebinding` (by each binding's id), or replaces them.
 */

import { bind } from './listbox-bindings.js'

/** @import { ListboxBinding } from './listbox-bindings.js' */
/** @import { FeedCommand } from './feed.js' */

/** @typedef {Readonly<{ scope: string, bindings: readonly ListboxBinding<FeedCommand>[] }>} FeedTable */

/**
 * The feed's bindings, in its scope
 * @type {FeedTable}
 */
const feedBindings = {
  bindings: [
    bind('next', ['pagedown'], [], []),
    bind('previous', ['pageup'], [], []),
    bind('after', ['$mod+end'], [], []),
    bind('before', ['$mod+home'], [], []),
  ],
  scope: 'feed',
}

/**
 * The feed's tables: what the ready feed is bound by
 * @type {readonly FeedTable[]}
 */
const feedTables = [feedBindings]

/** The key syntax the tables are written in */
const feedSyntax = { aliases: false, printable: false, symbols: false }

export { feedBindings, feedSyntax, feedTables }
