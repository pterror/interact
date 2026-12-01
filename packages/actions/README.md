# @pterror/interact-actions

What an app can do, as small modules it wires by hand: invoking an action and asking for the arguments it lacks,
cancelling what is pending, and keeping a marking menu's slots as a person uses them. No DOM, no dependencies; the
surfaces that show actions are `@pterror/interact-menus` or the app's own.

```bash
npm install @pterror/interact-actions
```

## One action, every surface

An action is `{ id, needs?, run(args, { trigger, signal }) }`. The palette, a marking menu, a key and a drag all invoke
the same action; what differs is how it was triggered, which the app passes as `trigger` and its asks read.

```js
import { firstAsk, invoke, pending } from '@pterror/interact-actions'

const work = pending()
const move = {
  id: 'move',
  needs: [{ name: 'what' }, { name: 'to' }],
  run: ({ what, to }) => server.move(what, to),
}
const ask = firstAsk([
  // after a marking menu: the next place clicked
  (param, { trigger, signal }) => (param.name === 'to' && trigger.via === 'marking' ? nextClick(signal) : undefined),
  // after the palette: a picker of places
  (param, { signal }) => (param.name === 'to' ? pickPlace(signal) : undefined),
])
const run = invoke({ ask, start: work.start })

run(move, { given: { what: selected, to: dropped }, trigger: { via: 'drag' } }) // nothing to ask
run(move, { given: { what: selected }, trigger: { via: 'palette' } }) // asks for `to` with the picker
keybinds([{ keys: ['Escape'], run: () => work.cancel(), when: () => work.active.get() }])
```

An argument already given is never asked for. The asks run in order, each seeing the arguments got before it. Nothing
runs if an ask is refused (it rejects), if nothing asks for an argument, or if the work is cancelled; `invoke` answers
`{ ran: false }` then, and `{ ran: true, result }` once the action has run.

## pending()

`start()` begins a piece of work and gives its `signal` and `done()`; `cancel()` aborts the latest still pending and
says whether there was one; `active` is whether anything is pending, as an Observable. Bind Escape to `cancel()` with
`when: active`, so Escape goes on to whatever else takes it when nothing is pending.

## usage() and adaptiveSlots()

```js
const counted = usage({ state: usageStore })
const slots = adaptiveSlots({ count: 8, state: slotsStore, usage: counted })
const contexts = [`thing:${thing.id}`, `type:${thing.type}`, 'everywhere']

const ring = slots.arrange(contexts.slice(1), actionsFor(thing), () => handSet[thing.type])
// every surface counts a use, so the palette teaches the ring too
counted.use(contexts, action.id)
```

`usage` counts uses per context, recent use outweighing old (each use's weight halves after `halfLife` more uses in that
context), and scores an action in the first context of a chain, drawn toward the next context's score by how little the
first has seen. `adaptiveSlots` keeps a marking menu's slots per context: set by hand at first (those start with `prior`
uses' weight, which fades), an action takes a slot only from the least used one there and only once it is used `ratio`
times as much, the rest keep their slots, and an action that doesn't apply leaves its slot empty. `place` puts an action
in a slot by hand, which stays until `release`. Where both keep their state is the app's: a store with `get` and `set`,
starting as `{}`.

## License

ISC
