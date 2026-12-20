/**
 * The toggle button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): a button that is pressed
 * or not, as `aria-pressed` says. `pressed` is its state: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultPressed` (not pressed when neither is given). A press (Enter, Space, or the
 * pointer let go on it) flips it, a change told to the app, which settles it. `button` is its one part, drawn as a
 * `<button>` holding the app's content.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`, and each slot of the view by
 * the slot of its name, given no scope. A bound value is `v-model:<name>`.
 */
declare const ToggleButton: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>>;
/**
 * The toggle button of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/button/): a button that is pressed
 * or not, as `aria-pressed` says. `pressed` is its state: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultPressed` (not pressed when neither is given). A press (Enter, Space, or the
 * pointer let go on it) flips it, a change told to the app, which settles it. `button` is its one part, drawn as a
 * `<button>` holding the app's content.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useToggleButton: (props: () => import("./ready.js").ReadyProps<import("@pterror/interact-widgets/toggle-button-component").ToggleButtonProps, Readonly<Record<string, never>>, import("@pterror/interact-widgets/button").ButtonInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/button").ButtonCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { ToggleButton, useToggleButton };
