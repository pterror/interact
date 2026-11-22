/**
 * Release bindings ("k:up"): handlers run as a press comes up, found by what the press was looked up by as it went
 * down. A handler that took the press's down always gets its release, whatever its `when` says, so a hold can't be
 * left open; the others run as usual until one takes the event.
 */

import { consume, isActive } from './run-first.js'

/**
 * @typedef {Readonly<{ run: (event: Event) => boolean | void, when?: () => boolean, allowInInput?: boolean }>} Handler
 */

/**
 * @template Q
 * @typedef {Readonly<{ id: string, query: Q, event: Event, inInput: boolean, repeat: boolean }>} Press
 */

/**
 * A press coming up: its id, its event, whether it happened where text is typed, and whether it happened where
 * handlers don't run (inside an overlay), so only handlers its down ran run
 * @typedef {Readonly<{ id: string, event: Event, inInput: boolean, blocked: boolean }>} Release
 */

/**
 * Where presses go on to; `down` gives the handler that took the press, if any
 * @template Q, H
 * @typedef {Readonly<{ down: (press: Press<Q>) => H | undefined, up: (release: Release) => void }>} Sink
 */

/**
 * @template Q, H
 * @typedef {Readonly<{
 *   find: (query: Q) => readonly H[],
 *   handledBy: (id: string) => readonly H[],
 *   sink: Sink<Q, H>,
 * }>} ReleasesOptions
 */

/**
 * Runs release bindings, then passes the release on
 * @template Q
 * @template {Handler} H
 * @param {ReleasesOptions<Q, H>} options - The release handlers bound to a press, best first; the handlers a press
 *   that is still down took; and where presses go on to
 * @returns {Sink<Q, H>} Where presses go
 */
function releases({ find, handledBy, sink }) {
  /** @type {Map<string, Q>} */
  const queries = new Map()
  return {
    down(press) {
      if (!press.repeat || !queries.has(press.id)) {
        queries.set(press.id, press.query)
      }
      return sink.down(press)
    },
    up(release) {
      const query = queries.get(release.id)
      queries.delete(release.id)
      if (query !== undefined) {
        const ran = handledBy(release.id)
        let consumed = false
        for (const handler of find(query)) {
          const owed = ran.includes(handler)
          if (
            (owed || (!consumed && !release.blocked && isActive(handler, release.inInput))) &&
            handler.run(release.event) !== false
          ) {
            consume(release.event)
            consumed = true
          }
        }
      }
      sink.up(release)
    },
  }
}

export { releases }
