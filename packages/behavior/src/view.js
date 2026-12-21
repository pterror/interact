/**
 * The view: what a widget means now, as a tree of parts every renderer draws from. A part says what it is in ARIA's
 * words, which states hold for it (read from the modules' readers), where it is when geometry is behavior, and what it
 * holds. The view also says which part has focus and which part should be in view: these are state, so a renderer
 * brings the platform into line whenever the view changes and when it hydrates, and a server can render them.
 *
 * A part has an `id`, unique among the parts drawn once and among those drawn for one item, which references use, and
 * a `name`, which is what a renderer's styling hooks read (`data-part`, `part`, a terminal's style table), together
 * with the names of the states that hold. Both are kebab-case; a state's name is typed lowercase, so one in camel case
 * (which HTML lowercases in a `data-*` attribute, and React refuses) doesn't check. Nothing else becomes a hook.
 *
 * Widgets build views in the code generator's subset, so the view is plain data: no functions, no `undefined`.
 */

/** @typedef {number} i32 */

/**
 * An item's identity. Opaque: compared with `===`, never read into
 * @typedef {string | number} ItemId
 */

/**
 * A part, by its id, and the item it is drawn for (`null` for a part drawn once)
 * @typedef {Readonly<{ part: string, item: ItemId | null }>} Ref
 */

/**
 * An element outside the widget, by the name the widget gives it (`label`: a field's visible label). The host says
 * which element has that name, or none
 * @typedef {Readonly<{ outside: string }>} Outside
 */

/**
 * An ARIA attribute's value: a token, number or text, `true`/`false`, a reference to one part or to several, or to an
 * element outside the widget. `null` leaves it out
 * @typedef {string | number | boolean | Ref | readonly Ref[] | Outside | null} AriaValue
 */

/**
 * A state's value: `true` or a value when it holds (`orientation: 'vertical'`), `false` or `null` when it doesn't
 * @typedef {string | number | boolean | null} StateValue
 */

/**
 * The side of its anchor a popup is placed on, in logical terms
 * @typedef {'block-end' | 'block-start' | 'inline-end' | 'inline-start'} Side
 */

/**
 * A part shown over the others while it is shown. With an `anchor`, it is placed on `side` of the anchor, or on the
 * first of `fallbacks` where it fits; with none, in the middle of the view. `modal`: everything else is inert while it
 * is shown, and bindings outside it don't fire
 * @typedef {Readonly<{ anchor: Ref | null, side: Side, fallbacks: readonly Side[], modal: boolean }>} Popup
 */

/**
 * A rectangle in the renderer's units, measured from the start edges of the part that holds it. A `null` width reaches
 * the end edge of the part that holds it (a row as wide as its list); a `null` height is the part's content's
 * @typedef {Readonly<{ x: number, y: number, width: number | null, height: number | null }>} Rect
 */

/**
 * Where a part sits along one axis of the part that holds it, as fractions of that part's length from its start edge
 * (0 to 1): from `start` to `end`, or at `start` with its own length when `end` is `null` (a slider's thumb, and
 * the range between its thumbs). Fractions place a part before anything is measured, on a server too
 * @typedef {Readonly<{ axis: 'inline' | 'block', start: number, end: number | null }>} Span
 */

/**
 * Geometry that is behavior: where a layout places the part (`rect`), how far it is shifted from there (`translate`,
 * a drag's offset or a displacement), and where it sits along what holds it (`span`). A renderer applies them as it
 * can; `null` leaves the part where the platform flows it
 * @typedef {Readonly<{
 *   rect: Rect | null,
 *   translate: Readonly<{ x: number, y: number }> | null,
 *   span: Span | null,
 * }>} Geometry
 */

/**
 * Where the selection is in a field's text: from `start` to `end` (UTF-16 offsets, `start` <= `end`), and which end
 * moves (`backward`: `start`); a caret where they are equal
 * @typedef {Readonly<{ start: i32, end: i32, direction: 'forward' | 'backward' | 'none' }>} TextSelection
 */

/**
 * A field of text the platform edits, of one of three kinds: `input`, one line of plain text; `textarea`, several;
 * and `rich`, an editable element holding the runs its part holds, one line or several as its part's `aria` says
 * (`multiline`). It has its text and where its selection is (`null`: wherever the platform has it), its kind of text
 * (HTML's `type`), and HTML's `placeholder`, `readonly`, `disabled`, `inputmode`, `autocomplete` and
 * `spellcheck` (`null`: the platform's default). The platform reports each edit as input, and the widget gives the
 * text back in its next view. A rich field's runs are its text in order, drawn as written (line breaks and spaces
 * kept); while a composition is under way the widget leaves them as they were before it, the platform's own drawing of
 * what is composed standing in for them, and once it ends gives them new items, so a renderer draws them afresh. A
 * part in a rich field that ARIA hides (`aria: { hidden: true }`, as its visible placeholder) is not its text: a
 * renderer draws it where the platform doesn't edit it, and reads no text from it
 * @typedef {Readonly<{
 *   kind: 'input' | 'textarea' | 'rich',
 *   value: string,
 *   selection: TextSelection | null,
 *   type: 'text' | 'search' | 'password' | 'email' | 'url' | 'tel',
 *   placeholder: string | null,
 *   readOnly: boolean,
 *   disabled: boolean,
 *   inputMode: string | null,
 *   autocomplete: string | null,
 *   spellcheck: boolean | null,
 * }>} Field
 */

/**
 * A field with the text and selection given, and everything else the platform's: one line of plain text, editable
 * @param {string} value - Its text
 * @param {TextSelection | null} selection - Its selection, or `null`
 * @returns {Field} The field
 */
function field(value, selection) {
  return {
    autocomplete: null,
    disabled: false,
    inputMode: null,
    kind: 'input',
    placeholder: null,
    readOnly: false,
    selection,
    spellcheck: null,
    type: 'text',
    value,
  }
}

/**
 * What a part holds, in order: another part, text the widget has, the host's drawing of an item of a collection
 * (`collection` names it; the widget never holds what an item is), or the app's own content for a slot, by its name
 * (`default` the one a framework fills with a component's children)
 * @typedef {Readonly<{ part: Part }>
 *   | Readonly<{ text: string }>
 *   | Readonly<{ item: ItemId, collection: string }>
 *   | Readonly<{ slot: string }>} Content
 */

/**
 * A part and what it means. `role` and `aria` are WAI-ARIA's, word for word. `tabindex` and `hidden` are HTML's
 * (focusability, and whether it is shown). An `inline` part runs in the line of what is around it (HTML's phrasing
 * content); others take lines of their own. A part with a `field` is a field of text the platform edits, and holds
 * nothing else, unless the field is rich: then it holds its text as runs, inline parts each holding one text
 * @typedef {Readonly<{
 *   id: string,
 *   name: string,
 *   item: ItemId | null,
 *   role: string | null,
 *   aria: Readonly<{ [name: string]: AriaValue }>,
 *   states: Readonly<{ [name: Lowercase<string>]: StateValue }>,
 *   tabindex: i32 | null,
 *   hidden: boolean,
 *   inline: boolean,
 *   popup: Popup | null,
 *   geometry: Geometry | null,
 *   field: Field | null,
 *   content: readonly Content[],
 * }>} Part
 */

/**
 * A widget's view: its root part, the part that has focus, and the part that should be in view (`null`: none)
 * @typedef {Readonly<{ root: Part, focus: Ref | null, reveal: Ref | null }>} View
 */

/**
 * A part with nothing but its id, name and item: no role, ARIA or states, not focusable, shown in its place on lines
 * of its own, empty.
 * Widgets spread what a part has over it
 * @param {string} id - Its id
 * @param {string} name - Its name, for styling hooks
 * @param {ItemId | null} item - The item it is drawn for, or `null`
 * @returns {Part} The part
 */
function part(id, name, item) {
  return {
    aria: {},
    content: [],
    field: null,
    geometry: null,
    hidden: false,
    id,
    inline: false,
    item,
    name,
    popup: null,
    role: null,
    states: {},
    tabindex: null,
  }
}

export { field, part }
