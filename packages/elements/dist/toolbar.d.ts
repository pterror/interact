import type { ElementOf, PropsOf, ServerOptions } from './ready.js';
/** @import { ElementOf, PropsOf, ServerOptions } from './ready.js' */
declare const ready: Readonly<{
    description: Readonly<{
        widget: (implementations: import("@pterror/interact-widgets/toolbar").ToolbarImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, Readonly<{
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                controls: Readonly<Record<string, string>>;
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                pause: number;
                vertical: boolean;
                direction: 'ltr' | 'rtl';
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, input: import("@pterror/interact-widgets/toolbar").ToolbarInput<Readonly<{
                items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
                labels: readonly string[];
                texts: readonly string[];
                disabled: readonly boolean[];
                groups: readonly string[];
                ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
                unique: boolean;
                moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
            }>, Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                controls: Readonly<Record<string, string>>;
                menus: Readonly<{
                    menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                    opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                    kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                    disabled: Readonly<Record<string, boolean>>;
                    groups: Readonly<Record<string, string>>;
                    groupLabels: Readonly<Record<string, string>>;
                }>;
                checked: readonly import("@pterror/interact-behavior/view").ItemId[];
                pause: number;
                vertical: boolean;
                direction: 'ltr' | 'rtl';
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
            pressed: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            checked: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
            menuShown: (state: Readonly<{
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
                count: import("@pterror/interact-widgets/toolbar").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/toolbar").i53;
                toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
                disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
                expansion: Readonly<{
                    multiple: boolean;
                    selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                    mixed: boolean;
                }>;
                opened: Readonly<{
                    changes: readonly Readonly<{
                        id: import("@pterror/interact-behavior/optimistic").i53;
                        op: Readonly<{
                            type: 'add' | 'remove' | 'replace';
                            items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                        }>;
                    }>[];
                    last: import("@pterror/interact-behavior/optimistic").i53;
                }>;
                expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
                menu: Readonly<{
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
                    count: import("@pterror/interact-widgets/menu").i53;
                    selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                    waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                    focus: import("@pterror/interact-behavior/view").Ref | null;
                    routes: readonly Readonly<{
                        id: import("@pterror/interact-widgets/routes").i53;
                        module: string;
                        inner: import("@pterror/interact-widgets/routes").i53;
                    }>[];
                    last: import("@pterror/interact-widgets/menu").i53;
                    typeahead: Readonly<{
                        pause: number;
                        prefix: string;
                        until: number;
                        asked: import("@pterror/interact-behavior/typeahead").i53;
                        last: import("@pterror/interact-behavior/typeahead").i53;
                        found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                        failed: string | null;
                    }>;
                    now: number;
                    collection: Readonly<{
                        menus: Readonly<{
                            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                            disabled: Readonly<Record<string, boolean>>;
                            groups: Readonly<Record<string, string>>;
                            groupLabels: Readonly<Record<string, string>>;
                        }>;
                        owner: import("@pterror/interact-behavior/view").ItemId | null;
                    }>;
                    path: readonly import("@pterror/interact-behavior/view").ItemId[];
                    open: boolean;
                    bar: boolean;
                    reopen: import("@pterror/interact-widgets/menu").i32;
                    down: Readonly<{
                        part: string;
                        item: import("@pterror/interact-behavior/view").ItemId | null;
                        open: boolean;
                    }> | null;
                }>;
            }>) => import("@pterror/interact-behavior/view").ItemId | null;
        }>;
        implementations: import("@pterror/interact-widgets/toolbar").ToolbarImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, Readonly<{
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
            toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            controls?: Readonly<{
                [item: string]: string;
            }> | undefined;
            submenus?: Readonly<{
                [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
            }> | undefined;
            itemKinds?: Readonly<{
                [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
            }> | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            menuItemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pause?: number | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            label: string | null;
        }>) => import("@pterror/interact-widgets/toolbar-component").Input) | undefined;
        slots?: readonly string[] | undefined;
        itemLabel?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            controls?: Readonly<{
                [item: string]: string;
            }> | undefined;
            submenus?: Readonly<{
                [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
            }> | undefined;
            itemKinds?: Readonly<{
                [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
            }> | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            menuItemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pause?: number | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, item: import("@pterror/interact-behavior/view").ItemId, collection: string) => string) | undefined;
        container?: ((props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            controls?: Readonly<{
                [item: string]: string;
            }> | undefined;
            submenus?: Readonly<{
                [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
            }> | undefined;
            itemKinds?: Readonly<{
                [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
            }> | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            menuItemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pause?: number | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => import("@pterror/interact-behavior/view").ItemId | null) | undefined;
        shared?: ((told: import("@pterror/interact-dom/drag-context").SharedDragTold) => import("@pterror/interact-widgets/toolbar-component").Input) | undefined;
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
            toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            controls?: Readonly<{
                [item: string]: string;
            }> | undefined;
            submenus?: Readonly<{
                [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
            }> | undefined;
            itemKinds?: Readonly<{
                [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
            }> | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            menuItemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pause?: number | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>) => unknown;
        start: (props: Readonly<{
            items?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            itemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            controls?: Readonly<{
                [item: string]: string;
            }> | undefined;
            submenus?: Readonly<{
                [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
            }> | undefined;
            itemKinds?: Readonly<{
                [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
            }> | undefined;
            itemGroups?: Readonly<{
                [item: string]: string;
            }> | undefined;
            groupLabels?: Readonly<{
                [group: string]: string;
            }> | undefined;
            menuItemLabels?: Readonly<{
                [item: string]: string;
            }> | undefined;
            disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
            pause?: number | undefined;
            vertical?: boolean | undefined;
            direction?: 'ltr' | 'rtl' | undefined;
            label?: string | null | undefined;
            implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
        }>, implementations: import("@pterror/interact-widgets/toolbar").ToolbarImplementations<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>, Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>>, out: Readonly<{
            send: (input: import("@pterror/interact-widgets/toolbar-component").Input) => void;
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
                toggles?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                pressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                defaultPressed?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                disclosures?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                expanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                defaultExpanded?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                controls?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                submenus?: Readonly<{
                    [item: string]: readonly import("@pterror/interact-behavior/view").ItemId[];
                }> | undefined;
                itemKinds?: Readonly<{
                    [item: string]: import("@pterror/interact-widgets/menu").MenuItemKind;
                }> | undefined;
                itemGroups?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                groupLabels?: Readonly<{
                    [group: string]: string;
                }> | undefined;
                menuItemLabels?: Readonly<{
                    [item: string]: string;
                }> | undefined;
                disabledMenuItems?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                checked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                defaultChecked?: readonly import("@pterror/interact-behavior/view").ItemId[] | undefined;
                pause?: number | undefined;
                vertical?: boolean | undefined;
                direction?: 'ltr' | 'rtl' | undefined;
                label?: string | null | undefined;
                implementations?: Partial<import("@pterror/interact-widgets/toolbar").ToolbarImplementations<import("@pterror/interact-behavior/indexed-items").IndexedItems, import("@pterror/interact-widgets/indexed-menu").IndexedMenu, import("@pterror/interact-behavior/indexed-items").IndexedItems>> | undefined;
            }>) => void;
        }>;
    }>[];
    bindings: Readonly<{
        scope: string;
        bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, input: import("@pterror/interact-widgets/toolbar").ToolbarInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        pressed: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        checked: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        menuShown: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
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
        count: import("@pterror/interact-widgets/toolbar").i53;
        toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
        pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
        disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
        controls: Readonly<Record<string, string>>;
        menus: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        pause: number;
        vertical: boolean;
        direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, input: import("@pterror/interact-widgets/toolbar").ToolbarInput<Readonly<{
            items: readonly import("@pterror/interact-behavior/indexed-items").ItemId[];
            labels: readonly string[];
            texts: readonly string[];
            disabled: readonly boolean[];
            groups: readonly string[];
            ranks: Readonly<Record<string, import("@pterror/interact-behavior/indexed-items").i53>>;
            unique: boolean;
            moves: readonly import("@pterror/interact-behavior/indexed-items").Move[];
        }>, Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>, import("@pterror/interact-widgets/toolbar").ToolbarEffect>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => import("@pterror/interact-behavior/view").ItemId | null;
        pressed: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        checked: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
        }>) => readonly import("@pterror/interact-behavior/view").ItemId[];
        menuShown: (state: Readonly<{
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            selected: readonly import("@pterror/interact-behavior/view").ItemId[];
            waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
            focus: import("@pterror/interact-behavior/view").Ref | null;
            routes: readonly Readonly<{
                id: import("@pterror/interact-widgets/routes").i53;
                module: string;
                inner: import("@pterror/interact-widgets/routes").i53;
            }>[];
            last: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expansion: Readonly<{
                multiple: boolean;
                selected: readonly import("@pterror/interact-behavior/selection").ItemId[];
                members: Readonly<Record<string, import("@pterror/interact-behavior/selection").ItemId | null>>;
                mixed: boolean;
            }>;
            opened: Readonly<{
                changes: readonly Readonly<{
                    id: import("@pterror/interact-behavior/optimistic").i53;
                    op: Readonly<{
                        type: 'add' | 'remove' | 'replace';
                        items: readonly import("@pterror/interact-behavior/selection").ItemId[];
                    }>;
                }>[];
                last: import("@pterror/interact-behavior/optimistic").i53;
            }>;
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            menu: Readonly<{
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
                count: import("@pterror/interact-widgets/menu").i53;
                selected: readonly import("@pterror/interact-behavior/view").ItemId[];
                waiting: readonly import("@pterror/interact-widgets/listbox-commands").CommandInput<import("@pterror/interact-widgets/menu").MenuCommand>[];
                focus: import("@pterror/interact-behavior/view").Ref | null;
                routes: readonly Readonly<{
                    id: import("@pterror/interact-widgets/routes").i53;
                    module: string;
                    inner: import("@pterror/interact-widgets/routes").i53;
                }>[];
                last: import("@pterror/interact-widgets/menu").i53;
                typeahead: Readonly<{
                    pause: number;
                    prefix: string;
                    until: number;
                    asked: import("@pterror/interact-behavior/typeahead").i53;
                    last: import("@pterror/interact-behavior/typeahead").i53;
                    found: import("@pterror/interact-behavior/typeahead").ItemId | null;
                    failed: string | null;
                }>;
                now: number;
                collection: Readonly<{
                    menus: Readonly<{
                        menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                        opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                        kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                        disabled: Readonly<Record<string, boolean>>;
                        groups: Readonly<Record<string, string>>;
                        groupLabels: Readonly<Record<string, string>>;
                    }>;
                    owner: import("@pterror/interact-behavior/view").ItemId | null;
                }>;
                path: readonly import("@pterror/interact-behavior/view").ItemId[];
                open: boolean;
                bar: boolean;
                reopen: import("@pterror/interact-widgets/menu").i32;
                down: Readonly<{
                    part: string;
                    item: import("@pterror/interact-behavior/view").ItemId | null;
                    open: boolean;
                }> | null;
            }>;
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
        count: import("@pterror/interact-widgets/toolbar").i53;
        toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
        pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
        disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
        expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
        controls: Readonly<Record<string, string>>;
        menus: Readonly<{
            menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
            opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
            kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
            disabled: Readonly<Record<string, boolean>>;
            groups: Readonly<Record<string, string>>;
            groupLabels: Readonly<Record<string, string>>;
        }>;
        checked: readonly import("@pterror/interact-behavior/view").ItemId[];
        pause: number;
        vertical: boolean;
        direction: 'ltr' | 'rtl';
        label: string | null;
    }>, host: Readonly<{
        view: (view: import("@pterror/interact-behavior/view").View) => void;
        effect: (effect: unknown) => void;
        implementations: Readonly<{
            [question: string]: import("@pterror/interact-behavior/host").Implementation<import("@pterror/interact-widgets/toolbar-component").Input>;
        }>;
        tables: readonly Readonly<{
            scope: string;
            bindings: readonly import("@pterror/interact-widgets/listbox-bindings").ListboxBinding<import("@pterror/interact-widgets/toolbar").ToolbarCommand>[];
        }>[] | undefined;
        now: () => number;
        schedule: (at: number, run: () => void) => () => void;
        mac: boolean;
    }>) => Readonly<{
        input: (input: import("@pterror/interact-dom/input").DomInput) => boolean;
        send: (input: import("@pterror/interact-widgets/toolbar-component").Input) => void;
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
            count: import("@pterror/interact-widgets/toolbar").i53;
            toggles: readonly import("@pterror/interact-behavior/view").ItemId[];
            pressed: readonly import("@pterror/interact-behavior/view").ItemId[];
            disclosures: readonly import("@pterror/interact-behavior/view").ItemId[];
            expanded: readonly import("@pterror/interact-behavior/view").ItemId[];
            controls: Readonly<Record<string, string>>;
            menus: Readonly<{
                menus: readonly import("@pterror/interact-behavior/indexed-items").IndexedItems[];
                opens: Readonly<Record<string, import("@pterror/interact-widgets/indexed-menu").i53>>;
                kinds: Readonly<Record<string, import("@pterror/interact-widgets/menu").MenuItemKind>>;
                disabled: Readonly<Record<string, boolean>>;
                groups: Readonly<Record<string, string>>;
                groupLabels: Readonly<Record<string, string>>;
            }>;
            checked: readonly import("@pterror/interact-behavior/view").ItemId[];
            pause: number;
            vertical: boolean;
            direction: 'ltr' | 'rtl';
            label: string | null;
        }>) => void;
        stop: () => void;
    }>;
}>;
export type ToolbarProps = PropsOf<typeof ready>;
export type ToolbarElement = ElementOf<typeof ready>;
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
 * `disclosures` are disclosure buttons: each shows and hides the app's element whose id `controls` gives by its
 * identity's text, `expanded` (or `defaultExpanded`) those showing theirs, a press flipping one, told as a change the
 * app settles. A button that is a key of `submenus` is a menu button: a press, or Down or Up across the page, opens its
 * menu, the items `submenus` gives it (any of which may open a submenu of its own), with the menu button's
 * `itemKinds`, `itemGroups`, `groupLabels` and `checked` (or `defaultChecked`) as the menus have them (menu-parts.js),
 * an item activated the `action` event. The menus' items have labels and are disabled apart from the buttons
 * (`menuItemLabels`, `disabledMenuItems`): a menu item and a button are told apart whatever their identities. Drawn
 * in a shadow root, a disclosure button reaches an element of the id outside the root by ARIA's element reflection
 * (the DOM platform's).
 *
 * As a custom element (`<interact-toolbar>`): each prop is a property, and those an attribute can give an attribute
 * too, in kebab case. `checked` and `expanded` and `items` and `pressed` hold the value now, and a change to one is a
 * cancelable `checkedchange` or `expandedchange` or `itemschange` or `pressedchange` event (`detail.value` the value
 * after it), which the property takes unless the event is canceled. It draws in a shadow root of its own, or into
 * itself with the `light` attribute; server HTML (`toolbarHTML`) is hydrated where it draws.
 * @returns {new () => ToolbarElement} The element's class, made anew each call, for the app to define
 */
declare function toolbarElement(): new () => ToolbarElement;
/**
 * Defines the element in a registry (by default the page's), under a tag (by default `interact-toolbar`), unless the
 * registry has that tag already
 * @param {CustomElementRegistry} [registry] - The registry
 * @param {string} [tag] - The tag
 * @returns {void}
 */
declare function defineToolbar(registry?: CustomElementRegistry, tag?: string): void;
/**
 * The element as a server renders it, from its props: its tag, its attributes (its `id`, `light`, and the props an
 * attribute gives), and its drawing, in a declarative shadow root unless it is in light DOM. The client gives the
 * element the same props, setting those no attribute gives as properties before the element is defined
 * @param {ToolbarProps} props - Its props
 * @param {ServerOptions} [options] - How it is rendered
 * @returns {string} The HTML
 */
declare function toolbarHTML(props: ToolbarProps, options?: ServerOptions): string;
export { defineToolbar, toolbarElement, toolbarHTML };
