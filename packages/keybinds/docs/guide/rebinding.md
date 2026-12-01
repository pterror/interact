# Rebinding

## People's bindings

A schema names each command once, with its default bindings and how it is shown; a person's overrides are laid over it.

```js
import { bindingStore, bound, keybinds, localStorageBindings } from '@pterror/interact-keybinds'

const schema = {
  save: { category: 'File', keys: ['$mod+s'], label: 'Save' },
  look: { axes: ['mouse:x'], label: 'Look' },
}
const overrides = bindingStore(localStorageBindings('app:keys'))
const run = { save: () => save() }

let stop = () => undefined
const listen = () => {
  stop()
  const bindings = bound(schema, overrides.get())
  stop = keybinds([{ ...bindings.save, run: run.save }])
}
listen()
overrides.watch(listen)
```

`bindingStore(storage)` keeps the overrides in any `{ load, save, subscribe? }`; `localStorageBindings(key)` is one in
localStorage that hears other tabs. `bound(schema, overrides)` is each id's bindings in effect.

## Showing and editing them

keybinds ships no UI. What shows bindings takes them as data and how they look (`bindingParts`, with the person's
`layout()`):

- `@pterror/interact-menus`: the command palette, the right-click menu, the marking menu and the cheatsheet. The
  cheatsheet opens from a command the app binds (`$mod+slash`), or from a modifier held on its own with
  `modifierOpens({ open, setOpen })`.
- `@pterror/interact-keybinds-settings`: the settings panel, which records bindings with the inputs below and writes the
  overrides.

The inputs are `rebindKeys({ syntax, layout })`, `rebindMouse()`, `rebindPad({ pads })` (recordable while a pad is
connected) and `rebindAxes({ pads, syntax, layout })`: each input as a panel shows and records it.

Every word keybinds shows comes from a `strings` option (`rebindKeys({ strings })`,
`bindingParts(entry, layout, strings)`, ...), `defaultStrings` in English; `{ shift: 'Maj' }` replaces one and leaves
the rest.
