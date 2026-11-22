---
list: minor
---

list: `trackedKeys`, tracked keys for a list not held in memory (`cursorPages`, a server):
`track(initial, whenRemoved)`, `remove(removals)`, each removal a removed key with its neighbours before the edit, and
`add(keys)`, keys the list has again. The app calls `remove` inside the edit, before the list's listeners hear of it, so
a tracked key never names a removed item; a removed key can't be tracked until it is added back, as `arrayList` holds
only keys it has.
