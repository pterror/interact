---
list: minor
keybinds: minor
editor: minor
solid: minor
---

list: `cell` -> `observable`, and its subpath `@pterror/interact-list/cell` -> `@pterror/interact-list/observable`. The
type of a value with listeners (`get` and `watch`), `Watched` -> `Observable`.

keybinds: the type of a value with listeners, `Watched` -> `Observable`.

editor: the type of a value with listeners, `Watched` -> `Observable`.

solid: `fromWatched` -> `fromObservable`, `toWatched` -> `toObservable`, `fromWatchedWith` -> `fromObservableWith`,
`toWatchedWith` -> `toObservableWith`, and their subpaths `/from-watched` -> `/from-observable`, `/to-watched` ->
`/to-observable`. The type of a value with listeners, `Watched` -> `Observable`.
