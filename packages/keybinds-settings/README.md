# @pterror/interact-keybinds-settings

A settings panel where people rebind what `@pterror/interact-keybinds` binds, built from small modules the app wires by
hand with keybinds' rebinding and recording and `@pterror/interact-list`. Unstyled: light DOM, no shadow root, no
stylesheet; state shows only as `aria-*` and `data-*` attributes.

```bash
npm install @pterror/interact-keybinds-settings @pterror/interact-keybinds @pterror/interact-list
```

```js
import { bindingStore, localStorageBindings, rebindKeys, rebindMouse } from '@pterror/interact-keybinds'
import { settings } from '@pterror/interact-keybinds-settings'

const overrides = bindingStore(localStorageBindings('app:keys'))
const stop = settings({ element, inputs: [rebindKeys(), rebindMouse()], overrides, schema })
```

A Reset all button (`data-keybinds=reset-all`), then a row per id not `hidden`, under a header per category: its label,
each binding as a button of `<kbd>`s (`data-keybinds=keys`, for every input) that records it again, a remove button, a
"+ Key" button per input (`data-keybinds=add`) that records a new one, and Reset (`data-keybinds=reset`). A row that
differs from its defaults is `data-changed`. Recording takes what is done next; Escape stops it. A binding another id
has asks first (`data-keybinds=conflict`, `role=alert`) whether to take it. With `releases`, `holds` or `sequences` on
(as `keybinds()` has them), the prompt offers switches to record `k:up`, `k:hold`, `k:tap` or several steps, which a
pause of `pause` ms (default 1000) or Done ends. A Release switch shows on a binding only when it is a release, and
turns it back into a press. Each edit is one write to the overrides, of the fields that differ. It is no overlay: show
it in your own dialog. Each piece names itself in `data-keybinds` (`reset-all`, `bindings`, `binding`, `keys`, `invert`,
`release`, `remove`, `add`, `reset`, `prompt`, `record-release`, `record-hold`, `record-tap`, `record-steps`,
`record-done`, `conflict`, `replace`, `cancel`); switches are `aria-pressed`.

The inputs are keybinds' `rebindKeys({ syntax, layout })`, `rebindMouse()`, `rebindPad({ pads })` (recordable while a
pad is connected) and `rebindAxes({ pads, syntax, layout })`.

Every word the panel shows of its own comes from a `strings` option, `defaultStrings` in English;
`{ resetAll: 'Tout réinitialiser' }` replaces one and leaves the rest. The inputs take keybinds' own.

## Pieces

`settings()` is a short module wiring exported pieces; its comment names them: `settingsKeys` (the ids shown, as
RenderedKeys), `settingsRow` (a row's contents, as a Facet), `settingsChip` (one binding), `settingsPrompt` (in place of
the binding being recorded), `settingsConflict` (the conflict shown), `settingsRecorder` (follows keybinds'
`recording()`), and `conflictPrompt` (the conflict's state over keybinds' `rebind()`).

## License

ISC
