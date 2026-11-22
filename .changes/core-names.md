---
core: minor
codegen: minor
elements: minor
react: minor
solid: minor
svelte: minor
vue: minor
---

core: the pending-change rule's `shown` -> `optimisticValue`, `fromApp` -> `syncFromProps`, `refuse` -> `reject`, and
the input `Refused` (`type: 'refused'`) -> `Rejected` (`'rejected'`). The list's prop `shown` -> `visible`. Requests to
a source: the effect `Ask` (`type: 'ask'`) -> `Request` (`'request'`), the input `Answer` (`type: 'answer'`) ->
`Response` (`'response'`), and a Source's `read(question)` -> `fetch(request)`. The timer effect `Wake` (`type: 'wake'`)
-> `SetTimer` (`'setTimer'`); a generated widget's host methods follow (`askRanks` -> `requestRanks`, `wake` ->
`setTimer`, ...). Announcements: `Words` -> `Messages`, the option `words` -> `messages` (renderDom, renderTerminal,
page, and every component's host props), `say` -> `formatMessage`, `english` -> `englishMessages`, and the subpath
`/words` -> `/messages`. Components: `Given` -> `ResolvedProps`, `givenFrom` -> `resolveProps`, `Held` ->
`Uncontrolled`, `heldFrom` -> `initialUncontrolled`, `holding` -> `withUncontrolled`, `heldAt` -> `uncontrolledAt`,
`ownValue` -> `isUncontrolled`, `OutsideGiven` -> `OutsideRef`, `HostGiven` -> `HostProps`, `describedAt` ->
`descriptionAt`. compose's `Drawn` -> `RenderedContent`; renderTerminal's `DrawPart` -> `RenderPart`, its second
argument `look` -> `style`. The announcement message `refused` -> `rejected` (and `englishMessages.refused` ->
`englishMessages.rejected`). list.js: `drawnKeys` -> `renderedKeys`.

codegen: a widget's effects `'ask'` and `'wake'` -> `'request'` and `'setTimer'` among those the host carries out, and
the custom elements manifest's `words` -> `messages`. `Generated.refused` -> `luaErrors`.

elements: the property `words` -> `messages`; a source is recognised by its `fetch`. The list element's `shown` ->
`visible`. The change event's `detail.refuse` -> `detail.reject`. `InteractElement#given()` -> `props()`.

react: the host prop `words` -> `messages`; the change callback's `refuse` -> `reject`; `Given` -> `ComponentProps`; the
List component's `shown` -> `visible`.

solid: the host prop `words` -> `messages`; the change callback's `refuse` -> `reject`; `Given` -> `ComponentProps`; the
List component's `shown` -> `visible`.

svelte: the host prop `words` -> `messages`, `Told` -> `ComponentCallbacks`; the change's `refuse` -> `reject`; the List
component's `shown` -> `visible`.

vue: the host prop `words` -> `messages`; the change event's `refuse` -> `reject`; `Given` -> `ComponentProps`; the List
component's `shown` -> `visible`.
