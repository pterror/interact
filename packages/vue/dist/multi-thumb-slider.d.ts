/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the default slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const MultiThumbSlider: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps, Readonly<{
    valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
}>, import("@pterror/interact-widgets/slider").SliderInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
}>>>;
/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useMultiThumbSlider: (props: () => import("./ready.js").ReadyProps<import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps, Readonly<{
    valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
}>, import("@pterror/interact-widgets/slider").SliderInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { MultiThumbSlider, useMultiThumbSlider };
