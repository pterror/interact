/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids): the app's
 * items in rows of `columns`, each drawn by the host (by default as its label) in a cell, only the rows near the view
 * drawn. `items` is the items' identities in order and `selected` the selection, as intervals (one item at most,
 * unless `multiple`); each is the app's when its prop is given (a change is told to the app, which settles it), and
 * the component's own otherwise, starting from `defaultItems` or `defaultSelected`. Enter on an item tells the app
 * (`action`, its `item` the item), as a press on it does while nothing is selected; while anything is, a press toggles
 * it, as Ctrl (Meta on a Mac) with a press or a long touch always does, and Shift with a press or an arrow selects
 * from the item last toggled. With `actions`, the name of a menu button, each item has an actions cell after its
 * own: Enter or a press on it asks the app to open the item's actions (`actions`, its `item` the item), which the app
 * opens anchored to that cell, and `actionsOpen` names the item whose actions are open. A disabled item
 * (`disabledItems`) stays focusable and can't be selected, activated or have its actions opened. The grid never
 * changes the items.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const Grid: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    columns?: number | undefined;
    columnWidth?: number | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    actions?: string | null | undefined;
    actionsOpen?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/grid").GridImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/grid").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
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
    }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i32 | null) | null;
    itemsAt: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/grid").i53, to: import("@pterror/interact-widgets/grid").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i53 | null) | null;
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
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }>;
    applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
}>, import("@pterror/interact-widgets/grid-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
}>>>;
/**
 * The layout grid of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/grid/, its layout grids): the app's
 * items in rows of `columns`, each drawn by the host (by default as its label) in a cell, only the rows near the view
 * drawn. `items` is the items' identities in order and `selected` the selection, as intervals (one item at most,
 * unless `multiple`); each is the app's when its prop is given (a change is told to the app, which settles it), and
 * the component's own otherwise, starting from `defaultItems` or `defaultSelected`. Enter on an item tells the app
 * (`action`, its `item` the item), as a press on it does while nothing is selected; while anything is, a press toggles
 * it, as Ctrl (Meta on a Mac) with a press or a long touch always does, and Shift with a press or an arrow selects
 * from the item last toggled. With `actions`, the name of a menu button, each item has an actions cell after its
 * own: Enter or a press on it asks the app to open the item's actions (`actions`, its `item` the item), which the app
 * opens anchored to that cell, and `actionsOpen` names the item whose actions are open. A disabled item
 * (`disabledItems`) stays focusable and can't be selected, activated or have its actions opened. The grid never
 * changes the items.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useGrid: (props: () => import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    selected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    defaultSelected?: readonly import("@pterror/interact-behavior/range-selection").Interval[] | undefined;
    multiple?: boolean | undefined;
    active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    label?: string | null | undefined;
    columns?: number | undefined;
    columnWidth?: number | undefined;
    rowHeight?: number | undefined;
    rows?: number | undefined;
    width?: number | undefined;
    overscan?: number | undefined;
    pause?: number | undefined;
    actions?: string | null | undefined;
    actionsOpen?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/grid").GridImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/grid").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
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
    }>, a: import("@pterror/interact-behavior/view").ItemId, b: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i32 | null) | null;
    itemsAt: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/grid").i53, to: import("@pterror/interact-widgets/grid").i53) => readonly import("@pterror/interact-behavior/view").ItemId[]) | null;
    locate: ((collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, item: import("@pterror/interact-behavior/view").ItemId) => import("@pterror/interact-widgets/grid").i53 | null) | null;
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
    layout: Readonly<{
        ranksIn: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, start: number, end: number, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            from: import("@pterror/interact-widgets/listbox-windowing").i53;
            to: import("@pterror/interact-widgets/listbox-windowing").i53;
        }>;
        place: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, rank: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            x: number;
            y: number;
            width: number | null;
            height: number | null;
        }>;
        extent: (layout: Readonly<{
            height: number;
            columns: import("@pterror/interact-behavior/grid-rows").i53;
        }>, count: import("@pterror/interact-widgets/listbox-windowing").i53) => Readonly<{
            height: number;
        }>;
    }>;
    applySelection: (intervals: readonly import("@pterror/interact-behavior/range-selection").Interval[], op: import("@pterror/interact-behavior/range-selection").IntervalOp) => readonly import("@pterror/interact-behavior/range-selection").Interval[];
}>, import("@pterror/interact-widgets/grid-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/grid").GridCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Grid, useGrid };
