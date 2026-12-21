import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: Readonly<{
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
        }>) => Readonly<{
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>, input: import("@pterror/interact-widgets/listbox").ListboxInput<Readonly<{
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                active: import("@pterror/interact-behavior/view").ItemId | null;
                multiple: boolean;
                label: string | null;
                groupLabels: Readonly<Record<string, string>>;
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            failed: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>) => string | null;
            isSelected: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
            selection: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/listbox").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/listbox").i53;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        }>;
        implementations: Readonly<{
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
        }>;
        params: (props: Readonly<{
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
            selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            multiple?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
        }>) => import("@pterror/interact-widgets/listbox-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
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
            selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            multiple?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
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
            selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            multiple?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/listbox-component").Input) | undefined;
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
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            multiple?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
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
            selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
            multiple?: boolean | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, implementations: Readonly<{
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
        }>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/listbox-component").Input) => void;
            changed: (prop: string, value: unknown, change: import("@pterror/interact-dom/component").Change) => void;
            side: (transfer: import("@pterror/interact-dom/component").i53, change: import("@pterror/interact-dom/component").Change) => void;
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
                itemGroups?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                groupLabels?: Readonly<{
                    [group: string]: string;
                }> | undefined;
                selected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                defaultSelected?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                active?: import("@pterror/interact-behavior/view").ItemId | null | undefined;
                multiple?: boolean | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/listbox").ListboxImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, input: import("@pterror/interact-widgets/listbox").ListboxInput<Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        failed: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => string | null;
        isSelected: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        selection: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
        count: import("@pterror/interact-widgets/listbox").i53;
        selected: readonly import("@pterror/interact-behavior/view").ItemId[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, input: import("@pterror/interact-widgets/listbox").ListboxInput<Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, import("@pterror/interact-widgets/listbox").ListboxEffect>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        failed: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => string | null;
        isSelected: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>, item: import("@pterror/interact-behavior/view").ItemId) => boolean;
        selection: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/listbox").i53;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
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
        count: import("@pterror/interact-widgets/listbox").i53;
        selected: readonly import("@pterror/interact-behavior/view").ItemId[];
        active: import("@pterror/interact-behavior/view").ItemId | null;
        multiple: boolean;
        label: string | null;
        groupLabels: Readonly<Record<string, string>>;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/listbox-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/listbox").ListboxCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/listbox-component").Input) => void;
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
            count: import("@pterror/interact-widgets/listbox").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            active: import("@pterror/interact-behavior/view").ItemId | null;
            multiple: boolean;
            label: string | null;
            groupLabels: Readonly<Record<string, string>>;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type ListboxProps = PropsOf<typeof ready>;
export type ListboxElement = ElementOf<typeof ready>;
/**
 * The listbox of the WAI-ARIA APG (https://www.w3.org/WAI/ARIA/apg/patterns/listbox/): one option selected at most, or
 * any number with `multiple`. Its options are drawn by the host, by default as their identities, every one where the
 * platform flows it. `items` is the options' identities in order, and `selected` the options selected; each is the
 * app's when its prop is given, and the component's own otherwise, starting from `defaultItems` or `defaultSelected`.
 * A change to the selection is told to the app, which settles it; the listbox never changes the options.
 *
 * As a custom element (`<interact-listbox>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `items` and `selected` hold the value now, and a change to one is a cancelable `itemschange` or
 * `selectedchange` event (`detail.value` the value after it), which the property takes unless the event is canceled. It
 * draws in a shadow root of its own, or into itself with the `light` attribute; server HTML (`listboxHTML`) is hydrated
 * where it draws.
 * @returns {new () => ListboxElement} The element's class, made anew each call, for the app to define
 */
declare function listboxElement(): new () => ListboxElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-listbox`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineListbox(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {ListboxProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function listboxHTML(props: ListboxProps, options?: ServerOptions): string;
export { defineListbox, listboxElement, listboxHTML };
