/**
 * The editable combobox of the WAI-ARIA APG with list autocomplete (combobox.js) as a component: a field and a
 * listbox of the options what is typed finds, in a popup against it, drawn windowed in rows of `rowHeight` pixels.
 * Options are drawn by the host, by default as their identities, which are also their text. `items` is the options'
 * identities in order, and `value` the option chosen (`null`: none); each is the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultItems` or `defaultValue`. A choice is told to the app, which
 * settles it; the combobox never changes the options. Each new query (the text typed) is the `query` event, its `query`
 * the text, for an app that offers what was typed as an option of its own, one whose text the query finds.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const Combobox: (props: Readonly<{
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
    placeholder?: string | null | undefined;
    disabled?: boolean | undefined;
    readOnly?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    rowHeight?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/combobox-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        neighbor: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/combobox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        itemsAt: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-widgets/combobox").i53, to: import("@pterror/interact-widgets/combobox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
        locate: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/combobox").i53 | null) | null;
        layout: Readonly<{
            ranksIn: (layout: Readonly<{
                height: number;
            }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                from: import("@pterror/interact-widgets/listbox-windowing").i53;
                to: import("@pterror/interact-widgets/listbox-windowing").i53;
            }>;
            place: (layout: Readonly<{
                height: number;
            }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                x: number;
                y: number;
                width: number | null;
                height: number | null;
            }>;
            extent: (layout: Readonly<{
                height: number;
            }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                height: number;
            }>;
        }>;
        filter: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, query: string) => Readonly<{
            collection: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/combobox").i53;
        }>) | null;
        text: (collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
        disabled: (collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        group: (collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
        applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The editable combobox of the WAI-ARIA APG with list autocomplete (combobox.js) as a component: a field and a
 * listbox of the options what is typed finds, in a popup against it, drawn windowed in rows of `rowHeight` pixels.
 * Options are drawn by the host, by default as their identities, which are also their text. `items` is the options'
 * identities in order, and `value` the option chosen (`null`: none); each is the app's when its prop is given, and the
 * component's own otherwise, starting from `defaultItems` or `defaultValue`. A choice is told to the app, which
 * settles it; the combobox never changes the options. Each new query (the text typed) is the `query` event, its `query`
 * the text, for an app that offers what was typed as an option of its own, one whose text the query finds.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createCombobox: (props: import("./ready.js").ReadyProps<Readonly<{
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
    placeholder?: string | null | undefined;
    disabled?: boolean | undefined;
    readOnly?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    rowHeight?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/combobox").ComboboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/combobox-component").Rows>> | undefined;
}>, Readonly<{
    neighbor: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/combobox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    itemsAt: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/combobox").i53, to: import("@pterror/interact-widgets/combobox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/combobox").i53 | null) | null;
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            height: number;
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            height: number;
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            height: number;
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }>;
    filter: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, query: string) => Readonly<{
        collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
        count: import("@pterror/interact-widgets/combobox").i53;
    }>) | null;
    text: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
    disabled: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
    group: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => string;
    applySelection: (items: readonly import("@pterror/interact-behavior/view").ItemId[], op: import("@pterror/interact-behavior/selection").SetOp) => readonly import("@pterror/interact-behavior/view").ItemId[];
}>, import("@pterror/interact-widgets/combobox-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/combobox").ComboboxCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Combobox, createCombobox };
