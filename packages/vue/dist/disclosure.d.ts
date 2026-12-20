/**
 * The disclosure of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/): a button that shows and
 * hides a panel. `open` is its state: the app's when its prop is given, and the component's own otherwise, starting
 * from `defaultOpen` (closed when neither is given). A press on the button (Enter, Space, or the pointer let go on it)
 * flips it, a change told to the app, which settles it. `trigger` is the button, drawn as a `<button>` holding the
 * `summary` slot, and `panel` the panel, holding the default slot and hidden while the disclosure is closed.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const Disclosure: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<import("@pterror/interact-widgets/disclosure-component").DisclosureProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>>;
/**
 * The disclosure of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/): a button that shows and
 * hides a panel. `open` is its state: the app's when its prop is given, and the component's own otherwise, starting
 * from `defaultOpen` (closed when neither is given). A press on the button (Enter, Space, or the pointer let go on it)
 * flips it, a change told to the app, which settles it. `trigger` is the button, drawn as a `<button>` holding the
 * `summary` slot, and `panel` the panel, holding the default slot and hidden while the disclosure is closed.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useDisclosure: (props: () => import("./ready.js").ReadyProps<import("@pterror/interact-widgets/disclosure-component").DisclosureProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Disclosure, useDisclosure };
