# Architecture: one widget stack

A proposal for the owner. It replaces both of interact's widget stacks, the modules (`list`, `menus`, `text`, `actions`,
`keybinds`, `keybinds-settings`, described in design.md) and the core (`core`, `codegen`, `elements`, `react`, `vue`,
`svelte`, part of `solid`). Nothing here is built. Whatever the owner's requirements and confirmed direction don't
settle is listed under [Open questions](#open-questions), not decided. The checks the design has to pass are under
[Checks](#checks).

## What it has to meet

### The owner's requirements

- **R1. Modularity, in the dependency-inversion sense.** "If you have to build support for every feature in then it's
  wrong"; "DIP"; "what the fuck is wrong with hand wiring"; "which one is the most modular". There is no registry,
  because a registry defeats tree shaking.
- **R2. Dependency inversion forces multiple implementations.** "If there's ever one way to do anything that's not the
  literal only possible way, then modularity has failed."
- **R3. General purpose.** "A general-purpose library for everything, like react-aria-components but simpler + faster \+
  more flexible + more modular + compositional".
- **R4. Not DOM-specific.** Targets: "any, including transpilation to other languages, including ssr".
- **R5. Codegen.** "Output must be better than handwritten", and a custom elements manifest comes with it.
- **R6. Speed.** "We shouldn't be >2x slower than luajit". This applies to performance in general ("performance"), not
  to one chosen benchmark.
- **R7. Quality.** The original message (16 Nov) answers two of Claude's proposals. Under "Generated framework
  components" the owner wrote "must be at leat as good as the best component libraries for each framework". Under
  "Versions: React 19, Vue 3.5, Svelte 5, Solid 1.9" the owner wrote "ideally supprot multiple". So "multiple" means
  several versions of each framework.
- **R8. Ergonomics.** "If interact isn't incredibly ergonomic to use (while staying infinitely flexible) it's a failure
  in architecture".
- **R9. Comprehensive.** It is a general UI system that covers the full standard set of patterns (WAI-ARIA APG and the
  usual extras), not just what one app needs.
- **R10. Shadow DOM and light DOM** are both supported.
- **R11. Async in general.** Anything may answer late, incrementally or from many sources, and anything can be canceled.
- **R12. Clear, unambiguous names.**

### Decided by the owner

- **D1.** The two stacks failed for these reasons. The modules split behavior finely, but every module touches the DOM.
  The core split behavior from rendering, but each widget is a monolithic state machine with its features built in; it
  reads keys itself, and its pending value holds a single scalar.
- **D2.** Keep the modules' fine-grained behavior and the core's purity.
- **D3.** Behavior modules are pure (state in, state and meaning out). They have no DOM and no keys, and they are
  composed into widgets by hand.
- **D4.** Rendering is an abstraction with several real implementations: DOM light and shadow, frameworks, terminal,
  SSR, and generated code for other languages.
- **D5.** Input is an abstraction: keybinds maps input to the modules' moves.
- **D6.** Shared pieces leave the packages they don't belong in: popover, dismiss, the focus helpers and notes leave
  `list`; roving tabindex leaves `text`.
- **D7.** The single-scalar pending value is a bug.
- **D8.** One naming rule for styling hooks applies everywhere.
- **D9.** Text editing is under the same requirements as everything else. It isn't DOM-specific, and it runs on any
  target. CodeMirror was Claude's choice, not the owner's, and it isn't a given.
- **D10.** Codegen targets every language ("all").
- **D11.** Budgets for bundle size and ergonomics: "smaller than react, react is a worst case".

"There is no library core" in design.md is a previous Claude session's wording, not the owner's. This document doesn't
rely on it.

## What the code shows

### The modules

There are 80 source files in `list`, plus `menus`, `text`, `actions`, `keybinds` and `keybinds-settings`. Every file was
read for this document.

**The DOM coupling can be separated.** The files fall into four groups:

| Group                                                 | Files                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  | What happens to them                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Already DOM-free                                      | adjacent, arrayCount, arrayGroups, arrayKeysAt, arrayList, arrayLocate, arrayRank, arrayReorder, arrayStep, byEntry, cards, collapse, computed, cursorPages, debounce, dock, filtered, freeform, gridStep, groupedCards, groupReorder, keySet, measuredRows, move, nest, observable, positions, radial, relationStep, rows, runs, scrollAnchor, trackedKeys, treeCache, viewFrom, visibleRanks, windowing, withHeaders, wrapStep; actions' pending, invoke, usage, adaptiveSlots; keybinds' tables, presses, releases, holds, sequences, schemes, rebinding and formatting; menus' radialStep, cheatsheetKeys, answers | Their logic survives as behavior modules. They still have to be rewritten in the pure form (below).                                                                                                                                                                                                                  |
| Pure logic and DOM in one function, with a clean seam | activeDescendant, categoryHeaders, displace (`shiftOf`), edgeScroll (the speed curve), follow (the offset), frames (`transformed`), gaps (the half test), items (`inRect`'s intersection), leadingGaps (`travelled`, `slotAt`), marquee (the box and threshold), popover (`placingOf`, `flipped`, `boxAt`, `fits`), reveal, stickToBottom, focusReturn and focusWhen (edge detection), hoverIntent, pick, dismiss (the decision)                                                                                                                                                                                       | The pure half becomes a behavior module or a meaning. The DOM half becomes renderer or input-source code.                                                                                                                                                                                                            |
| One hard case                                         | drag                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | Its gesture state machine (threshold, phases, `ending`, swallowing the click) is interleaved with PointerEvent reads, pointer capture and document listeners. It has to be rewritten as a pure gesture over normalized pointer input (`down`, `move`, `up`, `lost`, `scroll`), with capture as a renderer operation. |
| Inherently platform-specific                          | flowMount, groupMount, measure, topIn, widthOf, translated, viewport, slide, slideMoved, textValue, the `header()` element of categoryHeaders, keybinds' keyListen, mouseListen, pads and overlay, `keyboardInset` (the CodeMirror parts of `text` go instead, D9)                                                                                                                                                                                                                                                                                                                                                     | Each becomes a renderer or input-source operation, described as an abstract host operation ("measure an item's extent", "scroll a part into view", "place against an anchor"). See [Renderers](#renderers).                                                                                                          |

Only `dismiss` reads a key itself (Escape, `dismiss.js:42`), and `keybinds-settings`' recorder does too (`Escape`,
`settings-recorder.js:61`). Everything else already takes moves.

**DOM-free isn't the same as pure.** The modules have a second coupling that is as deep as the DOM one, and it is just
as much in the way of Lua, SSR and codegen:

- State lives in closures (`move` keeps a promise chain in `tail`), not in data that can be passed in and out.
- Answers are JavaScript promises (`Step`, `Locate`, `KeysAt`, `Drop`, `move.by`). A promise can't be serialized,
  generated into Lua, or replayed.
- Modules are connected by push callbacks (`watch`), with four different listener signatures. Order is managed ad hoc
  with `queueMicrotask` in 8 places and `requestAnimationFrame` in one ("two microtasks later", `stickToBottom`).
- Errors are swallowed (`adjacent`, `cursorPages`, `move`). No module exposes a loading or error state.

So D3's "state in, state and meaning out" is a rewrite of every module, including the DOM-free ones. What carries over
is their abstractions, their contracts and their tested behavior (the cases in design.md), not their code.

**Described but not built.** design.md describes `typeahead`, `rangeSelection`, `arrayFind`, `arrayCompare`,
`scaledViewport` and `rowMount`, but none of them exists in `list`. In the modules stack, typeahead exists only as
keybinds' `printable` key.

**Shared pieces (D6).** popover, dismiss, focusReturn and focusWhen are used by all four menus, and popover is also used
by `text`'s selectionBar. hoverIntent, textValue and pick are used by the menus. notes, debounce, marquee, frames,
pointGap, freeform, dock and edgeScroll have no consumer outside `list` except pc-as-a-game. Roving tabindex is
`text/toolbar-keys.js`, imported only by its own test. The cancelable-work `pending()` that drag and marquee take comes
from `actions`, and has nothing to do with core's `pending.js` (see [Names](#names)).

**Styling hooks today.** There are about a dozen conventions: `data-active`, `data-settling`, `data-note`, `data-keys`,
`data-tool`, `data-segment`, `data-language`, `data-unsized`, `data-changed`, one `data-keybinds=<part>` attribute
carrying 20 different values, the `mark` class (which shares its name with list's `mark()` facet), and inline styles.
There are no `part` attributes. Dragged and displaced items carry no hook at all.

### The core

**What is right:**

- A widget is plain data and pure functions. Inputs and effects are data. The clock, timers and I/O are the host's.
- `View` and `Part` describe meaning, not markup: role, ARIA, states, tabindex, hidden, popup, and content that
  references parts, children, text or host-drawn items (`contract.js`). Every renderer reads the same view.
- Effects are data, including `request`, `setTimer`, `announce`, `focus` and `preventDefault`. Requests carry ids, and
  only the answer to the latest one is applied.
- The ownership rule: a `step` may change the state it is given in place, because the caller never reads it again. This
  is what makes the generated code allocation-free.
- Codegen lowers a checked source subset to in-place JavaScript and LuaJIT from one plan. Integer widths are checked,
  Lua output is checked against JavaScript by random and recorded runs (`test-equivalence.js`), and it refuses what it
  can't translate exactly. It also writes framework components and a Custom Elements Manifest (`manifest.js`).
- The renderers are generic. The DOM renderer can draw into a shadow root with `part` and `:state()`. The terminal
  renderer does focus, modality and popups itself, and the React adapter's markup can be server-rendered.
- Announcements are message ids plus values, worded by the host (`messages.js`).

**What fails (D1), with where it happens:**

- **Monolithic widgets.** `list.js` (581 lines) builds in windowing, typeahead, selection, hover and key handling.
  `menu.js`, `select.js` and `reorder.js` do the same: reorder wraps list's step, and select composes a whole list.
  Leaving out typeahead, or adding range selection, means editing the widget.
- **Keys read inside widgets.** `rankFor` switches on `'ArrowDown'`, `'Home'`, `'PageDown'` and so on
  (`list.js:327-353`); `keydown` checks `altKey`/`ctrlKey`; reorder checks `Alt+ArrowUp` (`reorder.js:134`); menu and
  select do the same. Rebinding works only through the host's `translate`, which turns one key into another.
- **The single-scalar pending value.** `Pending<T extends Key | boolean | null>` (`pending.js`) confirms a change by
  `===` against the app's value. A set, a list order, a record or a text can't be pending. reorder works around this by
  keeping its own pending moves.
- **Requests are fixed in the contract.** `request` has three shapes (`ranks`, `locate`, `find`), and `Source` is one
  interface with `fetch`, `move`, `watch`, `text` and `find`. A widget can't ask a question the contract doesn't list,
  and a source has to implement all of it. That is the opposite of each module owning its abstractions.
- **Answers are single-shot.** `response` and `found` complete a request. Incremental answers, answers merged from
  several sources, and cancellation can't be expressed.
- **Composition is a generic runtime.** `compose.js` routes inputs and effects through declared `capture`, `bubble` and
  `on` tables, as the DOM's event model does. That is wiring by declaration rather than by hand, and it is where the
  monolithic widgets' features end up interlocked.

## The design

### The shape in one paragraph

A **behavior module** is a pure state machine with one narrow responsibility. Its inputs are moves (which the input
layer makes) and answers (to questions it asked). Its outputs are its next state, data effects (questions, changes,
announcements, timers) and **meaning**: pure reads of its state that say what is true now ("this key is active", "this
key is selected", "a prefix is being typed"). A **widget** composes modules by hand: one ordinary function that holds
the modules' states, routes each input to the modules it concerns, and assembles their meaning into a **view** of parts,
as the core's `View` does. Questions go to **implementations** of the abstraction the asking module owns, such as an
array, a server, a merge of several sources, or the app. **Input sources** turn a platform's events into normalized
input, and the **bindings** (keybinds) turn input into moves. A **renderer** draws a view onto a platform and reports
the platform's facts (sizes, scroll positions, which part was hit) back as input. **Codegen** compiles widgets and
modules, which are written in a checked subset, into in-place JavaScript, Lua and other targets, and writes the
framework components, custom elements and their manifest.

```
platform events ─► input source ─► bindings (keybinds) ─► moves ─┐
                                                                 ▼
              answers ◄── implementations ◄── questions ◄── widget = modules wired by hand
                                                                 │
                                               view (parts, meaning) ─► renderer ─► platform
                                                                 ▲                    │
                                                                 └── facts (measured, scrolled, hit) ◄┘
```

Each arrow is an abstraction with more than one implementation, as R2 requires. None of the boxes knows which
implementation is on the other side.

### Behavior modules

A module is a record of pure functions over data, in the codegen subset:

| Function | Shape                               | Meaning                                                                                                                         |
| -------- | ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `init`   | `(params) → [state, effects]`       | The first state. `params` is plain data (sizes, delays, policies as tags), never another module.                                |
| `step`   | `(state, input) → [state, effects]` | The next state. It may change `state` in place (the core's ownership rule).                                                     |
| readers  | `(state, …) → data`                 | The module's meaning, such as `active(s)`, `isSelected(s, key)` or `typing(s, now)`. These are pure, cheap and allocation-free. |

The rules:

- **It owns its abstractions (DIP).** A module declares the inputs it takes, the effects it makes, and the shapes of the
  questions it asks and the answers it accepts, as types in its own file. Two modules whose questions coincide declare
  them separately and match structurally, as design.md's rule already says. A module imports nothing from any other
  module, renderer, input source or platform.
- **It names no key and no platform event.** Inputs are moves in the module's own words: `by(n)`, `edge(±1)`,
  `toKey(k)`, `type(char)`, `toggle(k)`, `extend(anchor, k)`, `open(k)`, `dismiss()`. Pointer gestures are modules over
  _normalized_ pointer input (see [Input](#input)), and they turn it into moves.
- **Every answer may be late** (R11). A module never relies on when an answer comes, on answers coming in order, or on
  an answer coming only once. See [Questions and answers](#questions-and-answers).
- **Time is input.** A module asks for a timer (`setTimer {at}`) and is told the time (`time {now}`), as in the core.
  Nothing reads a clock.
- **Errors are state.** A failed answer arrives as an input. The module keeps it as data that its readers expose (for
  example, `failed(s)`), so a widget can show it and a person can retry. Nothing is swallowed.

The modules' logic is what survives from the modules stack: move, wrapStep, the array implementations, filtered, tracked
keys (inside the edit), rangeSelection, typeahead, collapse, relationStep, windowing, visibleRanks, adjacent and runs,
cursorPages and trackedKeys, treeCache, scrollAnchor, stickToBottom, the layouts (rows, cards, groupedCards,
measuredRows, radial, dock, freeform), the frames' matrices, the gaps' rules (half test, leading edge, point,
innermost), placement (popover's solver), dismissal (the outside-press and Escape decision), hover intent, debounce,
actions' invoke, pending work, usage and adaptiveSlots, and keybinds' engine and schemes. Each is rewritten as a module
in the shape above. Its contract, the cases design.md records and the tests carry over.

### Questions and answers

This replaces both promises (in the modules) and the contract's fixed `request` (in the core).

- **A question** is an effect `{question: <the module's name for it>, id, …fields}`. The module defines its fields
  (Step's `{from, by}`, Find's `{prefix, after}`, KeysAt's `{from, to}`, Drop's `{key, landing}`).
- **An answer** is an input `{answer: id, value, more}`, where `more: true` means another part follows.
  `{failed: id, error}` means the question failed, and `{ended: id}` means a stream ended with nothing further. An
  answer that is one value is one input with `more: false`.
- **A module that no longer wants an answer** makes `{cancel: id}`. It does this when a later question supersedes the
  earlier one, and when the module is stopped. Implementations stop work on `cancel`. Answers that arrive after a
  `cancel` are dropped by the module (the latest-question rule), so implementations don't have to be exact.
- **Many sources** are implementations that merge or race other implementations. They are written like any other
  implementation, and nothing in the asking module knows about them.
- **Immediate answers cost nothing.** A widget wired to a local implementation (an array, a layout function) calls the
  implementation inside its own step, and hands the answer back before it returns. The module still sees a question and
  an answer, so the same module also works against a server. Codegen inlines this loop. The design's speed checks
  ([C11](#c11-speed-against-luajit), [C10](#c10-generated-is-better-than-handwritten)) measure exactly this path.
- **Where answers come from is wiring.** The widget routes each question to whatever implementation the app wired,
  whether a pure function, a host-side source (as the core's host does for `Source`), or another module.

### Pending values

This fixes D7. A value a widget changes stays as the core's contract has it (what shows is the app's value plus the
widget's own changes not yet settled), but for any value:

- A change is an **operation**, not a new value: `{id, op}`. A selection's operations are `add`, `remove` and `replace`.
  An order's are `move(key, target, after)`. A text's are its change sets. A scalar's is `set(v)`.
- What shows is `apply(…apply(appValue, op1)…, opN)`, over the changes not yet settled, in order. `apply` belongs to the
  value's type and is a pure function the widget is wired with. There is more than one: scalar `set`, sets, ordered
  collections, text.
- Settling is by id, and the requirements decide that. Under R11, answers come late, out of order and from several
  sources. Under D7, values aren't scalars. Equality against the app's value can't tell which of two changes was
  settled: two pending changes may lead to equal values, and a refusal never produces a value at all. So a widget takes
  `confirmed {id}` and `rejected {id}`. `includes: id` (as `text`'s ports already use) is shorthand for "confirmed
  through `id`". It is only valid from an app that applies changes in the order they were made. Refusing one change
  leaves the later ones applied over the rest.
- A framework's controlled-value convention (`value`/`onChange`, `v-model`, `bind:value`) carries no id. The framework's
  generated component turns it into ids at its edge. Each `onChange` it fires is a change id. The next `value` the app
  passes confirms the changes it reflects and refuses the rest, which is how controlled inputs behave in those
  frameworks. This is an adapter in the framework layer, not a second rule in the widgets.
- An app that settles a change later than its next update (a server's answer) holds it: its change callback is given the
  change beside the value, and `change.wait(promise)` keeps that change pending, shown, until the promise settles, then
  confirms it if the promise fulfills and refuses it if it rejects, whatever value the app passes meanwhile **(P)**. A
  component that writes its bound prop itself (a Svelte bindable, an element's property) writes it once the promise
  fulfills. It is one mechanism, in the DOM package's bound values, for every widget that owns a value.
- Several changes can be pending at once, and they can settle in any order. reorder's private pending moves and `text`'s
  rebasing become instances of this one mechanism.

### Widgets: hand composition

A widget is a module, with the same `init`, `step` and readers, plus `view`. Its state is a record holding each part
module's state by field. Its `step` is hand-written: it switches on the input and calls the part modules' `step`
directly, passing one module's output to another where the wiring says so. It hands questions to the implementations it
was wired with, and returns the effects that leave the widget. Its `view(state, props)` reads the part modules' readers
and builds the parts. There is no registry, no runtime router and no capture/bubble table. Every connection is a call in
the source, so:

- a bundler drops every module and implementation the widget doesn't call (R1, tree shaking);
- codegen sees the whole widget statically, inlines the part modules, and specializes them for the implementations they
  were wired with (R5);
- adding a feature is a new module plus new lines in the widget's wiring, with no change to any existing module or
  renderer (R1, [C5](#c5-a-feature-is-a-new-module));
- a composite is a widget that composes widgets the same way. A select composes a trigger, a listbox and a popup; a
  combobox composes a text field, a listbox and a popup.

Implementations are passed in, so they aren't imported by the modules:
`listbox({ step: arrayStep, find: prefixFind, ... })` in the source becomes a widget specialized for those
implementations once codegen has run. A widget's parameters are values of the abstractions its modules own. That is the
same rule design.md states for the modules today.

Disabled is one concept across widgets, as the APG's focusability of disabled controls has it: the `disabled` state on
the part it holds for (and on the root), and `aria-disabled` (a native field's `disabled`). A disabled standalone
control (button, toggle button, checkbox, switch, slider, multi-thumb slider, disclosure, select, spinbutton, text
field, combobox, rich text field) is out of the tab sequence (a `button` element by `tabindex="-1"`, anything else by
having no tabindex) and takes no input. A disabled item inside a composite (an option, a tab, a menu item, a toolbar
button) stays focusable instead, as the APG recommends, so it can be found and read, and can't be selected, chosen or
activated: it is a column of the collection the widget is given (behavior's IndexedItems, beside each item's label), so
a collection answers whether an item is disabled as it answers a Neighbor or a Find. A Neighbor and a Find count
disabled items as any other, the widget asks the implementation it was wired with (`disabled`) before it selects,
chooses or accepts one, and the full listbox's ranges and select-all pass over them where ItemsAt and Locate answer in
place (let out, they take them in). The ready components take them as `disabledItems` and the labels as `itemLabels`, by
an item's identity's text **(P)**; a label is what typeahead and filters match and what an item is drawn as when the app
draws none (Vue's `item` slot, React's and Solid's `item` prop, Svelte's `item` snippet or slot, an element's `item`
property draw it otherwise).

### Meaning and the view

The view is the core's `View` and `Part` (role, ARIA, states, tabindex, hidden, popup, content), with these changes:

- **States come from readers.** A part's `aria` and `states` are filled from the modules' readers: `selected` from the
  selection, `active` from the active key, `dragging`, `settling`, `displaced` and `typing`. Modules don't write
  attributes. This replaces `mark`, `ids`, `activeDescendant` and `posInSet` as facets.
- **Geometry is meaning.** A layout module's place for a key (`rect`, measured from which edge), an item's offset from a
  drag (`translate`), and a popup's placement (`anchor`, `side`, `fallbacks`) are fields of the part. The renderer
  applies them as it can. The DOM can do this with inline style or CSS anchor positioning, and the terminal with cells.
- **Focus and reveal are state, not effects.** The view says which part has focus and which part should be in view. The
  renderer brings the platform into line whenever the view changes and when it hydrates. Focus that the platform moves
  itself (Tab, a click, a screen reader) comes back as input, so the state stays true. The requirements decide this over
  a one-off "focus this now" effect:
  - **SSR (R4).** Server HTML can only carry initial focus and scroll if they are part of the view. An effect has no
    page to run on.
  - **Async (R11).** With a late answer or windowing, an effect fires before its part exists and is lost. design.md
    recorded this bug for `activeDescendant`. State is applied when the part appears.
  - **Terminal and Lua (R4, D4).** Those renderers own focus themselves, so they need it as state. The core's terminal
    renderer already tracks it.
  - **Codegen (R5).** Focus as state is plain data, the same in every target.

  This replaces `focusWhen`, `focusReturn` and `reveal`, and the core's `focus` effect. The state also records the part
  that had focus before a popup opened, so focus goes back there when the popup closes. Announcements stay separate
  effects.

- **Inputs aren't listed by parts.** The core's `listens` goes. What a part takes is decided by the bindings wired to it
  (see [Input](#input)), and the renderer listens for whatever the bindings and gestures need.
- **Content is open.** A part's content can be the host's drawing of an item (as the core's `item` content is), so an
  app or a framework draws options with its own components, and every renderer gets the same view. It can also be the
  app's own content for a slot (`{ slot: name }`, `default` the one a framework fills with children): a button's label,
  a disclosure's panel. In a shadow root it is a `<slot>`; elsewhere a holder each renderer fills its own way.
- **Announcements** stay message ids with values, worded by the host's messages.

### Input

This implements D5.

- **Input sources** turn a platform's events into **normalized input**: a key press (`key`, `code`, modifiers, repeat),
  pointer input (`down`, `move`, `up`, `cancel`, `lost`, with the part and item hit, a point in the renderer's units,
  and the button), a wheel step, a pad button or axis, and text typed. Each source belongs to a platform: the DOM's
  keyListen, mouseListen and pads; the terminal's raw-mode decoder (the core's `parseInput`); an engine's input in Lua.
- **Bindings** are keybinds' engine. Its tables, sequences, holds, releases, presses and schemes are DOM-free already.
  They match normalized input to **commands**, and a widget's command is a move on one of its modules. A widget comes
  with its default bindings as data (the APG's keys for its pattern), separate from the widget. The app uses them,
  rebinds them through keybinds' rebinding, or replaces them. No module or widget contains a key name
  ([C6](#c6-no-keys-and-no-dom-in-behavior)).
- **Gestures** are modules over normalized pointer input: press-and-drag with a threshold, marquee, hover intent,
  marking-menu direction, long press. Each one turns input into moves on other modules (a drag into Gap questions and a
  Drop question; a marking menu into `toward(direction)`). Pointer capture, and suppressing the click that ends a drag,
  are renderer operations that the gesture asks for as effects.
- **The overlay rule** (bindings outside an open overlay don't fire) is decided from the view (which part is a shown
  modal popup), so it works the same in every renderer. Today it is decided from the DOM's `composedPath`.
- **Text editing** is behavior like any other (D9). Its modules are pure and renderer-neutral:
  - the text and its selections;
  - edits as operations, which are the pending operations above, so rebasing over edits from elsewhere is the same
    mechanism;
  - caret and selection moves, as moves that keybinds binds;
  - IME composition, as input;
  - the syntax tree (an incremental parser over the text);
  - Rules, which turn the tree into meaning: marks, elements and widgets, as `text`'s Rules table does today;
  - overlays and suggestions, as questions.

  Renderers draw the text and report positions (a point to an offset, an offset to a rect), as they report other
  geometry. In the DOM, a plain field is one way to take input and `contenteditable` with `beforeinput` is another.
  CodeMirror is not part of the design. `text`'s ports (Text, Edit, Rules, Overlay, Suggest), rebasing and the viewer's
  tree walk carry over. Its CodeMirror view, decorations and tooltips don't.

### Renderers

This implements D4. A renderer is given a view and a target, and it:

1. draws the parts, with their meaning, onto the platform, and keeps them up to date with each new view;
2. carries out what the view asks of the platform: focus, reveal, placement, geometry, the top layer, modality, pointer
   capture, and announcements;
3. reports the platform's facts as input: an item's measured extent, a scroll position (and whether a person scrolled
   it), the part under a point, and resizes.

These are the host operations the audit found the modules need (measure, scroll by and into view, place against an
anchor, hit-test, capture, animate translate, focus, top layer). Each is an operation a renderer implements in its own
way, or doesn't implement, and the view stays correct without it (a terminal has no animation).

| Renderer             | Where it comes from                                                                                             | Notes                                                                                                                                                                                |
| -------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| DOM, light           | core's `dom.js` and `web.js`, with list's `render` reconciler (which already treats elements as opaque handles) | Keyed, windowed, with no layout shift. Places geometry with inline style or CSS anchor positioning. Draws slides with Web Animations.                                                |
| DOM, shadow          | core's `dom.js` with `exposeParts`, `elements`                                                                  | Styling hooks are `part` attributes and custom states, by the same rule (D8). Slots for content.                                                                                     |
| Custom elements      | `elements` and codegen's `manifest.js`                                                                          | Generated per widget, with a Custom Elements Manifest.                                                                                                                               |
| Frameworks, generic  | core's React, Vue, Svelte and Solid adapters                                                                    | The framework draws the view. A framework component per widget is generated.                                                                                                         |
| Frameworks, headless | new                                                                                                             | Hooks or composables that return each part's attributes and handlers for the app's own markup, in the way react-aria's hooks do. The best libraries offer this mode, so R7 needs it. |
| SSR                  | new, from `attributesOf`                                                                                        | View to HTML, with no DOM. The DOM renderer adopts that HTML on hydration without changing it ([C8](#c8-ssr-and-hydration)).                                                         |
| Terminal             | core's `terminal.js`                                                                                            | Drawn by role, with focus and popups of its own.                                                                                                                                     |
| Lua                  | generated widgets plus a Lua renderer and input source                                                          | For example a terminal renderer in Lua, or an engine's UI. Every language codegen targets gets renderers and input sources the same way (D10).                                       |

### Codegen

This implements R5. It keeps the core's generator (subset check, width check, plan, in-place JavaScript, LuaJIT,
equivalence by random and recorded runs), and changes what it is given and what it does with it:

- **Input:** behavior modules and hand-written widgets, all in the subset. Implementations a widget is wired with are in
  the subset too when they are local (arrays, layouts, placement). A server implementation is host code.
- **Specialization:** when a widget is given its implementations as constant imports, the generator inlines the part
  modules' steps and the immediate question-answer loop into one step function. It removes the questions it can answer
  in place, and keeps the module boundaries only where something is late. This is how generated code can beat
  handwritten code: a person keeps the modules apart for readability, and the generator fuses them.
- **Outputs:** in-place JavaScript with declarations, LuaJIT, framework components (generic and headless), custom
  elements, and the Custom Elements Manifest. Every output is checked against the subset source by the equivalence runs,
  and against a handwritten reference by [C10](#c10-generated-is-better-than-handwritten).
- **Every language (D10).** The plan is target-independent, so each language is a printer beside `js.js` and `lua.js`,
  plus that language's runtime pieces (renderers, input sources, host). Adding a language changes no module, widget or
  existing printer. The subset therefore uses only what every target can express exactly: plain records and arrays,
  integers of declared widths, no closures that escape, and no exceptions as control flow. Where a target can't express
  something exactly, its printer refuses it, as the Lua printer already does.

### Styling hooks

This implements D8. Every hook comes from the view by one rule, and the rule reads only two names: the **part's name**
(`option`, `trigger`, `listbox`) and each **state's name** (`selected`, `active`, `dragging`, `settling`, `disabled`).
Both are kebab-case. Modules and widgets never write a hook themselves. Each renderer maps (part, state) to its
platform:

- **light DOM and frameworks' generic mode:** `data-part="<part>"`, and `data-<state>` for each state that holds. A
  state that holds is written as the empty string, or as its value if it has one (`data-orientation="vertical"`). A
  state that doesn't hold is left out.
- **shadow DOM:** `part="<part> <state> …"` for `::part()`, and `:state(<state>)` on the host for states of the parts
  drawn once, as the core does today.
- **terminal and other renderers:** the app's style table, keyed `<part>` and `<part>.<state>`.
- **headless mode:** the same `data-part` and `data-<state>` attributes in the props it returns.

Every state is written as `data-<state>`, including states that ARIA also expresses (`selected` is both
`aria-selected="true"` and `data-selected`). ARIA attributes exist for assistive technology. If ARIA states doubled as
hooks, there would be two hook forms (`[aria-selected=true]` for some states, `[data-dragging]` for others), which is
exactly what D8 rules out. Every hook in use today maps onto the rule:

- `data-active` becomes the `active` state on part `option`;
- `data-keybinds="chip"` becomes `data-part="chip"`;
- `data-changed` becomes the `changed` state on part `row`;
- markdown's `mark` class becomes part `syntax-mark`;
- dragged and displaced items, which carry no hook today, get `data-dragging` and `data-displaced`.

### Names

This addresses R12. The rule: **a word means one thing across the whole system, and says what it is.** Where a word
already has a meaning on the platform, in ARIA or in the wider ecosystem, interact uses it in that meaning and no other.
The two stacks break this rule in many places. Their names are replaced as follows:

| Concept                                                           | Name                                                                                                                          | Replaces                                                    | Why                                                                                                                                                                                              |
| ----------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| A module's transition function                                    | `step`                                                                                                                        | `step` (core)                                               | The usual name for a state machine's transition, and the core and codegen already use it.                                                                                                        |
| "The item `n` places from this one" (an abstraction)              | `Neighbor`, asked as `neighbor(from, n)`; implementations `arrayNeighbor`, `wrapNeighbor`, `gridNeighbor`, `relationNeighbor` | `Step`, `arrayStep`, `wrapStep`, `gridStep`, `relationStep` | It answers which item is a neighbor. "Step" was also the transition.                                                                                                                             |
| An item's identity                                                | `ItemId` (`itemId`)                                                                                                           | `Key` (both stacks)                                         | In an input system, "key" is a keyboard key. Derived names follow: `ItemsAt` (was KeysAt), `DrawnItems` (was RenderedKeys), tracked item (was tracked key).                                      |
| A keyboard key                                                    | `key`                                                                                                                         | (unchanged)                                                 | The UI Events meaning.                                                                                                                                                                           |
| A value shown before the app has settled it                       | optimistic value, `Optimistic<V>`                                                                                             | core's `Pending`                                            | The ecosystem's word (React's `useOptimistic`).                                                                                                                                                  |
| One change to an optimistic value                                 | `change`, with a `changeId`, settled by `confirmed` or `rejected`                                                             | core's `change`                                             | Unchanged. The id is named for what it identifies.                                                                                                                                               |
| Work a person can call off, canceled latest first                 | `cancelableWork()`, giving `start`, `cancelLatest` and `active`                                                               | actions' `pending()` and `cancel`                           | Says what it holds and what canceling does. "Pending" is no longer used for anything.                                                                                                            |
| An input a module accepts                                         | **move** (`by(n)`, `edge(±1)`, `toggle(id)`, …)                                                                               | (the owner's word, D5)                                      | The owner's word for what keybinds maps input to, so it is kept for exactly that.                                                                                                                |
| The module that changes which item is active                      | `navigation`                                                                                                                  | list's `move`                                               | It navigates. "Move" is kept for module inputs, and reordering is `reorder`.                                                                                                                     |
| Moving an item within a collection                                | `reorder`                                                                                                                     | core's `move` effect, `arrayReorder`, `Drop` for lists      | Already the name of the abstraction (`Reorder`).                                                                                                                                                 |
| A collection the host holds                                       | `Collection`                                                                                                                  | core's `Source`                                             | A collection is what it is.                                                                                                                                                                      |
| Where input comes from (keys, pointer, pads, a terminal's stream) | input source                                                                                                                  | (unchanged)                                                 | With `Source` gone, "source" means only this. Code generator inputs are called "subset files".                                                                                                   |
| A module's request for an answer                                  | `question`, with a `questionId`                                                                                               | core's `request`, list's promises                           | One word for the effect, a different word (`answer`) for the reply. "Ask" isn't used for it.                                                                                                     |
| Getting an argument an action lacks                               | `ask`, `Ask`, `firstAsk`                                                                                                      | (unchanged, actions)                                        | With questions named `question`, "ask" means only this.                                                                                                                                          |
| A part shown over others, placed against an anchor                | `popup`                                                                                                                       | list's `popover`, core's `popup`                            | ARIA's word (`aria-haspopup`). "Popover" means only HTML's `popover` attribute, inside the DOM renderer.                                                                                         |
| The formatting characters of markup (`**`, `#`)                   | syntax mark                                                                                                                   | markdown's `mark`                                           | "Mark" alone was also list's facet, and HTML's `<mark>`.                                                                                                                                         |
| keybinds' lookup of handlers for an input                         | `Lookup`                                                                                                                      | keybinds' `Find`                                            | "Find" is typeahead's search by text, the APG's meaning.                                                                                                                                         |
| The listbox widget                                                | `listbox`                                                                                                                     | core's `list`                                               | Widgets take their WAI-ARIA pattern's name: `listbox`, `menu`, `menuButton`, `combobox`, `dialog`, `tree`, `grid`. The select-only combobox is `select`, HTML's and every library's name for it. |
| Facets that set attributes                                        | (gone)                                                                                                                        | `mark`, `ids`, `activeDescendant`, `posInSet`               | States and ARIA are in the view now.                                                                                                                                                             |

Package names are in [Packages](#packages). C14 holds the full glossary to this rule.

### Ergonomics

This addresses R8, and has three levels. Each level is the one below with defaults filled in, so nothing an app needs is
out of reach:

1. **Ready widgets.** Each APG pattern and common extra is a hand-wired widget in the library, with default
   implementations, default bindings and default messages. It is generated as a component for each framework and as a
   custom element. Using one is one tag or one component with a value binding, as in react-aria-components.
2. **Widgets with parts swapped.** Every ready widget takes its implementations and bindings as parameters: a server
   Step, a fuzzy Find, other keys, a different `apply` for its value. Swapping one is one parameter, with types that
   reject the wrong shape, and the widget isn't copied.
3. **Own widgets.** An app composes modules by hand in the same way the library does. A ready widget's source is short
   enough to copy as a starting point ([C9](#c9-ergonomics)).

### What survives

| From              | Survives                                                                                                                                                                                                                                                                                                                            | Goes                                                                                                                                                                                                                                                                                            |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| list              | every abstraction in design.md's table (Step, Find, KeysAt, Locate, Rank, Compare, RanksIn, Place, Extent, Gap and Landing, Drop, Pages, Removal, tracked keys); the logic and tests of the modules in the first two groups above; the cases in design.md as acceptance tests; `render`'s keyed reconciler, inside the DOM renderer | closures, promises and `watch` as the composition mechanism; facets as the way state reaches the DOM; microtask ordering; popover, dismiss, focusReturn, focusWhen, notes and hoverIntent as `list` modules (D6: their pure halves become modules, and their platform halves go into renderers) |
| menus             | the four surfaces, as hand-wired widgets; radialStep; answers (as streamed answers); the commands' shape; "none opens itself"                                                                                                                                                                                                       | the DOM wiring inside each surface; generated ids per surface                                                                                                                                                                                                                                   |
| keybinds          | the engine, tables, schemes, evidence, rebinding, formatting, and syntax; the listeners, as the DOM's input sources                                                                                                                                                                                                                 | `run(event)` taking a DOM event (it takes normalized input); the overlay rule's `composedPath` (it is decided from the view)                                                                                                                                                                    |
| keybinds-settings | the panel, as a widget of modules over keybinds' rebinding                                                                                                                                                                                                                                                                          | the DOM parts and the `data-keybinds` hook (D8)                                                                                                                                                                                                                                                 |
| actions           | invoke, pending work, usage and adaptiveSlots, rewritten as modules with questions in place of promises                                                                                                                                                                                                                             | `AbortSignal` as the cancellation mechanism inside modules (it stays at the host's edge)                                                                                                                                                                                                        |
| text              | the Text, Edit and Rules ports, rebasing, the viewer's tree walk; roving tabindex as a module of its own (D6)                                                                                                                                                                                                                       | its CodeMirror view, decorations, tooltips (D9)                                                                                                                                                                                                                                                 |
| core              | the contract (plain data, pure functions, effects as data, ownership, `View` and `Part`, integer widths), the host (timers, sources), the messages, the DOM, terminal and web renderers, the generic framework adapters, `elements`, and codegen whole (plan, JavaScript, Lua, equivalence, frameworks, manifest)                   | the monolithic `list`, `menu`, `select`, `reorder` and `dialog` (re-made as hand-wired widgets); `keydown` handling inside widgets; `translate`; the scalar `Pending`; the contract's fixed `request` kinds and the single `Source` interface; `compose.js`'s capture/bubble tables; `listens`  |
| solid             | the bridges (`toObservable` and the rest) become the Solid renderer's way of reading state; `componentItems` becomes framework-drawn item content                                                                                                                                                                                   | a bridge per abstraction (the view replaces them)                                                                                                                                                                                                                                               |

### Packages

The split into packages is settled by one engineering rule: **a package boundary goes where dependencies differ, and
nowhere else.** Bundle size doesn't depend on the split, because every package is `sideEffects: false` and has no
registry, so a bundler keeps only what is called (C4). What a split changes is what a consumer installs, which peer
dependencies it has to satisfy, and what is versioned together. The rule therefore gives:

| Package                                       | Holds                                                                                                                                                     | Depends on                               | Why it is separate                                                                                            |
| --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `interact-behavior`                           | every behavior module and its local implementations (arrays, layouts, placement, gaps), the pending-value kinds, text editing's modules, actions' modules | nothing                                  | Pure, and the same on every target. Splitting it further adds versions to keep in step and buys nothing.      |
| `interact-widgets`                            | the ready widgets and their default bindings and messages                                                                                                 | behavior                                 | A hand-wired module of its own, so an app that wires its own widgets doesn't take the ready ones' versioning. |
| `interact-bindings`                           | keybinds' engine, schemes, rebinding and formatting                                                                                                       | nothing                                  | Used without widgets (pc-as-a-game uses it on its own).                                                       |
| `interact-dom`, `interact-terminal`           | a renderer and its input sources: DOM (light, shadow, custom elements, SSR, since all are HTML), terminal                                                 | behavior, input                          | Each needs a platform the others don't have.                                                                  |
| `interact-react`, `-vue`, `-svelte`, `-solid` | React, Vue, Svelte, Solid, each with generic and headless modes, generated                                                                                | the DOM package, the framework as a peer | Peer dependencies can't be optional per export, and an app installs one framework.                            |
| `interact-codegen`                            | the generator and its printers                                                                                                                            | TypeScript (to read the subset)          | A build tool, never installed by an app.                                                                      |
| `interact` in each language's own registry    | generated modules plus that language's runtime pieces, published in that language's ecosystem (LuaRocks, and so on)                                       | that ecosystem                           | It isn't an npm package at all.                                                                               |

The rule decides how D6's shared pieces move. Popover, dismiss, focus, notes and hover intent each split into a pure
half, which goes to behavior as modules (the placement solver, the dismissal decision, focus as state, hover intent's
timer), and a platform half, which goes into the DOM package as renderer operations (the top layer, outside-press
detection, `.focus()`). Roving tabindex is a module in behavior, with tabindex as meaning in the view. All packages keep
the `@pterror/` scope. "Bindings" replaces "keybinds" because the package binds pointer and pad input as well as keys.
`list`, `menus`, `core`, `elements` and `keybinds-settings` go: their contents are spread across these packages by the
same rule.

### Migration

What the repository has:

- The core is private 0.0.0, and nothing outside interact uses it.
- The modules are used by pc-as-a-game (in five files) and by SillyTavern, which installs interact from git.
  `list@0.1.0` and keybinds are released.
- Having two stacks side by side is the problem this design fixes.

The trade-offs:

- **All at once** (the new stack is built, every consumer moves, and both old stacks are deleted in one change). There
  is never a third stack, and nothing is built twice. But nothing can ship until the whole of what a consumer uses is
  rebuilt, the branch lives a long time, and every consumer breaks on the same day.
- **Widget by widget** (each new widget replaces its old version as it lands). Each step ships and is used at once. But
  all three stacks live side by side until the last step, which is the same failure, made larger. Each step also needs a
  bridge between new state and old modules (an Observable over a widget's reader, a facet over its view). That is code
  written to be thrown away, and nothing stops it from becoming permanent.

Engineering sense settles most of the order. The core's widgets, `translate` and `compose.js` go first, because nothing
depends on them. The new layers are then built bottom up: behavior, the view, input, the DOM renderer, codegen, and then
the widgets, each checked against C0–C15 as it lands. The old modules are never bridged to the new stack. Each consumer
moves in one change once the new stack covers everything it uses, and an old module is deleted when its last consumer
has moved. pc-as-a-game and SillyTavern stay pinned to the current modules until the new stack covers what each of them
uses (the owner: "yeah idc").

## What changes for pc-as-a-game

pc-as-a-game uses `list`, `menus`, `keybinds`, `actions`, `text`, `markdown` and `solid`'s `componentItems`, through a
path map into interact's sources (`tsconfig.json:27`, `packages/bundle/src/index.ts:56-66`). It doesn't use
keybinds-settings, the context menu or the cheatsheet, and it has no SSR and no terminal UI.

- **The canvas** (`packages/canvas/src/index.tsx`) uses `render`, `flowMount`, `place`, `cards`, `radial`, `mark`,
  `items`, `drag`, `follow` and `componentItems`. These become a canvas widget: layouts as modules (cards, radial, and
  its own freeform, which then doesn't measure through the DOM itself), selection, open and over as states rather than
  `mark` facets, drag as a gesture with Gap and Drop questions, and items drawn by Solid as framework content. The app's
  own DOM queries (`.item[data-key]` lookups, `elementsFromPoint` for drop targets, and nearest-item navigation) are
  replaced by the renderer's hit-testing and a Step over the layout.
- **The palette and the ring** (`packages/commands/src/index.tsx`) are ready widgets, so the app no longer makes their
  host elements. The type-to-search workaround, which writes `palette.field.value` and dispatches a synthetic `input`
  (`packages/gestures/src/index.ts:78-82`), becomes a `type(text)` move. The ring can fill its slots as answers stream
  in, rather than waiting for every source (`drain`).
- **Keys.** `schemes`, `schemeEvidence`, `keybinds` and `byPlatform` stay. Commands take normalized input instead of a
  DOM event. The editor's own save and Escape `keydown` handling (`packages/present/src/index.tsx:300-307`) can go
  through keybinds like everything else.
- **Actions.** `invoke`, `firstAsk`, `pending`, `usage` and `adaptiveSlots` keep their behavior. `pending` becomes
  `cancelableWork` ([Names](#names)), and an ask gets its answer through the question protocol. Escape still cancels.
- **Popovers and notes.** `popover`, `dismiss` and `notes` move out of `list` (D6), so the import paths change. The
  app's `panel()` builds a popup widget instead of wiring a popover and dismissal by hand.
- **CSS.** Every interact hook the stylesheet uses changes name under the one rule (D8): `.item[data-settling]`,
  `[data-note]`, the palette's and ring's `[data-active]`, and the app's own `mark`-made `data-selected`, `data-open`
  and `data-over`. ARIA selectors (`[aria-disabled="true"]`, `[role="option"]`) stay. `:popover-open` stays if the DOM
  renderer keeps popups in the top layer.
- **Text.** `textEditor` and `viewer` are replaced by the renderer-neutral text modules (D9). The markdown grammar and
  Rules carry over. The app's editor wiring (`packages/present/src/index.tsx:264-326`) is rewritten, and its own text
  store becomes a Text port.
- **Not on interact today**, and could be after this: inline rename and field asks (`askOnLabel`, `askInField`), asking
  by pointing, picking, and bringing things in by drop or paste. Each of these is a text field, a gesture or a pick in
  the new terms.

## Checks

Each check is either executable (it says how it runs and what passes), or stated precisely enough to make so. A check
names the requirements it covers. The table at the end shows that every requirement and decision is covered.

### C0. Everything together

One widget, a listbox with typeahead, range selection, windowing and reorder over a source that answers late, is
composed once from modules and goes through C1 to C12 as a single run. Nothing in it is special-cased for a check. This
is the check that the requirements hold _together_: for example, that the fast path of C11 is the same code the async
run of C7 exercises.

### C1. One widget, every target

_Covers R4, D4, R10._ The listbox of C0, from one source file and the same modules, is driven by one script of
normalized inputs (keys, pointer presses on parts, typed text, answers from a fixed fake source, including late ones)
through:

1. the DOM renderer, light DOM, in a browser (Playwright, as `test/browser.js` runs today);
2. the DOM renderer in a shadow root, as a custom element;
3. React, Vue, Svelte and Solid (generic mode), at the versions in `test/frameworks/`;
4. the headless mode in React, with app-written markup;
5. the terminal renderer, with a scripted raw-mode input stream;
6. the generated Lua widget under LuaJIT, with a Lua driver that feeds the same inputs.

It passes when, after every input, all six give the same normalized view (roles, ARIA, states, focus, the keys drawn and
their order), the same changes reach the app, and the same announcements are made. The view is normalized by a function
from `View` to a canonical tree, and the DOM side is read back through the accessibility tree.

### C2. Modules are pure and DOM-free

_Covers D3, R4._ For every behavior module and widget:

- the package's `tsconfig.json` has `lib` without `DOM`, and type-checking passes (a reference to `document`, `Element`,
  `Event`, `KeyboardEvent` or `AbortSignal` fails it);
- codegen's subset check passes, and the subset forbids closures that escape, promises, `async`, `this`, mutable
  module-level state, and globals other than `Math`;
- a property test: for random states and inputs, `step` called twice on deep copies of the same state and input gives
  deep-equal results, and readers called on equal states give equal results.

### C3. Dependency inversion

_Covers R1, R2._ Over the import graph:

- a behavior module imports only type declarations, from no file but its own;
- a widget imports modules and the abstractions they declare, and no renderer, input source or platform;
- a renderer imports no module or widget;
- **R2's multiplicity rule:** for every abstraction a module declares (each question kind, `apply`, each layout, each
  gap rule, each input source, each renderer), the repository holds at least two implementations, each used by at least
  one test. An abstraction with only one is listed in a file `single-implementation.md` with the reason it is "the
  literal only possible way", and that file needs the owner's sign-off. The check fails on any abstraction that is
  neither covered by two implementations nor listed.

### C4. No registry; tree shaking

_Covers R1._

- A lint finds no module-level `Map`, `Set`, object or array that is written after load, and no function that adds to
  one. The only exception is `customElements.define` in generated element files, which is the platform's registry,
  called by the app's import of that element.
- A bundle of an app that uses only a plain listbox (no typeahead, no windowing, no drag) is built with Bun's bundler,
  minified. It passes when none of the typeahead, windowing, drag, rangeSelection, placement or terminal modules'
  exported symbols appears in the output (checked through the bundle's metafile), and the bundle is smaller than React
  (`react` + `react-dom`, minified and gzipped, at the newest version the framework tests cover) (D11). The same holds
  for every ready widget, and for an app using all of them.

### C5. A feature is a new module

_Covers R1, D3._ For each of these, starting from a widget without the feature, the feature is added by a commit that
**adds files and changes only widget wiring files**, with no change to any existing behavior module, renderer, input
source or codegen file:

- typeahead added to a listbox;
- range selection added to a listbox;
- windowing added to a listbox (a long list, as design.md's case 8);
- reorder by drag added to a listbox;
- submenus added to a menu;
- a new placement rule (for example, keep in a container instead of the window) added to a popup.

The check is a script over the git history of fixtures under `test/features/`: for each fixture's "add" commit,
`git diff --name-status` shows only `A` for module files, and `M` only on files that match the widget-wiring pattern.

### C6. No keys and no DOM in behavior

_Covers D3, D5._

- A grep over behavior modules and widgets finds no key name (`'ArrowDown'`, `'Escape'`, `'Enter'`, `' '`, `'Home'`,
  `altKey`, `key:`, `code:`), and no platform event type (`keydown`, `pointerdown`, `click`).
- Every widget's default bindings are data in a separate file. Rebinding one move (for example, the listbox's "next" to
  `j`) through keybinds' rebinding changes behavior identically in the DOM, the terminal and Lua (C1's script, with
  `j`).

### C7. Async in general

_Covers R11, D7._ An adversarial implementation wraps any implementation, and it delays each answer by a random time,
splits an answer into random increments (`more: true`), merges answers from two sources, reorders answers to different
questions, fails some, and honors `cancel` only some of the time. For every widget and random input runs (seeded and
reproducible), it passes when:

- **only the latest answer is used.** At each point, every module's state equals the state of a reference run in which
  only the latest question per (module, kind) was answered, with the answers received so far;
- **cancellation.** Every superseded question gets a `cancel` effect, and no state changes because of an answer to a
  canceled question;
- **incremental answers** are shown as they arrive. After each part, the view includes it;
- **failures** reach a reader, and asking again works;
- **pending values:** for a value of each `apply` kind (scalar, set, ordered collection, text), N concurrent changes are
  confirmed and refused in random order. After each settlement, what shows equals
  `apply(appValue, unsettled changes in order)`, and once all are settled it equals the app's value.

### C8. SSR and hydration

_Covers R4, R10._ Every ready widget is rendered to HTML by the SSR renderer with no DOM (Bun, no happy-dom). That HTML
is loaded in a browser and hydrated by the DOM renderer, in light and shadow DOM (declarative shadow DOM). It passes
when a `MutationObserver` records no change to attributes, children or text during hydration other than the addition of
listeners, the accessibility tree before and after is the same, and C1's script then runs as it does on a client-only
page.

### C9. Ergonomics

_Covers R8, R3, D11._ React is the worst case allowed ("smaller than react, react is a worst case"):

- **Ready use.** For each framework, each ready widget used with defaults takes fewer lines and fewer concepts (imports,
  components, props) than the same widget in React with react-aria-components. It also takes no more than the best
  reference library for that framework (C12).
- **Swapping.** Replacing any one implementation in a ready widget (Find, Step, `apply`, placement, a binding) is one
  parameter, and the widget source isn't copied. Passing an implementation of the wrong shape is a type error (a
  `@ts-expect-error` test per abstraction).
- **Own widgets.** The listbox of C0, wired by hand from modules, is shorter than the same listbox built in React from
  react-aria's hooks.
- **Inference.** In all of the above, no type argument is written by hand.

### C10. Generated is better than handwritten

_Covers R5._ For the listbox, the menu, the select and the combobox, a handwritten reference implementation exists in
JavaScript and in Lua. Each is written for speed by someone who hasn't read the generated output, and is checked for
equivalence with C1's script. Generated code passes when, against the reference in the same language and runtime, it:

- runs C11's workload no slower (median of 30 runs, with the 95% confidence interval of the ratio below 1.0);
- allocates no more per input (JavaScript: Bun's heap statistics; Lua: `collectgarbage('count')`);
- is no larger, gzipped;
- gives the same behavior (C1's equivalence).

**The manifest:** the generated `custom-elements.json` validates against schema 2.1.0 with ajv (already a dev
dependency), and for each element it lists every prop as an attribute or property, every event, part, slot and custom
state that the renderer can produce. This is checked by rendering every state of the element and collecting the hooks
seen.

### C11. Performance against LuaJIT

_Covers R6._ R6 is about performance in general, so this is a suite, not one benchmark, and it grows with the library.
For every ready widget and every target, it measures:

- throughput of `step` over a fixed input script (moves, typing, selection, answers from a local source), at sizes up to
  10^6 items;
- the latency of one input, from input to the platform being updated, including the renderer;
- startup (first view drawn) and memory per item;
- SSR throughput.

For each measurement, the baseline is the same work under LuaJIT, done by the faster of the generated Lua and the
handwritten Lua reference (C10). It passes when, in every runtime interact targets (Bun, Node, V8, SpiderMonkey and
JavaScriptCore in browsers, and each other language's printer), interact takes at most 2× the baseline time. The suite
runs in CI on a fixed machine class, and a measurement that has no LuaJIT counterpart (a DOM update) is compared against
the same update driven by the LuaJIT build through the same platform bridge.

### C12. Quality against the best libraries

_Covers R7, R9._

- **Coverage:** every pattern in the WAI-ARIA APG (accordion, alert, alert dialog, breadcrumb, button, carousel,
  checkbox, combobox, dialog, disclosure, feed, grid, landmarks, link, listbox, menu and menubar, menu button, meter,
  radio group, slider, multi-thumb slider, spinbutton, switch, table, tabs, toolbar, tooltip, tree view, treegrid,
  window splitter) exists as a ready widget, and so does every widget the reference libraries below ship between them
  (the "usual extras": date and time fields and pickers, calendar, color picker, toast, tag group, number field, search
  field, file drop, drag and drop between collections, virtualized table, and so on). The list is a research result,
  kept in the repository and updated as those libraries change.
- **The APG's keyboard tables** are a test per pattern, written from the APG page, run through C1's targets.
- **axe-core** reports no violations in every state of every widget (axe-core is already a dev dependency).
- **Parity with the best library for each framework.** The comparison set is research, not a decision. It is the widely
  used accessible component libraries for each framework: for React, react-aria-components, Radix and Ark; for Vue, Reka
  and Ark; for Svelte, Bits UI, Melt and Ark; for Solid, Kobalte and Ark; for custom elements, Shoelace/Web Awesome. For
  each widget, interact has to match the best of the set on every axis: APG conformance, the interaction tests ported
  from each library, axe, bundle size, and supported versions. A failure is a bug, or a difference the owner has
  accepted.
- **Versions** (R7's "ideally supprot multiple"; the owner: "ideally every version is soft supported, just not
  necssarily actively maintained"). There are two tiers:
  - **Actively maintained:** tested in CI, and bugs are fixed. This covers every major version that has had a stable
    release in the last twelve months, at every minor version within it. CI checks this range against npm's dist-tags.
    It fails when a new stable major or minor is missing from `test/frameworks/`, and it moves a major to soft support
    once that major has gone twelve months without a release. As of 8 Dec 2026, by npm, the range is: React 19.0–19.3;
    Vue 3.5 (3.6 joins when it is stable, and is tested from its release candidates); Svelte 5.0–5.60; Solid 1.9 and 2.0
    (2.0.5 is `latest`, and 1.9.20 is `v1-latest`).
  - **Soft supported:** expected to work, but not guaranteed or actively tested. This is every other version, as far as
    a version can run the adapter at all. Where a version lacks something an adapter needs, it gets an adapter of its
    own if one can be written. Only what can't work at all is left out.

  | Framework | Soft supported                                                                                                                                                                                                    | Needs an adapter of its own                                                                                                                                                       | Can't work, and why                                                                                                                                                                                                     |
  | --------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | React     | 16.0 onward for generic components; 16.8 onward for headless mode. Before 18 there is no `useId`, so ids that have to match between SSR and hydration come from the app's naming, which the core already accepts. | none                                                                                                                                                                              | Headless mode before 16.8: it is hooks, which 16.8 introduced. Generic components before 16.0: React 15 drops attributes it doesn't know, such as `popover`, `inert` and `part`, so the view can't be drawn faithfully. |
  | Vue       | 3.0 onward. Before 3.5 there is no `useId`, so SSR ids come from the app's naming.                                                                                                                                | Vue 2.7, whose render function and VNodes differ from Vue 3's, while its composition API is enough. Vue 2.0–2.6 can also run that adapter with the `@vue/composition-api` plugin. | Vue 1: it has no render functions, so components can't be generated for it.                                                                                                                                             |
  | Svelte    | 3 and 4, through the legacy-syntax components (`packages/svelte/src/legacy`); 5 through runes.                                                                                                                    | none                                                                                                                                                                              | Svelte 1 and 2: their component format and compiler API differ, and they have no `svelte/store` contract. Generating for them would take a third printer for a dead format. They are left out until someone needs them. |
  | Solid     | 1.0 onward (`createRoot`, `getOwner`, `runWithOwner`, `untrack` and `onCleanup` all exist in 1.0); 2.x.                                                                                                           | Solid 2, which already has its own adapter (`solid-2`) beside `solid-1`.                                                                                                          | Solid before 1.0: prerelease APIs that changed without notice.                                                                                                                                                          |

  Today's `test/frameworks/` (React 18, Vue 3.3 and 3.4, Svelte 4, Solid 2.0 rc) is out of date for the actively
  maintained tier. Those versions stay tested as soft supported, for as long as they are kept.

- **Screen readers:** a manual matrix (NVDA + Firefox, JAWS + Chrome, VoiceOver + Safari, TalkBack + Chrome) per widget,
  recorded in the repository with the date it was run.

### C13. Styling hooks follow one rule

_Covers D8, R10._ For every ready widget, in every state that C12 reaches:

- in light DOM, the set of hook attributes on each element equals the rule applied to that part's name and states, and
  nothing else (no hook is written outside the renderer);
- in shadow DOM, each element's `part` and the host's custom states are the same rule's shadow mapping;
- a lint finds no `data-` or `part` literal in modules, widgets or ready widgets.

### C14. Names

_Covers R12._

- A glossary file lists every exported name with one meaning. A script fails when an export isn't in it, or when one
  name is exported from two packages with different meanings (the collisions in [Names](#names) fail it today).
- The glossary starts from the table in [Names](#names). A name passes when it means one thing across every package, and
  that meaning is the platform's, ARIA's or the ecosystem's wherever one exists.

### C15. Shared pieces are where they belong

_Covers D6._ `list` exports no popover, dismiss, focus, notes or hover-intent module; `text` exports no roving-tabindex
module. Each of those exists in the package that [Packages](#packages) gives it, and every consumer imports it from
there.

### Coverage

| Requirement or decision                      | Checks      |
| -------------------------------------------- | ----------- |
| R1 modularity, no registry                   | C3, C4, C5  |
| R2 multiple implementations                  | C3          |
| R3 general purpose                           | C9, C12     |
| R4 not DOM-specific, SSR, other languages    | C1, C2, C8  |
| R5 codegen better than handwritten, manifest | C10         |
| R6 speed against LuaJIT                      | C11         |
| R7 quality                                   | C12         |
| R8 ergonomics                                | C9          |
| R9 comprehensive                             | C12         |
| R10 shadow and light DOM                     | C1, C8, C13 |
| R11 async                                    | C7          |
| R12 names                                    | C14         |
| D3 pure modules, hand composition            | C2, C5, C6  |
| D4 rendering abstraction                     | C1          |
| D5 input abstraction                         | C6          |
| D6 shared pieces moved                       | C15         |
| D7 pending values                            | C7          |
| D8 one hook rule                             | C13         |
| D9 text editing anywhere                     | C1, C2      |
| D10 every language                           | C1, C2, C11 |
| D11 smaller than React                       | C4, C9      |
| all together                                 | C0          |

## Settled during the build

Building the design met choices it doesn't name. Each below is settled by a requirement, a decision, the naming rule or
engineering sense, and the reason is given. None changes a requirement or decision above.

**Protocol and shapes**

- A question's id comes from a counter in the module that asks it. A widget that lets a question out keeps the ids it
  lets out unique within the widget, and routes the reply back to the module that asked. A failure carries `error` as a
  string, worded by the implementation: every target can hold a string exactly, and a reader can show it.
- Moves are records tagged by `type`. The move that makes an item active is `toItem`, not `toKey` (Names: "key" is a
  keyboard key).
- Find asks `{ prefix, from, next }`. A search that may stay on the item it starts at (`next: false`) is what keeps the
  active item while a longer prefix still matches it, which "after" can't express.
- rangeSelection asks Compare as one batched question about the items drawn: "only the latest question per module"
  allows one out at a time. Windowing takes the item count as an input. Locate answers `{ rank }`, ItemsAt answers
  `{ from, items }`, and each part of an ItemsAt answer fills its own ranks; a later part of any other answer replaces
  the one before.
- scrollAnchor's question is `placeStarts`. A layout's `place(layout, rank)` already means "where a rank goes", and a
  word means one thing.
- Normalized input: keys `keyDown`/`keyUp` with UI Events `key` and `code`; `pointer` with `phase`, the part and item
  hit, and modifiers (mouse bindings take them); `wheel` in the renderer's units; `padButton`; `keyboardLost` when the
  window loses focus; `text`. Every device input carries `now`, from a clock the app gives the input source, because
  timers and inputs need one clock and a terminal stamps nothing. Typed `text` isn't bound to commands; typeahead binds
  the printable key, as keybinds did.
- Facts a renderer reports: `focused`, `scrolled` (with whether a person scrolled), `measured`, `resized`, in the same
  shapes on every renderer.
- The effects a gesture asks of a renderer are `setPointerCapture`, `releasePointerCapture` (the Pointer Events methods,
  in their platform meaning), `suppressActivation` and `preventDefault`.
- A `Rect`'s `width` may be `null` ("to the end edge of the part that holds it") and its `height` `null` ("the content's
  height"), so a layout places rows before anything is measured, on the server too.

**Bindings**

- keybinds' `when()` callbacks and "returning false passes the key on" can't exist in a pure engine. Bindings take
  `when`/`unless` conditions that the scope names in `where`. All binding syntax (`:up`, `:hold`, sequences) is always
  on. Overrides are stored as `{ id, field, bindings }` records; an app's saved keybinds data is converted when it moves
  to bindings.
- Pads go to what has focus, as in keybinds.

**Defaults** (each a parameter the app can change)

- Typeahead pause 500 ms (design.md's proposal), drag threshold 4 px, overscan one screen each way, row height 32 px and
  8 rows in view until measured, and keybinds' hold delay and sequence timeout.
- A layout given rows of zero height, or a position that isn't a number, has no rows in view.
- The listbox follows the APG's recommended selection model: moving the active option doesn't select it. A click selects
  on release, so a press that becomes a drag selects nothing.
- Typed text arriving in one input is a prefix like a typed character, so typing it again cycles.
- A drop whose dragged item or target is no longer shown is refused: no change, no announcement, the drag answered
  `false`.

**Code generation**

- Recursion is in the subset: JavaScript and Lua express it exactly, and the listbox answers immediate questions
  depth-first. Functions in a cycle are planned conservatively.
- A reader's result is valid until the next `step` of that state, the same ownership rule as a step's result.
- The subset includes `flatMap`, and records keyed by data (`Readonly<Record<string, V>>`, made by `Object.fromEntries`,
  read only where `Object.hasOwn` holds, a number key standing for its text as in JavaScript). An index from item to
  rank needs one, and both JavaScript and Lua hold it exactly; these are still plain records. One is also made from
  another with one key set, `{ ...d, [k]: v }`, and its values may then be `null` (a key set to `null` is still held):
  an index kept beside a changing set needs it. It is generated as a copy with the key set, or as the key set in place
  where the state owns the record; Lua holds a `null` value as a table standing for it, since a key holding `nil` isn't
  there.
- Item ids are unique in a collection: an id is an item's identity. Implementations that index a collection stay
  correct, though slower, when a collection breaks that.

**Widgets**

- A feature of a widget is a wiring file of its own (`listbox-typeahead.js`, `listbox-range-selection.js`,
  `listbox-windowing.js`, `listbox-order.js`, `listbox-reorder.js`, `listbox-drag.js`), next to the parts every listbox
  has (`listbox-navigation.js`, `listbox-selection.js`, `listbox-commands.js`, `routes.js`). Each exports the functions
  that hand its module an input, answering its questions in place or letting them out, over any widget state that has
  its fields. A widget is a file that lists calls to them: which part each input goes to, which parts follow which, and
  the view. `listbox` composes no feature; `fullListbox` composes them all. A feature's default bindings and messages
  are data files of its own, and a composed widget's table and messages list them.
- Where a part hands on to the widget (a move's answer in place goes back through the widget's navigation; the order
  changed; the commands waiting), it calls a function of the widget's wiring: a constant record of the widget's own
  functions, passed as the first argument. Range selection's navigation keeps, for each move, whether it extends, so
  every navigation input of a widget composing it goes through it. Depth-first answering stays as it was: an answer in
  place is handled before the step that asked returns. The code generator specializes the record away, as it does the
  implementations, so each call is direct in the generated code.
- Every part's step gives the one `Result` type (`routes.js`), which the code generator takes as a step of the widget.
- Page Up and Page Down come with windowing, which knows the options in view. A plain listbox draws every option where
  the platform flows it, from an ItemsAt answered in place, and its ready component selects one option at most unless
  `multiple` is given.

**Packages**

- The JavaScript host (behavior's `host`) is in interact-behavior: it depends on nothing, takes the clock and the
  scheduler as parameters, and isn't a behavior module.
- Custom elements stay in their own package (`elements`), not in interact-dom: a generated element imports its widget,
  and C3 forbids a renderer to import a widget.
- An abstraction is "used by a test" when a test exercises it, directly or through what it imports.
- The core went when the new framework packages and elements replaced it, not first: its host, renderers, framework
  adapters, elements and code generator all ran through `compose.js`, so removing it first would have broken them.

**Frameworks and elements**

- Generated components take `implementations` (answered in place) and `hostImplementations` (questions let out), plus
  `id`, `partIds` and `outside`. A part's id is `<id>-<part>` unless `partIds` gives a part drawn once an id of the
  host's (**(P)** keyed by part id, `{ trigger: 'fruit' }`): one mechanism, in the DOM's naming, for every widget, so a
  reference from outside (a `<label for>` on a labelable part, an `aria-labelledby` elsewhere) can name a part. Parts
  drawn per item keep their made ids. Bound values are `items` and `selected` (the selection's own value: a set of
  options, or intervals with range selection). Where a framework has no `useId` (Vue before 3.5), `id` is required.
- Headless props carry attributes and a ref, and the platform listens on the root part's element: the same input source
  then serves every mode.
- Each ready widget's element is `interact-<name>` (`interact-listbox`, `interact-full-listbox`), in a shadow root
  unless it has a `light` attribute, and dispatches cancelable `itemschange` and `selectedchange` with the value in
  `detail.value`.
- In shadow DOM, a state's hook is its name only: a `part` token and `:state()` can't carry a value.
- A ready component runs its widget wired with the indexed implementations (`indexedListbox`, `indexedFullListbox`), so
  a move, a search or a reorder costs the same at any size (R6). The app's `items` stay an array: the component indexes
  them at its edge when they change, as it turns a controlled value into ids there. The array wirings (`arrayListbox`,
  `arrayFullListbox`) stay as another implementation (R2).
- Svelte 3 and 4 (soft supported) hydrate with changes C8 doesn't allow, and these come from Svelte 4 itself. Spread
  attributes aren't claimed, so `claim_element` removes and re-sets every attribute. An `{#if}`, `{#each}` or
  `<svelte:element>` that isn't followed by an element gets an anchor text node that is inserted, never claimed. A
  generic component needs all three. Svelte 4's C8 test asserts that hydration changes nothing else, that the tree
  matches apart from empty text and how styles are written, and that C1's script then runs. Svelte 5 passes C8 in full.

**The plain listbox**

- The plain listbox selects one option unless `multiple` is given, as the APG's basic listbox does. Page Up and Page
  Down come with windowing, which is what knows how many options are in view; the APG makes them optional.
- Space types a space while a prefix is under way through typeahead's own `typeSpace` binding, so the plain listbox's
  bindings name nothing of typeahead.

## Open questions

None. The owner has answered or delegated everything the first draft left open, and the requirements or engineering
sense settle the rest. The section that covers each topic says how it was settled.
