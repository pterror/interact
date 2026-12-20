/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) with every feature: any number of
 * options selected, with typeahead, range selection, windowing, and reordering by keys and by drag. Its options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, which a reorder
 * changes, and `selected` the selection, as intervals; each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const FullListbox: (props: Readonly<{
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
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    threshold?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
        height: number;
    }>>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/full-listbox-component").Input>;
    }> | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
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
        }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/full-listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        find: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
        compare: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i32 | null) | null;
        itemsAt: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, from: import("@pterror/interact-widgets/full-listbox").i53, to: import("@pterror/interact-widgets/full-listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
        locate: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i53 | null) | null;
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
        gap: ((rects: readonly import("@pterror/interact-behavior/half-gap").ItemRect[], axis: 'x' | 'y', point: Readonly<{
            x: number;
            y: number;
        }>) => import("@pterror/interact-behavior/half-gap").ListLanding | null) | null;
        drop: ((collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, item: import("@pterror/interact-behavior/view").ItemId, landing: Readonly<{
            target: import("@pterror/interact-behavior/half-gap").ItemId;
            after: boolean;
        }>) => import("@pterror/interact-behavior/apply-order").OrderOp | null) | null;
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
        applyOrder: (collection: Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, op: Readonly<{
            type: 'reorder';
            item: import("@pterror/interact-behavior/apply-order").ItemId;
            target: import("@pterror/interact-behavior/apply-order").ItemId;
            after: boolean;
        }>) => Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>;
        applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/) with every feature: any number of
 * options selected, with typeahead, range selection, windowing, and reordering by keys and by drag. Its options are drawn by
 * the host, by default as their identities. `items` is the options' identities in order, which a reorder
 * changes, and `selected` the selection, as intervals; each is the app's when its prop is given (a change is told to
 * the app, which settles it), and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createFullListbox: (props: import("./ready.js").ReadyProps<Readonly<{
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
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    threshold?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/full-listbox").FullListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, Readonly<{
        height: number;
    }>>> | undefined;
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
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/full-listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    find: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, prefix: string, from: import("@pterror/interact-behavior/view").ItemId | null, next: boolean) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    compare: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i32 | null) | null;
    itemsAt: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/full-listbox").i53, to: import("@pterror/interact-widgets/full-listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/full-listbox").i53 | null) | null;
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
    gap: ((rects: readonly import("@pterror/interact-behavior/half-gap").ItemRect[], axis: 'x' | 'y', point: Readonly<{
        x: number;
        y: number;
    }>) => import("@pterror/interact-behavior/half-gap").ListLanding | null) | null;
    drop: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId, landing: Readonly<{
        target: import("@pterror/interact-behavior/half-gap").ItemId;
        after: boolean;
    }>) => import("@pterror/interact-behavior/apply-order").OrderOp | null) | null;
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
    applyOrder: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, op: Readonly<{
        type: 'reorder';
        item: import("@pterror/interact-behavior/apply-order").ItemId;
        target: import("@pterror/interact-behavior/apply-order").ItemId;
        after: boolean;
    }>) => Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>;
    applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
}>, import("@pterror/interact-widgets/full-listbox-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/full-listbox").FullListboxCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { FullListbox, createFullListbox };
