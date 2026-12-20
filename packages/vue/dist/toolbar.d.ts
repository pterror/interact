/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 *
 * Vue draws it: each part as the element the DOM renderer would draw, so a server renders what the client hydrates;
 * each item the host draws by the `item` slot, given `{ item, collection }`. A bound value is `v-model:<name>`.
 */
declare const Toolbar: import("vue").DefineSetupFnComponent<import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    itemsAt: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/listbox").i53, to: import("@pterror/interact-widgets/listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
}>, import("@pterror/interact-widgets/toolbar-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
}>>>;
/**
 * The toolbar of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/toolbar/): a row of the app's buttons,
 * drawn by the host (by default as their labels), one stop in the tab order, the arrows moving among them. `items` is
 * the buttons' identities in order, and `pressed` the toggle buttons pressed; each is the app's when its prop is given,
 * and the component's own otherwise, starting from `defaultItems` or `defaultPressed`. `toggles` are the buttons that
 * are toggle buttons; a press on one flips it, told to the app, which settles it, and a press on any other is the
 * `press` event, its `item` the button. A disabled button (`disabledItems`) stays focusable and does nothing.
 * `vertical` runs the toolbar down the page, and `direction` (`ltr` when not given) is the writing direction. The
 * toolbar never changes the buttons.
 *
 * Headless: called in the app's setup with a getter giving its props, `onUpdate:<name>` hearing a
 * bound value's changes; the app draws each part of `view` with its own markup, binding `propsOf(part)` on it, and the
 * live region after the parts, binding `liveRegion`.
 */
declare const useToolbar: (props: () => import("./ready.js").ReadyProps<Readonly<{
    items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    itemLabels?: Readonly<{
        [item: string]: string;
    }> | undefined;
    disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
    vertical?: boolean | undefined;
    direction?: 'ltr' | 'rtl' | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
    }>, from: import("@pterror/interact-behavior/view").ItemId | null, by: import("@pterror/interact-widgets/listbox").i32) => import("@pterror/interact-behavior/view").ItemId | null) | null;
    itemsAt: (collection: Readonly<{
        items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
        labels: readonly string[];
        texts: readonly string[];
        disabled: readonly boolean[];
        groups: readonly string[];
        ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
        unique: boolean;
        moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
    }>, from: import("@pterror/interact-widgets/listbox").i53, to: import("@pterror/interact-widgets/listbox").i53) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
}>, import("@pterror/interact-widgets/toolbar-component").Input, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
}>>) => Readonly<{
    view: Readonly<import("vue").ShallowRef<import("@pterror/interact-behavior/view").View>>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./ready.js").PartProps;
    liveRegion: import("./ready.js").PartProps;
}>;
export { Toolbar, useToolbar };
