import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: import("@pterror/interact-widgets/tabs").TabsImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>) => Readonly<{
            init: (params: Readonly<{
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
                count: import("@pterror/interact-widgets/tabs").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                vertical: boolean;
                direction: 'ltr' | 'rtl';
                manual: boolean;
                removable: boolean;
                reorderable: boolean;
                closeContent: boolean;
                label: string | null;
            }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
            step: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>, input: import("@pterror/interact-widgets/tabs").TabsInput<Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
            view: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>, params: Readonly<{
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
                count: import("@pterror/interact-widgets/tabs").i53;
                value: import("@pterror/interact-behavior/view").ItemId | null;
                vertical: boolean;
                direction: 'ltr' | 'rtl';
                manual: boolean;
                removable: boolean;
                reorderable: boolean;
                closeContent: boolean;
                label: string | null;
            }>) => Readonly<{
                root: import("@pterror/interact-behavior/view").Part;
                focus: import("@pterror/interact-behavior/view").Ref | null;
                reveal: import("@pterror/interact-behavior/view").Ref | null;
            }>;
            active: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            value: (state: Readonly<{
                navigation: Readonly<{
                    active: import("@pterror/interact-behavior/navigation").ItemId | null;
                    asked: import("@pterror/interact-behavior/navigation").i53;
                    last: import("@pterror/interact-behavior/navigation").i53;
                    queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                    failed: string | null;
                }>;
                selection: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                chosen: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                order: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'reorder';
                            item: import("@pterror/interact-behavior/apply-order").ItemId;
                            target: import("@pterror/interact-behavior/apply-order").ItemId;
                            after: boolean;
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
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
                shown: Readonly<{
                    items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                    labels: readonly string[];
                    texts: readonly string[];
                    disabled: readonly boolean[];
                    groups: readonly string[];
                    ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                    unique: boolean;
                    moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
                }>;
                count: import("@pterror/interact-widgets/tabs").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/tabs").i53;
                manual: boolean;
                reorderable: boolean;
                drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
                vertical: boolean;
                rtl: boolean;
                sizes: readonly Readonly<{
                    item: import("@pterror/interact-behavior/view").ItemId;
                    width: number;
                    height: number;
                }>[];
                fallback: import("@pterror/interact-behavior/view").ItemId | null;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
        }>;
        implementations: import("@pterror/interact-widgets/tabs").TabsImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>;
        params: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            manual?: boolean | undefined;
            removable?: boolean | undefined;
            reorderable?: boolean | undefined;
            closeContent?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>;
        paramsChanged?: ((params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/tabs-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            manual?: boolean | undefined;
            removable?: boolean | undefined;
            reorderable?: boolean | undefined;
            closeContent?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
    }> & Readonly<{
        messages: import("@pterror/interact-dom/messages").Messages;
        collection: string;
    }>;
    values: readonly Readonly<{
        prop: string;
        initial: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            manual?: boolean | undefined;
            removable?: boolean | undefined;
            reorderable?: boolean | undefined;
            closeContent?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            manual?: boolean | undefined;
            removable?: boolean | undefined;
            reorderable?: boolean | undefined;
            closeContent?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, implementations: import("@pterror/interact-widgets/tabs").TabsImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/tabs-component").Input) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            later: () => void;
        }>) => Readonly<{
            effect: (effect: unknown) => boolean;
            settle: (props: Readonly<{
                items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                itemLabels?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                value?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                defaultValue?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                vertical?: boolean | undefined;
                direction?: 'ltr' | 'rtl' | undefined;
                manual?: boolean | undefined;
                removable?: boolean | undefined;
                reorderable?: boolean | undefined;
                closeContent?: boolean | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/tabs").TabsImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tabs").TabsCommand>[];
    }>;
    first: (widget: Readonly<{
        init: (params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
        step: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, input: import("@pterror/interact-widgets/tabs").TabsInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
        view: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        value: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
    }>, params: Readonly<{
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
        count: import("@pterror/interact-widgets/tabs").i53;
        value: import("@pterror/interact-behavior/view").ItemId | null;
        vertical: boolean;
        direction: 'ltr' | 'rtl';
        manual: boolean;
        removable: boolean;
        reorderable: boolean;
        closeContent: boolean;
        label: string | null;
    }>) => Readonly<{
        root: import("@pterror/interact-behavior/view").Part;
        focus: import("@pterror/interact-behavior/view").Ref | null;
        reveal: import("@pterror/interact-behavior/view").Ref | null;
    }>;
    run: (widget: Readonly<{
        init: (params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
        step: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, input: import("@pterror/interact-widgets/tabs").TabsInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>) => import("@pterror/interact-widgets/routes").Result<Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, import("@pterror/interact-widgets/tabs").TabsEffect>;
        view: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>, params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => Readonly<{
            root: import("@pterror/interact-behavior/view").Part;
            focus: import("@pterror/interact-behavior/view").Ref | null;
            reveal: import("@pterror/interact-behavior/view").Ref | null;
        }>;
        active: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        value: (state: Readonly<{
            navigation: Readonly<{
                active: import("@pterror/interact-behavior/navigation").ItemId | null;
                asked: import("@pterror/interact-behavior/navigation").i53;
                last: import("@pterror/interact-behavior/navigation").i53;
                queue: readonly import("@pterror/interact-behavior/navigation").Queued[];
                failed: string | null;
            }>;
            selection: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            chosen: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            order: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'reorder';
                        item: import("@pterror/interact-behavior/apply-order").ItemId;
                        target: import("@pterror/interact-behavior/apply-order").ItemId;
                        after: boolean;
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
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
            shown: Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>;
            count: import("@pterror/interact-widgets/tabs").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/tabs").TabsCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/tabs").i53;
            manual: boolean;
            reorderable: boolean;
            drag: import("@pterror/interact-widgets/tabs").TabDrag | null;
            vertical: boolean;
            rtl: boolean;
            sizes: readonly Readonly<{
                item: import("@pterror/interact-behavior/view").ItemId;
                width: number;
                height: number;
            }>[];
            fallback: import("@pterror/interact-behavior/view").ItemId | null;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
    }>, params: Readonly<{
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
        count: import("@pterror/interact-widgets/tabs").i53;
        value: import("@pterror/interact-behavior/view").ItemId | null;
        vertical: boolean;
        direction: 'ltr' | 'rtl';
        manual: boolean;
        removable: boolean;
        reorderable: boolean;
        closeContent: boolean;
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/tabs-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/tabs").TabsCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/tabs-component").Input) => void;
        params: (params: Readonly<{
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
            count: import("@pterror/interact-widgets/tabs").i53;
            value: import("@pterror/interact-behavior/view").ItemId | null;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            manual: boolean;
            removable: boolean;
            reorderable: boolean;
            closeContent: boolean;
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type TabsProps = PropsOf<typeof ready>;
export type TabsElement = ElementOf<typeof ready>;
/**
 * The tabs of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), with automatic activation: a tablist
 * of the app's tabs, drawn by the host (by default as their identities), and one panel holding the app's children for
 * the tab selected. `items` is the tabs' identities in order, and `value` the tab selected (`null`: the first); each
 * is the app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or
 * `defaultValue`. `vertical` runs the tablist down the page, and `direction` (`ltr` when not given) is the writing
 * direction. `manual` selects a tab only when it is activated (Enter, Space, a press), not as focus lands on it. A
 * tab selected is told to the app, which settles it. With `removable`, Delete asks the app to remove the tab active
 * (the `remove` event, its `item` the tab), as does a press on the tab's close control; the tabs never remove a tab
 * themselves. The close control holds an empty `close-icon` part for the app's styles to draw, or, with
 * `closeContent`, the host's drawing of the tab in the `closes` collection. With `reorderable`, Ctrl+Shift with Page
 * Down and Page Up moves the tab active a place along the tablist, and with End and Home to an end, and a tab dragged
 * lands where it is let go, the tabs it passes moving aside: a change to `items` the app settles.
 *
 * As a custom element (`<interact-tabs>`): each prop is a property, and those an attribute can give an attribute too,
 * in kebab case. `items` and `value` hold the value now, and a change to one is a cancelable `itemschange` or
 * `valuechange` event (`detail.value` the value after it), which the property takes unless the event is canceled. It
 * draws in a shadow root of its own, or into itself with the `light` attribute; server HTML (`tabsHTML`) is hydrated
 * where it draws.
 * @returns {new () => TabsElement} The element's class, made anew each call, for the app to define
 */
declare function tabsElement(): new () => TabsElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-tabs`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineTabs(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {TabsProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function tabsHTML(props: TabsProps, options?: ServerOptions): string;
export { defineTabs, tabsElement, tabsHTML };
