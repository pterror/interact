import type { Own } from '../interact.js';
import type { EffectOf, PropsOf } from '@pterror/interact-core';
import type { menu as source } from '@pterror/interact-core/menu';
export type Widget = typeof source;
export type WidgetProps = PropsOf<Widget>;
/**
 * A menu button: the WAI-ARIA menu button with a menu (https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/),
 * the menu a popup against the button, focus moved to each item in turn. Items are the keys of a collection the
 * host holds (`source`), asked for whole, since a menu draws every item: a first page, then the rest once the
 * count is known; only the answer to the latest ask is used, and `changed` asks again. The host draws each item.
 * Characters typed are typeahead, which the host finds (`request` with `find`). Choosing an item emits
 * `activate`; disabled items are moved to but not chosen.
 */
declare const Menu: import("vue").DefineSetupFnComponent<Omit<Omit<Readonly<{
    label: string;
    source: import("@pterror/interact-core/contract").SourceName;
    disabled: readonly import("@pterror/interact-core/contract").Key[];
}>, never>, "source"> & {
    readonly source?: string;
} & {
    readonly items?: readonly import("@pterror/interact-core/components").Item[];
} & {
    readonly onActivate?: (effect: Readonly<{
        type: 'activate';
        item: import("@pterror/interact-core/contract").Key;
    }>) => void;
} & Readonly<{
    itemName?: ((key: import("@pterror/interact-core").Key) => string) | undefined;
    name?: string | undefined;
    sources?: Readonly<{
        [name: string]: import("@pterror/interact-core").Source;
    }> | undefined;
    messages?: import("@pterror/interact-core").Messages | undefined;
    naming?: import("@pterror/interact-core").Naming | undefined;
    translate?: ((input: Readonly<{
        [field: string]: unknown;
    }>) => Readonly<{
        [field: string]: unknown;
    }> | null) | undefined;
    outside?: Readonly<{
        [name: string]: import("@pterror/interact-core").OutsideRef;
    }> | undefined;
}> & Readonly<{
    [prop: string]: unknown;
}>, string[], {}, Omit<Omit<Readonly<{
    label: string;
    source: import("@pterror/interact-core/contract").SourceName;
    disabled: readonly import("@pterror/interact-core/contract").Key[];
}>, never>, "source"> & {
    readonly source?: string;
} & {
    readonly items?: readonly import("@pterror/interact-core/components").Item[];
} & {
    readonly onActivate?: (effect: Readonly<{
        type: 'activate';
        item: import("@pterror/interact-core/contract").Key;
    }>) => void;
} & Readonly<{
    itemName?: ((key: import("@pterror/interact-core").Key) => string) | undefined;
    name?: string | undefined;
    sources?: Readonly<{
        [name: string]: import("@pterror/interact-core").Source;
    }> | undefined;
    messages?: import("@pterror/interact-core").Messages | undefined;
    naming?: import("@pterror/interact-core").Naming | undefined;
    translate?: ((input: Readonly<{
        [field: string]: unknown;
    }>) => Readonly<{
        [field: string]: unknown;
    }> | null) | undefined;
    outside?: Readonly<{
        [name: string]: import("@pterror/interact-core").OutsideRef;
    }> | undefined;
}> & Readonly<{
    [prop: string]: unknown;
}> & {
    [x: `on${Capitalize<string>}`]: ((...args: any[]) => any) | undefined;
}, import("vue").PublicProps> & {
    description: Readonly<{
        widget: import("@pterror/interact-core/compose").AnyGenerated;
        props: readonly string[];
        sources: readonly string[];
        value: import("@pterror/interact-core/components").Bound | null;
        events: readonly string[];
        inside: Readonly<{
            [prop: string]: import("@pterror/interact-core/components").Description;
        }>;
    }>;
    types: Readonly<{
        own: Own<WidgetProps, never, never, Extract<EffectOf<Widget>, Readonly<{
            type: 'activate';
        }>>, unknown, 'source'>;
        parts: 'button' | 'item' | 'menu' | 'root';
    }> | undefined;
};
export { Menu };
