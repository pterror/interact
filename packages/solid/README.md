# @pterror/interact-solid

SolidJS and interact's abstractions, both ways. One bridge per abstraction, none per module: any signal or memo is a
Value, Observable, RenderedKeys or Set; any Observable or Test is an accessor; any component is what `render` draws.

```bash
npm install @pterror/interact-solid solid-js
```

For Solid 2, import from `@pterror/interact-solid/2` (and install `@solidjs/web`), which exports the same names.

| Bridge                       | From                                             | To                                   |
| ---------------------------- | ------------------------------------------------ | ------------------------------------ |
| `toValue(accessor)`          | a signal, memo or derived function               | Value, read untracked                |
| `toObservable(accessor)`     | the same                                         | Observable, told only of a new value |
| `toRenderedKeys(accessor)`   | the same, of keys                                | RenderedKeys                         |
| `toSet(setter)`              | a signal's setter                                | Set (a function is stored, not run)  |
| `fromObservable(observable)` | Observable (a tracked key, an `observable`, ...) | an accessor                          |
| `fromTest(test)`             | Test                                             | an accessor per key                  |
| `fromKeyed(read, watch)`     | any answer per key, with its changed keys        | an accessor per key                  |
| `componentItems(Item)`       | a component of `{ key }` giving one element      | `create` and `destroy`, for `render` |
| `Listbox`, `createListbox`   | interact's ready listbox and its props           | a component drawing it, or headless  |

An Observable or RenderedKeys made inside a Solid owner stops telling its listeners when that owner goes, so a module
that never stops watching (`windowing`, `sizer`) leaves nothing running after the component that made it.

The accessors per key follow only the keys some computation reads, and rerun only the computations reading a key whose
answer changed, so a list drawn by windowing costs what is on screen. `componentItems` runs each item in its own root,
owned by where it is called: items see that context, and are disposed when render drops them or when that owner goes.

```tsx
import { activeDescendant, arrayList, flowMount, mark, render } from '@pterror/interact-list'
import { componentItems, fromTest, fromObservable } from '@pterror/interact-solid'
import { onCleanup } from 'solid-js'

function Entries() {
  const list = arrayList(['a', 'b', 'c'])
  const active = list.track('a', 'next')
  const isActive = fromTest(active)
  const shownActive = fromObservable(active)
  const box = (<div role="listbox" tabindex="0" />) as HTMLDivElement
  const items = componentItems<string>((props) => (
    <div role="option" id={`entry-${props.key}`} classList={{ current: isActive(props.key) }}>
      {props.key}
    </div>
  ))
  const handle = render({
    ...items,
    rendered: list,
    mount: flowMount(box),
    facets: [
      mark({ test: active, attribute: 'aria-selected', on: 'true', off: 'false' }),
      activeDescendant({ element: box, active, idOf: (key) => `entry-${key}` }),
    ],
  })
  onCleanup(handle.stop)
  return (
    <>
      {box}
      <p>Active: {shownActive()}</p>
    </>
  )
}
```

An item's component runs when render makes its element; its effects (`onMount` included) run after the element is in
place when a Solid update is under way, and before it otherwise. In Solid 2 a change is applied at the next flush (a
microtask later, or `flush()`): an Observable hears it then, and an item's effects (`onSettled` included) run then,
after the element is in place. Read layout in a facet (`measure`, `place`). Leave the attributes and styles a facet sets
to the facet.

Needs `@pterror/interact-list` 0.2.0 or later, for render's `destroy`.
