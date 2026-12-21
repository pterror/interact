/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const MultiThumbSlider: (props: Readonly<{
    min?: number | undefined;
    max?: number | undefined;
    step?: number | undefined;
    page?: import("@pterror/interact-widgets/slider-parts").i32 | undefined;
    orientation?: import("@pterror/interact-widgets/slider").Orientation | undefined;
    direction?: import("@pterror/interact-widgets/slider").Direction | undefined;
    disabled?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/slider").SliderImplementations> | undefined;
}> & Readonly<{
    value?: readonly number[] | undefined;
    defaultValue?: readonly number[] | undefined;
    thumbLabels?: readonly string[] | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/slider").SliderInput>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The multi-thumb slider of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/slider-multithumb/): a thumb
 * per number on a scale from `min` to `max`, on its steps, none passing another (two thumbs make a range). `value` is
 * the thumbs' numbers, in order: the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultValue`. A change is told to the app, which settles it; `valueCommit` is told once a person has done moving a
 * thumb. `label` names the group of thumbs, and `thumbLabels` each thumb ("Minimum price", "Maximum price"). The track
 * is the root part, each `thumb` a thumb and `range` the part of the track between the first and the last.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createMultiThumbSlider: (props: import("./ready.js").ReadyProps<import("@pterror/interact-widgets/multi-thumb-slider-component").MultiThumbSliderProps, Readonly<{
    valueText: ((value: number, thumb: import("@pterror/interact-widgets/slider").i53) => string) | null;
}>, import("@pterror/interact-widgets/slider").SliderInput, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/slider").SliderCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { MultiThumbSlider, createMultiThumbSlider };
