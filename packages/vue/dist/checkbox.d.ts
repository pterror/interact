/**
 * The checkbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/): checked, not, or (the
 * third state) `mixed`. `checked` is its state: the app's when its prop is given, and the component's own otherwise,
 * starting from `defaultChecked` (not checked when neither is given). A press (Space, or the pointer let go on it)
 * flips it, a mixed one becoming checked, a change told to the app, which settles it; with `triState`, the APG's
 * mixed checkbox, a press cycles mixed, checked, unchecked and mixed again. `checkbox` is its one part,
 * holding the app's content, which names it.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const Checkbox: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<import("@pterror/interact-widgets/checkbox-component").CheckboxProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>>;
/**
 * The checkbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/): checked, not, or (the
 * third state) `mixed`. `checked` is its state: the app's when its prop is given, and the component's own otherwise,
 * starting from `defaultChecked` (not checked when neither is given). A press (Space, or the pointer let go on it)
 * flips it, a mixed one becoming checked, a change told to the app, which settles it; with `triState`, the APG's
 * mixed checkbox, a press cycles mixed, checked, unchecked and mixed again. `checkbox` is its one part,
 * holding the app's content, which names it.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useCheckbox: (props: () => import("./ready.js").ReadyProps<import("@pterror/interact-widgets/checkbox-component").CheckboxProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Checkbox, useCheckbox };
