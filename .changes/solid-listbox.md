---
solid: minor
---

solid: interact's ready listbox as Solid components, generated from the ready widget: `Listbox`, drawn by Solid (each
part as the DOM renderer draws it, so a server renders what the client hydrates), and `createListbox`, headless, giving
the view and each part's props for the app's own markup. Bound values follow Solid's convention (`selected` with
`onSelectedChange`, `items` with `onItemsChange`; `defaultSelected` and `defaultItems` for the component's own). From
`@pterror/interact-solid` for Solid 1.8+ and `@pterror/interact-solid/2` for Solid 2.
