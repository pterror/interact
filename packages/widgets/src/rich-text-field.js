/**
 * A rich text field: WAI-ARIA's `textbox` (https://www.w3.org/TR/wai-aria-1.2/#textbox), single-line or multiline,
 * whose text is drawn in runs styled by its syntax tree, with suggestions in a listbox popup as editors' completions
 * are (CodeMirror's among them). It is a rich field (behavior's view.js, `Field`): the platform edits it and reports
 * each edit, and the field draws the runs.
 *
 * Its text is a bound value, each edit a change to it held optimistically until the app settles it, as text-field.js
 * holds its text. A change is the whole text after it (`set`), as text-field.js's is: a change is applied again over
 * the app's text until it settles, and only a change that makes the same text however often it is applied stays right
 * when the app's text comes back with it already made. Within the field an edit is a text change (behavior's
 * apply-text.js, `TextOp`): each is kept for undo (text-history.js), consecutive typing as one step, and tells the
 * syntax tree (syntax-tree.js, its Parse questions answered in place or let out),
 * whose nodes the rules (rule-runs.js) turn into the runs' classes, drawn as each run's states. As HTML's `change` does,
 * it commits its text (`commit`, for the app) when focus leaves it after an edit, and on `commit`, which a single-line
 * field's bindings give Enter; a single-line field drops the line breaks pasted into it, as HTML's value sanitization
 * does an `input`'s.
 *
 * Text typed asks for suggestions (suggestions.js, its Suggest questions answered in place or let out), as `suggest`
 * does whatever was typed. While some are shown, the field controls the listbox and names its active option as its
 * active descendant, DOM focus staying in the field; `next` and `previous` move the active option, stopping at the
 * ends, `accept` (or a press on an option) puts the option in place of the text it replaces, and `close` hides them,
 * as do focus leaving and the caret moving off the text they replace. The listbox is placed against the run of the text
 * being completed.
 *
 * Overlays (overlays.js) mark ranges of the text with classes of their own, drawn after the rules' as the runs' states:
 * each is asked an Overlay question with the text and its tree whenever the tree is answered anew, answered in place or
 * let out, and again when it changes (`overlayChanged`, its `watch`) or the overlays given do; its last answer is moved
 * through the edits made since.
 *
 * While empty, the field shows its placeholder, as an input does: a part of the field that ARIA hides, which is not its
 * text (the field's own `aria-placeholder` says it), and which the platform doesn't edit.
 *
 * While an IME composes text, the runs stay as they were drawn when it started, so no renderer redraws the text the IME
 * is changing; when it ends, every run takes a new identity, so every renderer draws them afresh and drops what the
 * IME left in the platform's tree.
 *
 * Which input makes which command is the bindings' (rich-text-field-bindings.js); nothing here names a key.
 */

import { optimistic } from '@pterror/interact-behavior/optimistic'
import { overlays } from '@pterror/interact-behavior/overlays'
import { ruleRuns } from '@pterror/interact-behavior/rule-runs'
import { suggestions } from '@pterror/interact-behavior/suggestions'
import { syntaxTree } from '@pterror/interact-behavior/syntax-tree'
import { textHistory } from '@pterror/interact-behavior/text-history'
import { diffText, invertText, mapPlace } from '@pterror/interact-behavior/text-ops'
import { field, part } from '@pterror/interact-behavior/view'

import { canceled, route, taken } from './routes.js'

/** @import { TextOp } from '@pterror/interact-behavior/apply-text' */
/** @import { OptimisticState } from '@pterror/interact-behavior/optimistic' */
/**
 * @import {
 *   OverlayQuestion,
 *   OverlayRange,
 *   OverlaysEffect,
 *   OverlaysInput,
 *   OverlaysState,
 * } from '@pterror/interact-behavior/overlays'
 */
/** @import { Rules, TextRun } from '@pterror/interact-behavior/rule-runs' */
/**
 * @import {
 *   SuggestQuestion,
 *   Suggestion,
 *   SuggestionsEffect,
 *   SuggestionsInput,
 *   SuggestionsState,
 * } from '@pterror/interact-behavior/suggestions'
 */
/**
 * @import {
 *   ParseQuestion,
 *   SyntaxNode,
 *   SyntaxTreeEffect,
 *   SyntaxTreeInput,
 *   SyntaxTreeState,
 * } from '@pterror/interact-behavior/syntax-tree'
 */
/** @import { EditKind, TextHistoryEffect, TextHistoryState } from '@pterror/interact-behavior/text-history' */
/** @import { Content, Outside, Part, Ref, StateValue, TextSelection, View } from '@pterror/interact-behavior/view' */
/** @import { CommandInput } from './listbox-commands.js' */
/** @import { Reply, Result, Route } from './routes.js' */

/** @typedef {number} i32 */
/** @typedef {number} i53 */

/**
 * The implementations a rich text field over a collection `C` (what its suggestions are made from) and overlays `O`
 * (what the app gives to mark the text) is wired with:
 * Parse, the text's syntax tree; Suggest, what could go at the caret; and how an overlay given is asked for the ranges
 * it marks, each answered in place or (`null`) let out; and the `apply` of a text change, by which an edit makes the
 * text after it
 * @template C, O
 * @typedef {Readonly<{
 *   parse: ((text: string, edits: readonly TextOp[]) => readonly SyntaxNode[]) | null,
 *   suggest: ((collection: C, text: string, at: i32, explicit: boolean) => Suggestion | null) | null,
 *   overlay:
 *     | ((overlay: O, text: string, nodes: readonly SyntaxNode[], from: i32, to: i32) => readonly OverlayRange[])
 *     | null,
 *   applyText: (value: string, op: TextOp) => string,
 * }>} RichTextFieldImplementations
 */

/**
 * What a rich text field starts from: its text (the app's); whether it takes several lines; the rules that style its
 * runs, and the overlays that mark it; what its suggestions are made from; how many steps it keeps to undo; HTML's
 * placeholder; whether it is read-only, disabled, required and invalid; and its accessible name, where no visible
 * label names it
 * @template C, O
 * @typedef {Readonly<{
 *   value: string,
 *   multiline: boolean,
 *   rules: Rules,
 *   overlays: readonly O[],
 *   collection: C,
 *   depth: i32,
 *   placeholder: string | null,
 *   readOnly: boolean,
 *   disabled: boolean,
 *   required: boolean,
 *   invalid: boolean,
 *   label: string | null,
 * }>} RichTextFieldParams
 */

/**
 * The rich text field's commands, which bindings give it: `commit` commits its text; `undo` and `redo`; `suggest`
 * asks for suggestions at the caret; `next` and `previous` move the active suggestion, `accept` takes it and `close`
 * hides them; `press` takes the command's option
 * @typedef {'commit' | 'undo' | 'redo' | 'suggest' | 'next' | 'previous' | 'accept' | 'close' | 'press'}
 *   RichTextFieldCommand
 */

/**
 * What an answer to a question the field let out holds, by the question
 * @typedef {readonly SyntaxNode[] | Suggestion | readonly OverlayRange[] | null} RichTextFieldAnswer
 */

/**
 * The rich text field's input: a command; its text edited, a composition starting or ending, its selection moved, a
 * raw pointer press, and focus moved, as the platform reports them; the app's text when it changes; a change settled,
 * by its id; an overlay changed, by its place among those given; new parameters; `stop`, which gives up every question out; replies; and the runner's other input, which it
 * takes no notice of
 * @template C, O
 * @typedef {CommandInput<RichTextFieldCommand>
 *   | Readonly<{
 *       type: 'edited',
 *       part: Ref,
 *       value: string,
 *       selection: TextSelection,
 *       inputType: string,
 *       composing: boolean,
 *     }>
 *   | Readonly<{ type: 'composing', part: Ref, composing: boolean }>
 *   | Readonly<{ type: 'textSelected', part: Ref, selection: TextSelection }>
 *   | Readonly<{ type: 'pointer', phase: string, part: string | null }>
 *   | Readonly<{ type: 'focused', part: Ref | null }>
 *   | Readonly<{ type: 'value', value: string }>
 *   | Readonly<{ type: 'confirmed' | 'rejected', value: string, id: i53 }>
 *   | Readonly<{ type: 'overlayChanged', overlay: i32 }>
 *   | Readonly<{ type: 'params', params: RichTextFieldParams<C, O> }>
 *   | Readonly<{ type: 'stop' }>
 *   | Reply<RichTextFieldAnswer>
 *   | Readonly<{ type: 'measured' | 'time' | 'scrolled' }>} RichTextFieldInput
 */

/**
 * What leaves a rich text field: the questions it lets out and their cancels; a change to its text, with its id; its
 * text committed, for the app; keeping a press on the listbox from moving focus off the field; and how many
 * suggestions are shown, announced
 * @typedef {ParseQuestion
 *   | SuggestQuestion
 *   | OverlayQuestion
 *   | Readonly<{ cancel: i53 }>
 *   | Readonly<{ type: 'change', value: 'value', id: i53, op: Readonly<{ set: string }> }>
 *   | Readonly<{ type: 'commit', value: string }>
 *   | Readonly<{ type: 'preventDefault' }>
 *   | Readonly<{ type: 'announce', message: 'suggestions', values: Readonly<{ count: i53 }> }>} RichTextFieldEffect
 */

/**
 * The runs as drawn when a composition started, and the text they were drawn from
 * @typedef {Readonly<{ text: string, runs: readonly TextRun[] }>} Frozen
 */

/**
 * A rich text field's state: the app's text, the changes it hasn't settled, and the text shown; its selection as the
 * platform last reported it (`null`: none yet); whether it has focus, changed since it last committed, and is being
 * composed (with the runs drawn when that started), and how many compositions have ended; each module's state (the
 * history, the tree, the suggestions and the overlays); the
 * questions let out; and its parameters
 * @template C, O
 * @typedef {Readonly<{
 *   app: string,
 *   changes: OptimisticState<Readonly<{ set: string }>>,
 *   value: string,
 *   selection: TextSelection | null,
 *   focused: boolean,
 *   dirty: boolean,
 *   frozen: Frozen | null,
 *   generation: i53,
 *   history: TextHistoryState,
 *   tree: SyntaxTreeState,
 *   suggestions: SuggestionsState,
 *   overlays: OverlaysState,
 *   routes: readonly Route[],
 *   last: i53,
 *   params: RichTextFieldParams<C, O>,
 * }>} RichTextFieldState
 */

/** The id of the root part, which holds the field and the listbox */
const ROOT = 'richTextField'
/** The id of the field, which has focus */
const FIELD = 'field'
/** The id of the runs, one drawn per run */
const RUN = 'run'
/** The id of the listbox of suggestions, shown in a popup */
const LISTBOX = 'listbox'
/** The id of the options, one drawn per suggestion */
const OPTION = 'option'
/** The module that asks Parse questions, in the routes */
const TREE = 'tree'
/** The module that asks Suggest questions, in the routes */
const SUGGEST = 'suggest'
/** The module that asks Overlay questions, in the routes */
const OVERLAY = 'overlay'
/** The id of the placeholder, shown while the field is empty */
const PLACEHOLDER = 'placeholder'

/**
 * The elements outside a field that name and describe it, by the names a host gives their ids, as text-field.js has
 * them
 * @type {Readonly<{ labelledby: Outside, describedby: Outside }>}
 */
const OUTSIDE = { describedby: { outside: 'description' }, labelledby: { outside: 'label' } }

/**
 * @param {i32} at - A place
 * @returns {TextSelection} The caret there
 */
function caretAt(at) {
  return { direction: 'none', end: at, start: at }
}

/**
 * @param {TextSelection} selection - A selection, in a text before a change
 * @param {TextOp} op - The change
 * @returns {TextSelection} The selection moved with the text around it, a caret kept a caret
 */
function selectionThrough(selection, op) {
  return {
    direction: selection.direction,
    end: mapPlace(selection.end, op, 1),
    start: mapPlace(selection.start, op, selection.start === selection.end ? 1 : -1),
  }
}

/**
 * @param {string} value - A text
 * @param {i32} at - A place in it
 * @returns {i32} The same place in the text without its line breaks
 */
function placeWithoutBreaks(value, at) {
  // Exact: a string's length is below 2^31 on every target
  return (at - (value.slice(0, at).split('\n').length - 1)) | 0
}

/**
 * @param {TextSelection} one - A selection
 * @param {TextSelection | null} other - Another
 * @returns {boolean} Whether they are the same
 */
function sameSelection(one, other) {
  return other !== null && one.start === other.start && one.end === other.end && one.direction === other.direction
}

/**
 * Hands the syntax tree an input; its Parse question is answered in place or let out
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {SyntaxTreeInput} input - The input
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function toTree(impl, state, input, out) {
  const [tree, effects] = syntaxTree.step(state.tree, input)
  const [withTree, told] = treeTaken(impl, state, tree, out)
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [withTree, told]
  return effects.reduce((handled, effect) => treeEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * The syntax tree after a step: where it was answered anew, the overlays are asked with it
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state, with the tree before
 * @param {SyntaxTreeState} tree - The tree after
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function treeTaken(impl, state, tree, out) {
  if (syntaxTree.answered(tree) === syntaxTree.answered(state.tree)) {
    return [{ ...state, tree }, out]
  }
  /** @type {OverlaysInput} */
  const parsed = {
    edits: syntaxTree.since(tree),
    nodes: syntaxTree.nodes(tree),
    text: syntaxTree.text(tree),
    type: 'parsed',
  }
  return toOverlays(impl, { ...state, tree }, parsed, out)
}

/**
 * A syntax tree effect: its Parse question answered in place or let out, or the one it gives up canceled
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {SyntaxTreeEffect} effect - The effect
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function treeEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, TREE, effect.cancel, out)
  }
  const local = impl.parse
  if (local !== null) {
    return toTree(impl, state, { answer: effect.id, more: false, value: local(effect.text, effect.edits) }, out)
  }
  const [routed, id] = route(state, TREE, effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * Hands the overlays an input; their Overlay questions are answered in place or let out
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {OverlaysInput} input - The input
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function toOverlays(impl, state, input, out) {
  const [next, effects] = overlays.step(state.overlays, input)
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [{ ...state, overlays: next }, out]
  return effects.reduce((handled, effect) => overlayEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * An overlays effect: an Overlay question answered in place or let out, or one given up canceled
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {OverlaysEffect} effect - The effect
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function overlayEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, OVERLAY, effect.cancel, out)
  }
  const local = impl.overlay
  const given = state.params.overlays[effect.overlay] ?? null
  if (local !== null && given !== null) {
    const value = local(given, effect.text, effect.nodes, effect.from, effect.to)
    return toOverlays(impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, OVERLAY, effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * The text changed: the overlays keep the edit, and the syntax tree is asked again
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state, with the text after
 * @param {TextOp} op - The change
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function textChanged(impl, state, op, out) {
  const [kept, told] = toOverlays(impl, state, { op, type: 'edited' }, out)
  return toTree(impl, kept, { op, text: kept.value, type: 'edited' }, told)
}

/**
 * Hands the suggestions an input; their Suggest question is answered in place or let out, and suggestions newly
 * shown are announced
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {SuggestionsInput} input - The input
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function toSuggestions(impl, state, input, out) {
  const before = suggestions.shown(state.suggestions)
  const [next, effects] = suggestions.step(state.suggestions, input)
  const after = suggestions.shown(next)
  /** @type {readonly RichTextFieldEffect[]} */
  const told =
    after !== null && (before === null || before.options.length !== after.options.length)
      ? [{ message: 'suggestions', type: 'announce', values: { count: after.options.length } }]
      : []
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [{ ...state, suggestions: next }, [...out, ...told]]
  return effects.reduce((handled, effect) => suggestEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * A suggestions effect: their Suggest question answered in place or let out, or the one they give up canceled
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {SuggestionsEffect} effect - The effect
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function suggestEffect(impl, state, effect, out) {
  if ('cancel' in effect) {
    return canceled(state, SUGGEST, effect.cancel, out)
  }
  const local = impl.suggest
  if (local !== null) {
    const value = local(state.params.collection, effect.text, effect.at, effect.explicit)
    return toSuggestions(impl, state, { answer: effect.id, more: false, value }, out)
  }
  const [routed, id] = route(state, SUGGEST, effect.id)
  return [routed, [...out, { ...effect, id }]]
}

/**
 * Brings the text shown into line with the app's text and the changes not yet settled over it, telling the syntax tree
 * how it changed. Text set from outside clears the steps to undo, as setting an input's value does, and hides the
 * suggestions: both were made for a text that is gone. The selection moves with the text around it, so it stays
 * between the same code points
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function shown(impl, state, out) {
  const last = optimistic.unsettled(state.changes).at(-1)
  const value = last === undefined ? state.app : last.op.set
  if (value === state.value) {
    return [state, out]
  }
  const [history] = textHistory.init({ depth: state.params.depth })
  const op = diffText(state.value, value, -1)
  const selection = state.selection === null ? null : selectionThrough(state.selection, op)
  const [changedState, told] = textChanged(impl, { ...state, history, selection, value }, op, out)
  return toSuggestions(impl, changedState, { type: 'close' }, told)
}

/**
 * Makes a change to the text, told to the app as the text after it
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {TextOp} op - The change
 * @param {TextSelection} selection - The selection after it
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function changed(impl, state, op, selection, out) {
  const value = impl.applyText(state.value, op)
  const [changes, made] = optimistic.step(state.changes, { op: { set: value }, type: 'change' })
  /** @type {readonly RichTextFieldEffect[]} */
  const told = made.map((change) => ({ id: change.id, op: change.op, type: 'change', value: 'value' }))
  const next = { ...state, changes, dirty: true, selection, value }
  return textChanged(impl, next, op, [...out, ...told])
}

/**
 * A step undone or redone: its changes made again, in order, and its selection put back
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {TextHistoryEffect} effect - The step's changes and selection
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function restoredStep(impl, state, effect, out) {
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [state, out]
  return effect.ops.reduce((handled, op) => changed(impl, handled[0], op, effect.selection, handled[1]), initial)
}

/**
 * An edit made in the field: a change to the text, kept for undo
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {TextOp} op - The edit, to the text shown
 * @param {TextSelection} after - The selection after it
 * @param {EditKind} kind - What kind of edit it is
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function madeEdit(impl, state, op, after, kind) {
  const [first] = op
  const before = state.selection ?? caretAt(first === undefined ? 0 : first.from)
  const [history] = textHistory.step(state.history, {
    after,
    before,
    kind,
    op,
    type: 'edit',
    undo: invertText(state.value, op),
  })
  return changed(impl, { ...state, history }, op, after, [])
}

/**
 * The kind of edit an input type makes, for which edits undo as one step
 * @param {string} inputType - The input type (`beforeinput`'s)
 * @param {boolean} composing - Whether it was composed
 * @returns {EditKind} Its kind
 */
function kindOf(inputType, composing) {
  if (composing) {
    return 'compose'
  }
  if (inputType === 'insertText') {
    return 'insert'
  }
  return inputType === 'deleteContentBackward' || inputType === 'deleteContentForward' ? 'delete' : 'other'
}

/**
 * Undoes or redoes a step: its changes made again, its selection put back, and the suggestions hidden
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {'undo' | 'redo'} which - Which
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function restored(impl, state, which) {
  const [history, effects] = textHistory.step(state.history, { type: which })
  const [closed, out] = toSuggestions(impl, { ...state, history }, { type: 'close' }, [])
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [closed, out]
  return effects.reduce((handled, effect) => restoredStep(impl, handled[0], effect, handled[1]), initial)
}

/**
 * The text edited, as the platform reports it: a change to the text (a single-line field's line breaks dropped),
 * and the suggestions asked for again
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {Readonly<{ value: string, selection: TextSelection, inputType: string, composing: boolean }>} input - The
 *   edit
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function edited(impl, state, input) {
  const { params } = state
  const text = params.multiline ? input.value : input.value.split('\n').join('')
  // Where it is in the text kept: a place counted past a dropped line break would fall elsewhere, even inside a code point
  const selection =
    text === input.value
      ? input.selection
      : {
          direction: input.selection.direction,
          end: placeWithoutBreaks(input.value, input.selection.end),
          start: placeWithoutBreaks(input.value, input.selection.start),
        }
  if (params.readOnly || params.disabled) {
    // The text stays as it was, so the selection goes back with it
    return [{ ...state, selection: selectionThrough(selection, diffText(text, state.value, -1)) }, []]
  }
  if (input.inputType === 'historyUndo' || input.inputType === 'historyRedo') {
    return restored(impl, state, input.inputType === 'historyUndo' ? 'undo' : 'redo')
  }
  // A line break dropped moves the text after it, so the caret no longer says where the edit ends
  const op = diffText(state.value, text, text === input.value ? input.selection.end : -1)
  if (op.length === 0) {
    return [{ ...state, selection }, []]
  }
  const kind = kindOf(input.inputType, input.composing)
  const [made, out] = madeEdit(impl, state, op, selection, kind)
  const was = suggestions.shown(made.suggestions)
  const from = was === null ? 0 : mapPlace(was.from, op, -1)
  /** @type {SuggestionsInput} */
  const ask = {
    at: selection.end,
    from,
    to: was === null ? 0 : Math.max(from, mapPlace(was.to, op, 1)),
    text: made.value,
    type: 'edited',
    typed: kind === 'insert' || kind === 'compose',
  }
  return toSuggestions(impl, made, ask, out)
}

/**
 * Takes a suggestion: its text in place of the text it replaces, the caret after it, and the suggestions hidden
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {i32} at - The option's place among those shown
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function accepted(impl, state, at) {
  const shownNow = suggestions.shown(state.suggestions)
  const option = shownNow === null ? null : (shownNow.options[at] ?? null)
  if (shownNow === null || option === null || shownNow.to > state.value.length || shownNow.from > shownNow.to) {
    return [state, []]
  }
  // Exact: a string's length is below 2^31 on every target
  const end = (shownNow.from + option.insert.length) | 0
  const [history] = textHistory.step(state.history, { type: 'break' })
  const op = [{ from: shownNow.from, insert: option.insert, to: shownNow.to }]
  const [made, out] = madeEdit(impl, { ...state, history }, op, caretAt(end), 'other')
  const [broken] = textHistory.step(made.history, { type: 'break' })
  return toSuggestions(impl, { ...made, history: broken }, { type: 'close' }, out)
}

/**
 * Commits the text, where it changed since it last did
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {readonly RichTextFieldEffect[]} out - Effects so far
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function committed(state, out) {
  return state.dirty ? [{ ...state, dirty: false }, [...out, { type: 'commit', value: state.value }]] : [state, out]
}

/**
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {i32} Where the caret is (the end of the text, before the platform says)
 */
function caretOf(state) {
  // Exact: a string's length is below 2^31 on every target
  return state.selection === null ? state.value.length | 0 : state.selection.end
}

/**
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {CommandInput<RichTextFieldCommand>} input - The command
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function commanded(impl, state, input) {
  const editable = !state.params.readOnly && !state.params.disabled
  switch (input.command) {
    case 'commit': {
      return committed(state, [])
    }
    case 'undo':
    case 'redo': {
      return editable ? restored(impl, state, input.command) : [state, []]
    }
    case 'suggest': {
      return editable
        ? toSuggestions(impl, state, { at: caretOf(state), text: state.value, type: 'ask' }, [])
        : [state, []]
    }
    case 'next':
    case 'previous': {
      return toSuggestions(impl, state, { by: input.command === 'next' ? 1 : -1, type: 'by' }, [])
    }
    case 'accept': {
      return accepted(impl, state, suggestions.active(state.suggestions))
    }
    case 'close': {
      return toSuggestions(impl, state, { type: 'close' }, [])
    }
    case 'press': {
      const options = suggestions.shown(state.suggestions)?.options ?? []
      const at = options.findIndex((_, place) => place === input.item)
      return at === -1 ? [state, []] : accepted(impl, state, at)
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * Hands a reply to the module whose question it answers, by its route; a reply to a question not out is dropped
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {Reply<RichTextFieldAnswer>} input - The reply
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function replied(impl, state, input) {
  const routed = taken(state, input)
  if (routed === null) {
    return [state, []]
  }
  const { found, reply } = routed
  if (treeReply(found, reply)) {
    return toTree(impl, routed.state, reply, [])
  }
  if (overlayReply(found, reply)) {
    return toOverlays(impl, routed.state, reply, [])
  }
  return suggestReply(found, reply) ? toSuggestions(impl, routed.state, reply, []) : [routed.state, []]
}

/**
 * @param {Route} found - The route of the question a reply is to
 * @param {Reply<RichTextFieldAnswer>} _reply - The reply
 * @returns {_reply is Reply<readonly SyntaxNode[]>} Whether it is to a Parse question
 */
function treeReply(found, _reply) {
  return found.module === TREE
}

/**
 * @param {Route} found - The route of the question a reply is to
 * @param {Reply<RichTextFieldAnswer>} _reply - The reply
 * @returns {_reply is Reply<readonly OverlayRange[]>} Whether it is to an Overlay question
 */
function overlayReply(found, _reply) {
  return found.module === OVERLAY
}

/**
 * @param {Route} found - The route of the question a reply is to
 * @param {Reply<RichTextFieldAnswer>} _reply - The reply
 * @returns {_reply is Reply<Suggestion | null>} Whether it is to a Suggest question
 */
function suggestReply(found, _reply) {
  return found.module === SUGGEST
}

/**
 * A raw pointer press: one on the listbox keeps focus in the field, one outside the field hides the suggestions
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {Readonly<{ phase: string, part: string | null }>} input - The press
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function pressed(impl, state, input) {
  if (suggestions.shown(state.suggestions) === null || input.phase !== 'down') {
    return [state, []]
  }
  if (input.part === LISTBOX || input.part === OPTION) {
    return [state, [{ type: 'preventDefault' }]]
  }
  return input.part === null ? toSuggestions(impl, state, { type: 'close' }, []) : [state, []]
}

/**
 * The selection moved: off the text the suggestions replace, it hides them; anywhere but where the last edit left
 * it, the next edit starts a new step to undo
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {TextSelection} selection - The selection
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function selected(impl, state, selection) {
  if (sameSelection(selection, state.selection)) {
    return [state, []]
  }
  const [history] = textHistory.step(state.history, { type: 'break' })
  const moved = { ...state, history, selection }
  const shownNow = suggestions.shown(state.suggestions)
  const off =
    shownNow !== null &&
    (selection.start !== selection.end || selection.end < shownNow.from || selection.end > shownNow.to)
  return off ? toSuggestions(impl, moved, { type: 'close' }, []) : [moved, []]
}

/**
 * Focus moved: leaving the field commits its text after an edit and hides the suggestions
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {Ref | null} to - Where focus is
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function refocused(impl, state, to) {
  const focused = (to?.part ?? '') === FIELD
  if (!state.focused || focused) {
    return [{ ...state, focused }, []]
  }
  const [history] = textHistory.step(state.history, { type: 'break' })
  const [closed, out] = toSuggestions(impl, { ...state, focused, history }, { type: 'close' }, [])
  return committed(closed, out)
}

/**
 * A composition started or ended: while it is under way the runs stay as drawn, and when it ends they take new
 * identities and the next edit starts a new step to undo
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {boolean} composing - Whether it is under way
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function composed(impl, state, composing) {
  if (composing) {
    return state.frozen === null
      ? [{ ...state, frozen: { runs: runsOf(impl, state), text: state.value } }, []]
      : [state, []]
  }
  if (state.frozen === null) {
    return [state, []]
  }
  const [history] = textHistory.step(state.history, { type: 'break' })
  return [{ ...state, frozen: null, generation: state.generation + 1, history }, []]
}

/**
 * Gives up every question out
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after
 */
function stopAll(impl, state) {
  const [quiet, out] = toTree(impl, state, { type: 'stop' }, [])
  const [still, more] = toOverlays(impl, quiet, { type: 'stop' }, out)
  return toSuggestions(impl, still, { type: 'close' }, more)
}

/**
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {RichTextFieldInput<C, O>} input - An input
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The state after, and what leaves the field
 */
function step(impl, state, input) {
  if ('answer' in input || 'failed' in input || 'ended' in input) {
    return replied(impl, state, input)
  }
  switch (input.type) {
    case 'command': {
      return commanded(impl, state, input)
    }
    case 'edited': {
      return edited(impl, state, input)
    }
    case 'composing': {
      return composed(impl, state, input.composing)
    }
    case 'textSelected': {
      return selected(impl, state, input.selection)
    }
    case 'pointer': {
      return pressed(impl, state, input)
    }
    case 'focused': {
      return refocused(impl, state, input.part)
    }
    case 'value': {
      return shown(impl, { ...state, app: input.value }, [])
    }
    case 'confirmed':
    case 'rejected': {
      const [changes] = optimistic.step(state.changes, { id: input.id, type: input.type })
      return shown(impl, { ...state, changes }, [])
    }
    case 'params': {
      // The overlays may have changed, as the app's data, which has no identity to compare: each is asked again
      // Exact: no more overlays than an array holds below 2^31
      const count = input.params.overlays.length | 0
      return toOverlays(impl, { ...state, params: input.params }, { count, type: 'count' }, [])
    }
    case 'overlayChanged': {
      return toOverlays(impl, state, { overlay: input.overlay, type: 'changed' }, [])
    }
    case 'stop': {
      return stopAll(impl, state)
    }
    case 'measured':
    case 'time':
    case 'scrolled': {
      return [state, []]
    }
    default: {
      return [state, []]
    }
  }
}

/**
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldParams<C, O>} params - What it starts from
 * @returns {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} The first state, asking for its text's tree
 */
function init(impl, params) {
  const [tree, asked] = syntaxTree.init({ text: params.value })
  /** @type {RichTextFieldState<C, O>} */
  const state = {
    app: params.value,
    changes: optimistic.init({ last: 0 })[0],
    dirty: false,
    focused: false,
    frozen: null,
    generation: 0,
    history: textHistory.init({ depth: params.depth })[0],
    last: 0,
    // Exact: no more overlays than an array holds below 2^31
    overlays: overlays.init({ count: params.overlays.length | 0 })[0],
    params,
    routes: [],
    selection: null,
    suggestions: suggestions.init()[0],
    tree,
    value: params.value,
  }
  /** @type {Result<RichTextFieldState<C, O>, RichTextFieldEffect>} */
  const initial = [state, []]
  return asked.reduce((handled, effect) => treeEffect(impl, handled[0], effect, handled[1]), initial)
}

/**
 * The runs the text is drawn in now: cut where the rules' and the overlays' classes change, and where the text the
 * suggestions shown replace starts and ends
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} _impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {readonly TextRun[]} The runs
 */
function runsOf(_impl, state) {
  const shownNow = suggestions.shown(state.suggestions)
  /** @type {readonly i32[]} */
  const cuts = shownNow === null ? [] : [shownNow.from, shownNow.to]
  // Exact: a string's length is below 2^31 on every target
  return ruleRuns(state.value.length | 0, nodesOf(state), state.params.rules, marksOf(state), cuts)
}

/**
 * The ranges the overlays mark now: each overlay's last answer, each range moved through the edits since (its start
 * keeping after text put at it, its end before)
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {readonly TextRun[]} The ranges, with their classes
 */
function marksOf(state) {
  return overlays.answers(state.overlays).flatMap((answer) =>
    answer.ranges.map((range) => {
      const from = answer.since.reduce((/** @type {i32} */ at, op) => mapPlace(at, op, 1), range.from)
      const to = answer.since.reduce((/** @type {i32} */ at, op) => mapPlace(at, op, -1), range.to)
      return { classes: range.classes, from, to: Math.max(from, to) }
    }),
  )
}

/**
 * A run's part: its text, its classes as its states, and whether suggestions replace it
 * @param {string} text - The text it is drawn from
 * @param {TextRun} run - The run
 * @param {string} key - Its identity
 * @param {boolean} suggesting - Whether the suggestions shown replace it
 * @returns {Part} Its part
 */
function runPart(text, run, key, suggesting) {
  /** @type {Readonly<{ [name: string]: StateValue }>} */
  const classes = Object.fromEntries(run.classes.map((name) => [name, true]))
  return {
    ...part(RUN, 'run', key),
    content: [{ text: text.slice(run.from, run.to) }],
    inline: true,
    states: { ...classes, suggesting },
  }
}

/**
 * The view: the field, holding the runs, named and described by the elements outside that do it, and by `label`; and
 * while suggestions are shown, the listbox of them in a popup below the run they replace (above, where it doesn't
 * fit), its active option the field's active descendant
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} impl - The implementations
 * @param {RichTextFieldState<C, O>} state - The state
 * @param {RichTextFieldParams<C, O>} params - Its parameters
 * @returns {View} The view
 */
function viewOf(impl, state, params) {
  const shownNow = state.frozen === null ? suggestions.shown(state.suggestions) : null
  const open = shownNow !== null
  const text = state.frozen === null ? state.value : state.frozen.text
  const runs = state.frozen === null ? runsOf(impl, state) : state.frozen.runs
  const prefix = `${String(state.generation)} `
  const replaced = runs.findIndex(
    (run) => shownNow !== null && run.from === shownNow.from && run.to === shownNow.to && run.from < run.to,
  )
  /** @type {readonly Content[]} */
  const drawn = runs.map((run, at) => ({ part: runPart(text, run, `${prefix}${String(at)}`, at === replaced) }))
  const placeholder = params.placeholder ?? ''
  /** @type {readonly Content[]} */
  const shownPlaceholder =
    text === '' && state.frozen === null && placeholder !== ''
      ? [
          {
            part: {
              ...part(PLACEHOLDER, 'placeholder', null),
              aria: { hidden: true },
              content: [{ text: placeholder }],
              inline: true,
            },
          },
        ]
      : []
  const active = suggestions.active(state.suggestions)
  /** @type {Ref} */
  const fieldRef = { item: null, part: FIELD }
  /** @type {Ref | null} */
  const activeRef = open ? { item: active, part: OPTION } : null
  /** @type {Part} */
  const input = {
    ...part(FIELD, 'field', null),
    aria: {
      ...OUTSIDE,
      activedescendant: activeRef,
      autocomplete: 'list',
      controls: open ? { item: null, part: LISTBOX } : null,
      haspopup: 'listbox',
      invalid: params.invalid,
      label: params.label,
      multiline: params.multiline,
      required: params.required,
    },
    content: [...shownPlaceholder, ...drawn],
    field: {
      ...field(state.value, state.selection),
      disabled: params.disabled,
      kind: 'rich',
      placeholder: params.placeholder,
      readOnly: params.readOnly,
    },
    role: 'textbox',
    states: {
      disabled: params.disabled,
      empty: state.value === '',
      invalid: params.invalid,
      multiline: params.multiline,
    },
  }
  const options = shownNow === null ? [] : shownNow.options
  // Exact: no more options than an array holds below 2^31
  const count = options.length | 0
  /** @type {readonly Content[]} */
  const optionParts = options.map((option, at) => ({
    part: {
      ...part(OPTION, 'option', at),
      aria: { posinset: at + 1, selected: at === active, setsize: count },
      content: [{ text: option.label }],
      role: 'option',
      states: { active: at === active },
    },
  }))
  /** @type {Part} */
  const list = {
    ...part(LISTBOX, 'listbox', null),
    aria: { label: params.label },
    content: optionParts,
    hidden: !open,
    popup: {
      anchor: replaced === -1 ? fieldRef : { item: `${prefix}${String(replaced)}`, part: RUN },
      fallbacks: ['block-start'],
      modal: false,
      side: 'block-end',
    },
    role: 'listbox',
    // Focus stays in the field: a listbox that scrolls is otherwise a Tab stop in Firefox
    tabindex: -1,
  }
  return {
    focus: state.focused ? fieldRef : null,
    reveal: activeRef,
    root: {
      ...part(ROOT, 'richTextField', null),
      content: [{ part: input }, { part: list }],
      states: { disabled: params.disabled, multiline: params.multiline, suggesting: open },
    },
  }
}

/**
 * A rich text field wired with implementations
 * @template C, O
 * @typedef {Readonly<{
 *   init: (params: RichTextFieldParams<C, O>) => Result<RichTextFieldState<C, O>, RichTextFieldEffect>,
 *   step: (
 *     state: RichTextFieldState<C, O>,
 *     input: RichTextFieldInput<C, O>,
 *   ) => Result<RichTextFieldState<C, O>, RichTextFieldEffect>,
 *   view: (state: RichTextFieldState<C, O>, params: RichTextFieldParams<C, O>) => View,
 *   value: (state: RichTextFieldState<C, O>) => string,
 *   nodes: (state: RichTextFieldState<C, O>) => readonly SyntaxNode[],
 *   suggestion: (state: RichTextFieldState<C, O>) => Suggestion | null,
 *   canUndo: (state: RichTextFieldState<C, O>) => boolean,
 *   canRedo: (state: RichTextFieldState<C, O>) => boolean,
 * }>} RichTextField
 */

/**
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {string} The text it shows
 */
function valueOf(state) {
  return state.value
}

/**
 * The text's syntax tree as it stands: the tree last answered, each node moved through the edits since (its start
 * keeping after text put at it, its end before)
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {readonly SyntaxNode[]} The nodes
 */
function nodesOf(state) {
  const edits = syntaxTree.since(state.tree)
  const last = syntaxTree.nodes(state.tree)
  if (edits.length === 0) {
    return last
  }
  return last.map((node) => {
    const from = edits.reduce((/** @type {i32} */ at, op) => mapPlace(at, op, 1), node.from)
    const to = edits.reduce((/** @type {i32} */ at, op) => mapPlace(at, op, -1), node.to)
    return { ...node, from, to: Math.max(from, to) }
  })
}

/**
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {Suggestion | null} The suggestions shown, or `null`
 */
function suggestionOf(state) {
  return suggestions.shown(state.suggestions)
}

/**
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {boolean} Whether there is a step to undo
 */
function undoable(state) {
  return textHistory.canUndo(state.history)
}

/**
 * @template C, O
 * @param {RichTextFieldState<C, O>} state - The state
 * @returns {boolean} Whether there is a step to redo
 */
function redoable(state) {
  return textHistory.canRedo(state.history)
}

/**
 * The rich text field, wired with its implementations
 * @template C, O
 * @param {RichTextFieldImplementations<C, O>} implementations - How each question is answered in place (`null`: it leaves
 *   the widget), and the `apply` of a text change
 * @returns {RichTextField<C, O>} The widget
 */
function richTextField(implementations) {
  return {
    canRedo: redoable,
    canUndo: undoable,
    init: (params) => init(implementations, params),
    nodes: nodesOf,
    step: (state, input) => step(implementations, state, input),
    suggestion: suggestionOf,
    value: valueOf,
    view: (state, params) => viewOf(implementations, state, params),
  }
}

export { richTextField }
