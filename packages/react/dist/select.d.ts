/**
 * The select-only combobox of the WAI-ARIA APG
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/): a trigger showing the option
 * chosen (the app's children while none is), and a listbox of the options in a popup against it. Options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, and `value` the option chosen
 * (`null`: none); each is the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultItems` or `defaultValue`. A choice is told to the app, which settles it; the select never changes the
 * options.
 *
 * React draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates.
 * The app fills the view's slots (`default`): the default slot with its children, any other by the prop of its name.
 */
declare const Select: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    pause?: number | undefined;
    disabled?: boolean | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/select").SelectImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/select-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/select").SelectCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<import("@pterror/interact-widgets/select").SelectImplementations<Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("react").ReactNode) | undefined;
}> & Readonly<{
    children?: import("react").ReactNode | undefined;
}> & Readonly<{}>) => import("react").ReactElement;
/**
 * The select-only combobox of the WAI-ARIA APG
 * (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/): a trigger showing the option
 * chosen (the app's children while none is), and a listbox of the options in a popup against it. Options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, and `value` the option chosen
 * (`null`: none); each is the app's when its prop is given, and the component's own otherwise, starting from
 * `defaultItems` or `defaultValue`. A choice is told to the app, which settles it; the select never changes the
 * options.
 *
 * Headless: the app draws each part of `view` with its own markup, spreading `propsOf(part)` on it, and the live region
 * after the parts, spreading `liveRegion`.
 */
declare const useSelect: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemGroups?: Readonly<{
        [item: string]: string;
    }> | undefined;
    groupLabels?: Readonly<{
        [group: string]: string;
    }> | undefined;
    value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    pause?: number | undefined;
    disabled?: boolean | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/select").SelectImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
}>, import("@pterror/interact-widgets/select").SelectImplementations<Readonly<{
    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
    labels: readonly string[];
    texts: readonly string[];
    disabled: readonly boolean[];
    groups: readonly string[];
    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
    unique: boolean;
    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
}>>, import("@pterror/interact-widgets/select-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/select").SelectCommand>[];
}>>) => Readonly<{
    view: import("@pterror/interact-behavior/view").View;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Select, useSelect };
