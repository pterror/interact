import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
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
        }>) => Readonly<{
            init: (params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
            step: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>, input: import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
            view: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>, params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>) => Readonly<{
                root: import("@pterror/interact-behavior/view").Part;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                reveal: import("@pterror/interact-behavior/view").Ref | null;
            }>;
            value: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>) => string;
            nodes: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>) => readonly Readonly<{
                name: string;
                from: import("@pterror/interact-behavior/syntax-tree").i32;
                to: import("@pterror/interact-behavior/syntax-tree").i32;
                parent: import("@pterror/interact-behavior/syntax-tree").i32;
            }>[];
            suggestion: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>) => import("@pterror/interact-behavior/suggestions").Suggestion | null;
            canUndo: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>) => boolean;
            canRedo: (state: Readonly<{
                app: string;
                changes: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            set: string;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                value: string;
                selection: import("@pterror/interact-behavior/view").TextSelection | null;
                focused: boolean;
                dirty: boolean;
                frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
                generation: import("@pterror/interact-widgets/rich-text-field").i53;
                history: Readonly<{
                    done: readonly import("@pterror/interact-behavior/text-history").Step[];
                    undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                    open: boolean;
                    depth: import("@pterror/interact-behavior/text-history").i32;
                }>;
                tree: Readonly<{
                    nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                    text: string;
                    edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                    asked: import("@pterror/interact-behavior/syntax-tree").i53;
                    askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                    askedText: string;
                    since: import("@pterror/interact-behavior/syntax-tree").i53;
                    last: import("@pterror/interact-behavior/syntax-tree").i53;
                    failed: string | null;
                }>;
                suggestions: Readonly<{
                    shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                    active: import("@pterror/interact-behavior/suggestions").i32;
                    asked: import("@pterror/interact-behavior/suggestions").i53;
                    last: import("@pterror/interact-behavior/suggestions").i53;
                    failed: string | null;
                }>;
                overlays: Readonly<{
                    overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                    parsed: boolean;
                    text: string;
                    nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                    edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                    last: import("@pterror/interact-behavior/overlays").i53;
                }>;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/rich-text-field").i53;
                params: Readonly<{
                    value: string;
                    multiline: boolean;
                    rules: Readonly<{
                        [selector: string]: readonly string[];
                    }>;
                    overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                    collection: readonly string[];
                    depth: import("@pterror/interact-widgets/rich-text-field").i32;
                    placeholder: string | null;
                    readOnly: boolean;
                    disabled: boolean;
                    required: boolean;
                    invalid: boolean;
                    label: string | null;
                }>;
            }>) => boolean;
        }>;
        implementations: Readonly<{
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
        }>;
        params: (props: Readonly<{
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
        }>) => Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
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
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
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
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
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
        }>) => unknown;
        start: (props: Readonly<{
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
        }>, implementations: Readonly<{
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
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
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
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/rich-text-field").RichTextFieldCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
        step: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, input: import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
        view: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        value: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => string;
        nodes: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => readonly Readonly<{
            name: string;
            from: import("@pterror/interact-behavior/syntax-tree").i32;
            to: import("@pterror/interact-behavior/syntax-tree").i32;
            parent: import("@pterror/interact-behavior/syntax-tree").i32;
        }>[];
        suggestion: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => import("@pterror/interact-behavior/suggestions").Suggestion | null;
        canUndo: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => boolean;
        canRedo: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => boolean;
    }>, params: Readonly<{
        value: string;
        multiline: boolean;
        rules: Readonly<{
            [selector: string]: readonly string[];
        }>;
        overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
        collection: readonly string[];
        depth: import("@pterror/interact-widgets/rich-text-field").i32;
        placeholder: string | null;
        readOnly: boolean;
        disabled: boolean;
        required: boolean;
        invalid: boolean;
        label: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
        step: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, input: import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, import("@pterror/interact-widgets/rich-text-field").RichTextFieldEffect>;
        view: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>, params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        value: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => string;
        nodes: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => readonly Readonly<{
            name: string;
            from: import("@pterror/interact-behavior/syntax-tree").i32;
            to: import("@pterror/interact-behavior/syntax-tree").i32;
            parent: import("@pterror/interact-behavior/syntax-tree").i32;
        }>[];
        suggestion: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => import("@pterror/interact-behavior/suggestions").Suggestion | null;
        canUndo: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => boolean;
        canRedo: (state: Readonly<{
            app: string;
            changes: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        set: string;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            value: string;
            selection: import("@pterror/interact-behavior/view").TextSelection | null;
            focused: boolean;
            dirty: boolean;
            frozen: import("@pterror/interact-widgets/rich-text-field").Frozen | null;
            generation: import("@pterror/interact-widgets/rich-text-field").i53;
            history: Readonly<{
                done: readonly import("@pterror/interact-behavior/text-history").Step[];
                undone: readonly import("@pterror/interact-behavior/text-history").Step[];
                open: boolean;
                depth: import("@pterror/interact-behavior/text-history").i32;
            }>;
            tree: Readonly<{
                nodes: readonly import("@pterror/interact-behavior/syntax-tree").SyntaxNode[];
                text: string;
                edits: readonly import("@pterror/interact-behavior/syntax-tree").TextOp[];
                asked: import("@pterror/interact-behavior/syntax-tree").i53;
                askedWith: import("@pterror/interact-behavior/syntax-tree").i32;
                askedText: string;
                since: import("@pterror/interact-behavior/syntax-tree").i53;
                last: import("@pterror/interact-behavior/syntax-tree").i53;
                failed: string | null;
            }>;
            suggestions: Readonly<{
                shown: import("@pterror/interact-behavior/suggestions").Suggestion | null;
                active: import("@pterror/interact-behavior/suggestions").i32;
                asked: import("@pterror/interact-behavior/suggestions").i53;
                last: import("@pterror/interact-behavior/suggestions").i53;
                failed: string | null;
            }>;
            overlays: Readonly<{
                overlays: readonly import("@pterror/interact-behavior/overlays").OverlayAnswer[];
                parsed: boolean;
                text: string;
                nodes: readonly import("@pterror/interact-behavior/overlays").SyntaxNode[];
                edits: readonly import("@pterror/interact-behavior/overlays").TextOp[];
                last: import("@pterror/interact-behavior/overlays").i53;
            }>;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/rich-text-field").i53;
            params: Readonly<{
                value: string;
                multiline: boolean;
                rules: Readonly<{
                    [selector: string]: readonly string[];
                }>;
                overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
                collection: readonly string[];
                depth: import("@pterror/interact-widgets/rich-text-field").i32;
                placeholder: string | null;
                readOnly: boolean;
                disabled: boolean;
                required: boolean;
                invalid: boolean;
                label: string | null;
            }>;
        }>) => boolean;
    }>, params: Readonly<{
        value: string;
        multiline: boolean;
        rules: Readonly<{
            [selector: string]: readonly string[];
        }>;
        overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
        collection: readonly string[];
        depth: import("@pterror/interact-widgets/rich-text-field").i32;
        placeholder: string | null;
        readOnly: boolean;
        disabled: boolean;
        required: boolean;
        invalid: boolean;
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/rich-text-field").RichTextFieldCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/rich-text-field").RichTextFieldInput<readonly string[], import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay>) => void;
        params: (params: Readonly<{
            value: string;
            multiline: boolean;
            rules: Readonly<{
                [selector: string]: readonly string[];
            }>;
            overlays: readonly import("@pterror/interact-widgets/plain-rich-text-field").PlainOverlay[];
            collection: readonly string[];
            depth: import("@pterror/interact-widgets/rich-text-field").i32;
            placeholder: string | null;
            readOnly: boolean;
            disabled: boolean;
            required: boolean;
            invalid: boolean;
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type RichTextFieldProps = PropsOf<typeof ready>;
export type RichTextFieldElement = ElementOf<typeof ready>;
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
 * As a custom element (`<interact-rich-text-field>`): each prop is a property, and those an attribute can give an
 * attribute too, in kebab case. `value` hold the value now, and a change to one is a cancelable `valuechange` event
 * (`detail.value` the value after it), which the property takes unless the event is canceled. It draws in a shadow root
 * of its own, or into itself with the `light` attribute; server HTML (`richTextFieldHTML`) is hydrated where it draws.
 * @returns {new () => RichTextFieldElement} The element's class, made anew each call, for the app to define
 */
declare function richTextFieldElement(): new () => RichTextFieldElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-rich-text-field`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineRichTextField(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {RichTextFieldProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function richTextFieldHTML(props: RichTextFieldProps, options?: ServerOptions): string;
export { defineRichTextField, richTextFieldElement, richTextFieldHTML };
