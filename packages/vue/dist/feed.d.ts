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
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const Feed: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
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
}>>>;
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
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useFeed: (props: () => import("./ready.js").ReadyProps<Readonly<{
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
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Feed, useFeed };
