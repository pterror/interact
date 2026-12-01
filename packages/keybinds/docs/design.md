# Design notes

The design, its rules and what changed in review are in the repo's
[docs/design.md](https://github.com/pterror/interact/blob/master/docs/design.md), under "Keybinds". In short:

- Each module does one thing and declares the shapes it uses (Find, Sink, Handler, Query, ...); the app wires them by
  hand. `keybinds()` is one such wiring, for pages and simple apps.
- Which table a binding goes in is the syntax it uses (`k:up` is a release), decided by the composition, not the engine;
  the engine has no list of phases or inputs.
- An overlay blocks a binding by where the binding listens: inside the overlay, or on it, it hears its keys.

## Why it ships no UI

keybinds turns input into what runs. Showing commands and bindings (a palette, menus, a cheatsheet) is
`@pterror/interact-menus`, and editing bindings (the settings panel) is `@pterror/interact-keybinds-settings`: each
takes bindings as data and how they look (`bindingParts`), and reads no key, so an app binds their moves as it binds its
own commands. An app that shows no bindings ships none of that code.
