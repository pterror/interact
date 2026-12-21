/**
 * The feed of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/feed/): the app's items as articles in a
 * scrolling feed, each drawn by the host (by default as its label) with any controls it holds, read `pageSize` at a time
 * as the last read comes near the view and only those near the view drawn, each as tall as it is measured. `items` is
 * the articles' identities in order and `itemLabels` each one's accessible name; with `titled`, the host draws each
 * article's title (its drawing of the item in the `titles` collection, by default the label), which names the article
 * instead. What is in view stays in place as articles above it are measured. Articles read from the host instead
 * (`implementations: { pages: null }` and a `pages` host implementation) come a page at a time. Page Down and Page Up
 * move focus to the next article and the one before, Ctrl with End and Home out of the feed. The feed never changes
 * the items.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const Feed: (props: Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    titled?: boolean | undefined;
    pageSize?: number | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/feed-component").Input>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/feed").FeedCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        pages: ((collection: Readonly<{
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            size: import("@pterror/interact-behavior/array-pages").i53;
        }>, from: import("@pterror/interact-behavior/cursor-pages").Cursor | null, count: import("@pterror/interact-widgets/feed").i53) => readonly Readonly<{
            cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
            items: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                label: string;
            }>[];
            next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
        }>[]) | null;
        itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/feed").i53, to: import("@pterror/interact-widgets/feed").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
        locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/feed").i53 | null) | null;
        layout: Readonly<{
            ranksIn: (layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                from: import("@pterror/interact-widgets/listbox-windowing").i53;
                to: import("@pterror/interact-widgets/listbox-windowing").i53;
            }>;
            place: (layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                x: number;
                y: number;
                width: number | null;
                height: number | null;
            }>;
            extent: (layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
                height: number;
            }>;
        }> & Readonly<{
            measure: (layout: Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>, item: import("@pterror/interact-behavior/view").ItemId, rank: import("@pterror/interact-widgets/feed").i53, height: number) => Readonly<{
                estimate: number;
                measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
            }>;
        }>;
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The feed of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/feed/): the app's items as articles in a
 * scrolling feed, each drawn by the host (by default as its label) with any controls it holds, read `pageSize` at a time
 * as the last read comes near the view and only those near the view drawn, each as tall as it is measured. `items` is
 * the articles' identities in order and `itemLabels` each one's accessible name; with `titled`, the host draws each
 * article's title (its drawing of the item in the `titles` collection, by default the label), which names the article
 * instead. What is in view stays in place as articles above it are measured. Articles read from the host instead
 * (`implementations: { pages: null }` and a `pages` host implementation) come a page at a time. Page Down and Page Up
 * move focus to the next article and the one before, Ctrl with End and Home out of the feed. The feed never changes
 * the items.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createFeed: (props: import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    titled?: boolean | undefined;
    pageSize?: number | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/feed").FeedImplementations<import("@pterror/interact-behavior/array-pages").ArrayPages<import("@pterror/interact-widgets/feed").FeedArticle>, import("@pterror/interact-behavior/measured-rows").MeasuredRows>> | undefined;
}>, Readonly<{
    pages: ((collection: Readonly<{
        items: readonly Readonly<{
            item: import("@pterror/interact-behavior/view").ItemId;
            label: string;
        }>[];
        size: import("@pterror/interact-behavior/array-pages").i53;
    }>, from: import("@pterror/interact-behavior/cursor-pages").Cursor | null, count: import("@pterror/interact-widgets/feed").i53) => readonly Readonly<{
        cursor: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
        items: readonly Readonly<{
            item: import("@pterror/interact-behavior/view").ItemId;
            label: string;
        }>[];
        next: import("@pterror/interact-behavior/cursor-pages").Cursor | null;
    }>[]) | null;
    itemsAt: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, from: import("@pterror/interact-widgets/feed").i53, to: import("@pterror/interact-widgets/feed").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((shown: import("@pterror/interact-behavior/indexed-items").IndexedItems, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/feed").i53 | null) | null;
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }> & Readonly<{
        measure: (layout: Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>, item: import("@pterror/interact-behavior/view").ItemId, rank: import("@pterror/interact-widgets/feed").i53, height: number) => Readonly<{
            estimate: number;
            measured: readonly import("@pterror/interact-behavior/measured-rows").Measured[];
        }>;
    }>;
}>, import("@pterror/interact-widgets/feed-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/feed").FeedCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { Feed, createFeed };
