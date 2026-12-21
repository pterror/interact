/**
 * The rich text field (rich-text-field.js) as a component: a field the platform edits whose text is drawn in runs
 * styled by its syntax tree, with suggestions in a listbox popup. `value` is its text: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each edit is a
 * change told to the app, which settles it. `multiline` lets it take several lines. Its tree is parsed as lines, and
 * `rules` names the classes, drawn as the runs' states, each kind of node's text takes (`{ Line: ['line'] }`); `words`
 * are the words it suggests, for the word being written. `overlays` mark ranges of it with classes of their own, drawn
 * as the runs' states after the rules': a search's matches (`{ search: { query, classes } }`) or ranges found elsewhere
 * in the text as it is (`{ ranges }`). `implementations` swaps the ready Parse and Suggest (lezer's
 * parser, through `@pterror/interact-lezer`; `null` lets the question leave the widget, for `hostImplementations` to
 * answer), and how an overlay is asked for its ranges. `placeholder` is HTML's, shown while it is empty; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it (a host names the elements outside that label and describe it
 * `label` and `description`). Its text committed (Enter in a single-line field, focus leaving after an edit) is the
 * `commit` event, its `value` the text.
 *
 * Solid draws it (Solid 1.8+): each part as the element the DOM renderer would draw, so a server renders what the
 * client hydrates.
 */
declare const RichTextField: (props: Readonly<{
    value?: string | undefined;
    defaultValue?: string | undefined;
    multiline?: boolean | undefined;
    rules?: import("@pterror/interact-behavior/rule-runs").Rules | undefined;
    words?: readonly string[] | undefined;
    overlays?: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[] | undefined;
    placeholder?: string | null | undefined;
    readOnly?: boolean | undefined;
    disabled?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/rich-text-field-component").Implementations> | undefined;
}> & Readonly<{
    id?: string | undefined;
    partIds?: Readonly<{
        [part: string]: string;
    }> | undefined;
    outside?: Readonly<{
        [name: string]: string;
    }> | undefined;
    hostImplementations?: Readonly<{
        [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>>;
    }> | undefined;
    dragContext?: import("@pterror/interact-dom/drag-context").DragContext | undefined;
    bindings?: readonly Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/rich-text-field").RichTextFieldCommand>[];
    }>[] | undefined;
    messages?: import("@pterror/interact-dom/messages").Messages | undefined;
    clock?: import("./ready.js").Clock | undefined;
}> & Readonly<{
    implementations?: Partial<Readonly<{
        parse: ((text: string, edits: readonly import("@pterror/interact-behavior/apply-text").TextOp[]) => readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[]) | null;
        suggest: ((collection: readonly string[], text: string, at: import("@pterror/interact-widgets/rich-text-field").i32, explicit: boolean) => import("@pterror/interact-behavior/suggestions").Suggestion | null) | null;
        overlay: ((overlay: import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay, text: string, nodes: readonly Readonly<{
            name: string;
            from: import("@pterror/interact-behavior/syntax-tree").i32;
            to: import("@pterror/interact-behavior/syntax-tree").i32;
            parent: import("@pterror/interact-behavior/syntax-tree").i32;
        }>[], from: import("@pterror/interact-widgets/rich-text-field").i32, to: import("@pterror/interact-widgets/rich-text-field").i32) => readonly Readonly<{
            from: import("@pterror/interact-behavior/overlays").i32;
            to: import("@pterror/interact-behavior/overlays").i32;
            classes: readonly string[];
        }>[]) | null;
        applyText: (value: string, op: import("@pterror/interact-behavior/apply-text").TextOp) => string;
    }>> | undefined;
}> & Readonly<{
    item?: ((item: import("@pterror/interact-behavior/view").ItemId, collection: string) => import("./adapter.js").SolidElement) | undefined;
}> & Readonly<{}>) => import("./adapter.js").SolidElement;
/**
 * The rich text field (rich-text-field.js) as a component: a field the platform edits whose text is drawn in runs
 * styled by its syntax tree, with suggestions in a listbox popup. `value` is its text: the app's when its prop is
 * given, and the component's own otherwise, starting from `defaultValue` (empty when neither is given); each edit is a
 * change told to the app, which settles it. `multiline` lets it take several lines. Its tree is parsed as lines, and
 * `rules` names the classes, drawn as the runs' states, each kind of node's text takes (`{ Line: ['line'] }`); `words`
 * are the words it suggests, for the word being written. `overlays` mark ranges of it with classes of their own, drawn
 * as the runs' states after the rules': a search's matches (`{ search: { query, classes } }`) or ranges found elsewhere
 * in the text as it is (`{ ranges }`). `implementations` swaps the ready Parse and Suggest (lezer's
 * parser, through `@pterror/interact-lezer`; `null` lets the question leave the widget, for `hostImplementations` to
 * answer), and how an overlay is asked for its ranges. `placeholder` is HTML's, shown while it is empty; `readOnly`, `disabled`, `required` and `invalid` its states; `label` its
 * accessible name, where no visible label names it (a host names the elements outside that label and describe it
 * `label` and `description`). Its text committed (Enter in a single-line field, focus leaving after an edit) is the
 * `commit` event, its `value` the text.
 *
 * Headless (Solid 1.8+): the app draws each part of `view()` with its own markup, spreading `propsOf(part)` on it
 * (which follows that part as the view changes), and the live region after the parts, spreading `liveRegion`.
 */
declare const createRichTextField: (props: import("./ready.js").ReadyProps<Readonly<{
    value?: string | undefined;
    defaultValue?: string | undefined;
    multiline?: boolean | undefined;
    rules?: import("@pterror/interact-behavior/rule-runs").Rules | undefined;
    words?: readonly string[] | undefined;
    overlays?: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[] | undefined;
    placeholder?: string | null | undefined;
    readOnly?: boolean | undefined;
    disabled?: boolean | undefined;
    required?: boolean | undefined;
    invalid?: boolean | undefined;
    label?: string | null | undefined;
    implementations?: Partial<import("@pterror/interact-widgets/rich-text-field-component").Implementations> | undefined;
}>, Readonly<{
    parse: ((text: string, edits: readonly import("@pterror/interact-behavior/apply-text").TextOp[]) => readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[]) | null;
    suggest: ((collection: readonly string[], text: string, at: import("@pterror/interact-widgets/rich-text-field").i32, explicit: boolean) => import("@pterror/interact-behavior/suggestions").Suggestion | null) | null;
    overlay: ((overlay: import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay, text: string, nodes: readonly Readonly<{
        name: string;
        from: import("@pterror/interact-behavior/syntax-tree").i32;
        to: import("@pterror/interact-behavior/syntax-tree").i32;
        parent: import("@pterror/interact-behavior/syntax-tree").i32;
    }>[], from: import("@pterror/interact-widgets/rich-text-field").i32, to: import("@pterror/interact-widgets/rich-text-field").i32) => readonly Readonly<{
        from: import("@pterror/interact-behavior/overlays").i32;
        to: import("@pterror/interact-behavior/overlays").i32;
        classes: readonly string[];
    }>[]) | null;
    applyText: (value: string, op: import("@pterror/interact-behavior/apply-text").TextOp) => string;
}>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>, Readonly<{
    scope: string;
    bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/rich-text-field").RichTextFieldCommand>[];
}>>) => Readonly<{
    view: import("solid-js").Accessor<import("@pterror/interact-behavior/view").View>;
    propsOf: (part: import("@pterror/interact-behavior/view").Part) => import("./adapter.js").Props;
    liveRegion: import("./adapter.js").Props;
}>;
export { RichTextField, createRichTextField };
