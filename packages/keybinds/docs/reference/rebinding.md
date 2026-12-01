# Rebinding

What keeps, records and shows people's bindings. The UI that shows them is in `@pterror/interact-menus` (the cheatsheet,
palette and menus) and `@pterror/interact-keybinds-settings` (the settings panel).

## Strings

```ts
const defaultStrings: Strings // every word, in English
type Strings = Readonly<Record<string, string>> // by name: shift, release, pressKey, ...
type StringsOption = Readonly<Partial<Strings>> | undefined
function withStrings(strings?: StringsOption): Strings
```

Every word keybinds shows comes from a `strings` option holding any of `defaultStrings` to replace; the rest stay
English. The inputs (`rebindKeys`, `rebindMouse`, `rebindPad`, `rebindAxes`) take it for their names and prompts, and
how a binding's parts read (`bindingParts`, `formatKey`, `formatMouse`, `formatPad`, `formatAxis`, `formatSteps` and
`formatModifier` take it last). Symbols (arrows, ⌘, key letters) are not words and are not in it. Modifiers show as
symbols on a Mac and as `ctrl`, `alt` and `shift` elsewhere.

## byPlatform({ mac, other })

Chooses by the platform `$mod` is decided by: `keys: byPlatform({ mac: ['alt+Escape'], other: ['ctrl+Space'] })` is the
Mac's binding on a Mac and the other elsewhere. Its second argument, whether this is a Mac, defaults to whether it is.

## modifierOpens(options)

```ts
function modifierOpens(options: ModifierOpensOptions): () => void
type ModifierOpensOptions = Readonly<{
  open: Observable<boolean>
  setOpen: (open: boolean) => void
  modifier?: string // default "$mod"
  delay?: number // default 1000 ms
  target?: EventTarget
}>
```

Opens something (a cheatsheet) while `modifier` is held alone for `delay` ms, until let go, or once it is tapped twice,
until tapped twice again or closed otherwise.

## rebindKeys(options?), rebindMouse(), rebindPad(options), rebindAxes(options?)

```ts
function rebindKeys(options?: KeysOptions): Input
type KeysOptions = Readonly<{ syntax?: readonly KeySyntax[]; layout?: Observable<Layout>; strings?: StringsOption }>
type Input = Readonly<{
  field: 'axes' | 'keys' | 'mouse' | 'pad'
  label: string
  prompt: (release: boolean) => string
  record: (options: RecordOptions) => () => void
  lookup: (binding: string) => string
  parts: (binding: string) => readonly string[]
  available?: () => boolean
  watch?: (listener: () => void) => () => void
}>
```

Each input as a settings panel shows and records it. `rebindPad({ pads })` is recordable only while a pad is connected;
`rebindAxes({ pads?, syntax?, layout? })` records an axis.

## schemes(options), schemeEvidence(options)

```ts
function schemes(
  options: SchemesOptions,
): Readonly<{ commands: readonly Command[]; reverted: () => void; stop: () => void }>
type SchemesOptions = Readonly<{
  schemes: readonly Readonly<{ name: string; bindings: Readonly<Record<string, Rebindable>> }>[]
  native: string // byPlatform({ mac: 'mac', other: 'cua' })
  commands: Readonly<Record<string, Handler>>
  evidence: Evidence
  context?: () => string
  disabled?: Readonly<{ has: (scheme: string) => boolean }>
  reverts?: readonly string[] // undo, cancel
  margin?: number // default 2
  cohesion?: number // default 0.1
  settle?: number // default 3000 ms
}>
function schemeEvidence(options: Readonly<{ state: EvidenceStore; halfLife?: number }>): Evidence
type EvidenceStore = Readonly<{ get: () => EvidenceState; set: (state: EvidenceState) => void }>
```

Control schemes as starting guesses: one command per input, whose `run` chooses what the input means where it is
pressed. Native starts `margin` ahead and wins a conflict; another scheme applies where native means nothing; another
wins a conflict only by evidence, from the person carrying on after a meaning (for it) or reverting it (against). A
scheme's other inputs count a little (`cohesion`); recent evidence outweighs old (`halfLife` records). Bind custom
bindings ahead of `commands`: they are configured, never inferred.
