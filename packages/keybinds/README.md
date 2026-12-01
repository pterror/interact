# @pterror/interact-keybinds

Keybindings for the web, built from small modules the app wires by hand: the keyboard, the mouse and gamepads as
presses; an engine that runs what they are bound to (presses, releases, holds, sequences); axes read when the app asks;
showing, recording and keeping people's rebindings. No UI, no stylesheet, no custom elements; importing a module does
nothing.

```bash
npm install @pterror/interact-keybinds
```

```js
import { keybinds } from '@pterror/interact-keybinds'

const stop = keybinds([
  { keys: ['$mod+s'], run: () => save() },
  { keys: ['Escape'], run: () => close(), when: () => isOpen() },
])
```

`$mod` is Meta on a Mac and Ctrl elsewhere. `keybinds()` is a ready-made composition; an app that wants something else
wires the modules itself (`presses`, `keyListen`, `bindingTable`, ...). Each module is also its own entry point
(`@pterror/interact-keybinds/key-listen`, ...).

What shows commands and bindings is its own package: `@pterror/interact-menus` (a command palette, a right-click menu, a
marking menu, a cheatsheet) and `@pterror/interact-keybinds-settings` (a settings panel). Each reads no key; the app
binds their moves with keybinds as it binds its own commands.

## Docs

[pterror.github.io/keybinds](https://pterror.github.io/keybinds/); the design is in
[docs/design.md](https://github.com/pterror/interact/blob/master/docs/design.md).

## License

ISC
