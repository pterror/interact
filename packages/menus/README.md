# @pterror/interact-menus

Menus of commands, built from small modules the app wires by hand over `@pterror/interact-list`: a command palette, a
right-click menu, a marking menu and a cheatsheet. Unstyled: light DOM, no shadow root, no stylesheet; state shows only
as `aria-*` and `data-*` attributes, and the only inline style is geometry that is behavior (a popover's place, a slot's
place). None reads a key: each gives its moves as bindings (`keys`), which the app binds with
`@pterror/interact-keybinds`, or replaces with its own. None imports keybinds; how a command's bindings look is a
`describe` the app passes (keybinds' `bindingParts`).

```bash
npm install @pterror/interact-menus @pterror/interact-list
```

A command is `{ id, label, run(event), when? }`: what keybinds binds, with an id and a label. Every source of commands
may answer at once, later (a promise) or a batch at a time (an async iterable); each batch is shown as it comes, and an
answer still coming when the menu closes is dropped.

## palette()

```js
import { bindingParts, keybinds } from '@pterror/interact-keybinds'
import { palette } from '@pterror/interact-menus'

const commands = [
  { id: 'save', keys: ['$mod+s'], label: 'Save', run: save },
  { id: 'close', label: 'Close tab', run: close, when: () => tabs.length > 1 },
]
const shown = palette({ commands: () => commands, describe: (command) => bindingParts(command), element })
keybinds(shown.keys, { target: shown.field })
keybinds([...commands, { keys: ['$mod+k'], run: () => shown.open.set(true) }])
```

The commands whose `when` holds, asked for each time it opens, filtered as the person types: a field (`role=combobox`)
and a `role=listbox`, in a `role=dialog`. Its keys move the active command (`data-active`, `aria-selected=true`) and run
it; a click runs one too. Running closes it first, so the command runs, and its `when` is asked, where focus was. Escape
or a press outside closes it. While open it is a manual popover centered on the viewport, with focus in its field, so by
keybinds' overlay rule the page's bindings don't fire.

The palette is also the search over the actions on what is selected: `commands` is the app's, so a palette opened with
`() => actionsOn(selection)` searches those.

## contextMenu()

```js
const menu = contextMenu({ describe: (command) => bindingParts(command), element })
keybinds(menu.keys, { target: element })
keybinds(
  [
    {
      mouse: ['RightClick'],
      run: (event) => menu.openAt(DOMRect.fromRect({ x: event.clientX, y: event.clientY }), commands),
    },
  ],
  { target: message },
)
```

The commands it is opened with, below a point or an element: `role=menu`, items `role=menuitem` with their bindings as
`<kbd>`s. A command whose `when` is false as it is shown is `aria-disabled` and doesn't run. A `RightClick` binding that
runs keeps the browser's own menu from opening (keybinds' `mouseListen`).

## radialMenu()

```js
const menu = radialMenu({ element, items: () => [copy, undefined, paste] })
keybinds(menu.keys, { target: element })
host.addEventListener('pointerdown', (event) => {
  if (event.button === 2) menu.openAt({ x: event.clientX, y: event.clientY }, { pointer: event.pointerId })
})
```

A marking menu: items in slots evenly round a point, slot 0 at the top and on clockwise, each slot kept and any slot
possibly empty, so each direction stays muscle memory. Opened during a press, moving the pointer away makes the item in
that direction active and letting go runs it, so a quick stroke chooses without waiting for the menu; let go near the
point, it stays open, and the pointer, a click and its keys (arrows toward a direction, Tab round, Enter) work as in any
menu. Which item is in which slot is the app's: `@pterror/interact-actions`' `adaptiveSlots` keeps slots as a person
uses them. The slots' places are list's `radial()` layout, any number of them.

## cheatsheet()

```js
const entries = { get: () => bound(schema, overrides.get()), watch: overrides.watch }
const describe = { get: () => (entry) => bindingParts(entry, keyLayout.get()), watch: keyLayout.watch }
const sheet = cheatsheet({ describe, element, entries })
keybinds([{ keys: ['$mod+slash'], run: () => sheet.open.set(!sheet.open.get()) }])
```

Every entry not `hidden` that has a binding to show, under a header per category (each group a `role=group` labeled by
its header), its bindings as `<kbd>`s. An id whose command doesn't apply now (`isActive(id)` false) is `aria-disabled`.
It reads no key: the app opens it (Ctrl+/ above, or keybinds' `modifierOpens()` for a modifier held on its own). While
open it is a manual popover centered on the viewport, with focus, given back as it closes.

## Pieces

Each menu is a short module wiring exported pieces with list's modules; its comment names them. `commandRow` (a row's
label and bindings, as a Facet), `cheatsheetKeys` (the ids a cheatsheet shows, as RenderedKeys), `radialStep` (a Step
round filled slots, and `toward(slot)`). Every word comes from a `strings` option, `defaultStrings` in English.

## License

ISC
