/**
 * The slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider/): one thumb on a scale from `min`
 * to `max`, on its steps. `value` is the thumb's number: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultValue` (the minimum when neither is given). A change is told to the app, which
 * settles it; `valueCommit` is told once a person has done moving the thumb. The track is the root part, `thumb`
 * the thumb and `range` the part of the track from the minimum to it, both placed along the track as percentages.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the default slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const Slider: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<import("@pterror/interact-widgets/slider-component").SliderProps, Readonly<{
    valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
}>, import("@pterror/interact-widgets/slider").SliderInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
}>>>;
/**
 * The slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider/): one thumb on a scale from `min`
 * to `max`, on its steps. `value` is the thumb's number: the app's when its prop is given, and the component's own
 * otherwise, starting from `defaultValue` (the minimum when neither is given). A change is told to the app, which
 * settles it; `valueCommit` is told once a person has done moving the thumb. The track is the root part, `thumb`
 * the thumb and `range` the part of the track from the minimum to it, both placed along the track as percentages.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useSlider: (props: () => import("./ready.js").ReadyProps<import("@pterror/interact-widgets/slider-component").SliderProps, Readonly<{
    valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
}>, import("@pterror/interact-widgets/slider").SliderInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Slider, useSlider };
