/**
 * A select: the WAI-ARIA select-only combobox (https://www.w3.org/WAI/ARIA/apg/patterns/combobox/examples/combobox-select-only/),
 * a trigger and a list, the list in a popup against the trigger. Focus stays on the trigger, which names the active option by `aria-activedescendant`, known
 * from the list's `active` effects; the list is the windowed `list`, given the select's value as its own, so it only
 * reports what was chosen. The value follows the contract's rule: with `value` in its props, a choice shows at once
 * and is pending until the props confirm it or the app refuses it. A character typed opens it and is the list's
 * typeahead; Space is typed too while a prefix is being typed (`until`). Given a visible label outside it (`label`),
 * the trigger and the list are named by it, and a click on it focuses the trigger. A mouse press on the trigger opens
 * (or closes) it at once, and its release over an option chooses that option, as a native select does; the click the
 * press ends in is then not a toggle (`pressed`). The option under the pointer is active.
 */

import { compose } from './compose.js'
import { part, ref } from './contract.js'
import { list } from './list.js'
import { change, optimisticValue, pending, reject, syncFromProps } from './pending.js'
import { isTyped, TYPEAHEAD_MS, typing } from './typeahead.js'

/** @import { Blur, Change, Click, i32, Key, KeyDown, Pointer, PreventDefault, PropsInput, Rejected, Result, SourceName, View } from './contract.js' */
/** @import { Send, StopPropagation } from './compose.js' */
/** @import { Pending } from './pending.js' */

/**
 * @typedef {Readonly<{
 *   disabled: boolean,
 *   label: string,
 *   placeholder: string,
 *   rows: i32,
 *   source: SourceName,
 *   value: Readonly<{ value: Key | null }> | null,
 * }>} SelectProps
 */

/**
 * @typedef {Readonly<{
 *   open: boolean,
 *   value: Pending<Key | null>,
 *   active: Key | null,
 *   disabled: boolean,
 *   label: string,
 *   placeholder: string,
 *   rows: i32,
 *   source: string,
 *   until: number,
 *   pressed: boolean,
 * }>} SelectOwn
 */

/** @typedef {KeyDown | Click | Blur | Pointer | PropsInput<SelectProps> | Rejected} SelectInput */
/** @typedef {Change<Key | null> | PreventDefault | Send<'list'> | StopPropagation} SelectEffect */

/** @type {readonly SelectEffect[]} */
const NONE = []
/** @type {readonly SelectEffect[]} */
const PREVENT = [{ type: 'preventDefault' }]
/** @type {readonly SelectEffect[]} */
const STOP = [{ type: 'stopPropagation' }]

/**
 * Closes the select, choosing a key
 * @param {SelectOwn} own - The select
 * @param {Key | null} key - The key, or `null` to close choosing nothing
 * @returns {Result<SelectOwn, SelectEffect>} The select, and `change` if the value is another
 */
function choose(own, key) {
  if (own.disabled) {
    return [own, NONE]
  }
  const closed = { ...own, open: false }
  if (key === null || key === optimisticValue(own.value)) {
    return [closed, NONE]
  }
  const [value, id] = change(own.value, key)
  return [{ ...closed, value }, [{ id, type: 'change', value: key }]]
}

/**
 * Handles a key on the trigger
 * @param {SelectOwn} own - The select
 * @param {KeyDown} input - The key
 * @returns {Result<SelectOwn, SelectEffect>} The select, and its effects
 */
function keydown(own, input) {
  const { key } = input
  if (isTyped(input) && (key !== ' ' || (own.open && typing(own.until, input.timeStamp)))) {
    return [{ ...own, open: true, until: input.timeStamp + TYPEAHEAD_MS }, [{ input, to: 'list', type: 'send' }]]
  }
  if (!own.open) {
    if (key === 'ArrowDown' || key === 'ArrowUp' || key === 'Enter' || key === ' ') {
      return [{ ...own, open: true }, PREVENT]
    }
    if (key === 'Home' || key === 'End') {
      return [{ ...own, open: true }, [...PREVENT, { input, to: 'list', type: 'send' }]]
    }
    return [own, NONE]
  }
  if (key === 'Escape') {
    return [{ ...own, open: false }, PREVENT]
  }
  if (key === 'Tab') {
    return choose(own, own.active)
  }
  if (key === 'Enter' || key === ' ' || (key === 'ArrowUp' && input.altKey)) {
    const [next, effects] = choose(own, own.active)
    return [next, [...PREVENT, ...effects]]
  }
  return [own, [{ input, to: 'list', type: 'send' }]]
}

/**
 * The select's own step: its trigger, its props, a refusal
 * @param {SelectOwn} own - The select
 * @param {SelectInput} input - The input
 * @returns {Result<SelectOwn, SelectEffect>} The select, and its effects
 */
function step(own, input) {
  if (own.disabled && input.type !== 'props' && input.type !== 'rejected') {
    return [own, NONE]
  }
  switch (input.type) {
    case 'props': {
      const { props } = input
      const controlled = props.value !== null
      return [
        {
          ...own,
          disabled: props.disabled,
          open: props.disabled ? false : own.open,
          pressed: props.disabled ? false : own.pressed,
          label: props.label,
          placeholder: props.placeholder,
          rows: props.rows,
          source: props.source,
          value: syncFromProps(own.value, controlled, props.value === null ? own.value.app : props.value.value),
        },
        NONE,
      ]
    }
    case 'rejected': {
      return [{ ...own, value: reject(own.value, input.id) }, NONE]
    }
    case 'click': {
      return own.pressed ? [{ ...own, pressed: false }, NONE] : [{ ...own, open: !own.open }, NONE]
    }
    case 'pointerdown': {
      return input.pointerType === 'mouse' && input.button === 0
        ? [{ ...own, open: !own.open, pressed: true }, NONE]
        : [own, NONE]
    }
    case 'keydown': {
      return keydown({ ...own, pressed: false }, input)
    }
    case 'blur': {
      return own.open ? choose({ ...own, pressed: false }, own.active) : [{ ...own, pressed: false }, NONE]
    }
    case 'pointermove':
    case 'pointerup':
    case 'pointercancel': {
      return [own, NONE]
    }
    default: {
      return [own, NONE]
    }
  }
}

/**
 * The select's first own state
 * @param {SelectProps} props - Its props
 * @returns {Result<SelectOwn, SelectEffect>} The state, and nothing to do yet
 */
function init(props) {
  return [
    {
      active: null,
      disabled: props.disabled,
      label: props.label,
      open: false,
      placeholder: props.placeholder,
      rows: props.rows,
      pressed: false,
      source: props.source,
      until: 0,
      value: pending(props.value !== null, props.value === null ? null : props.value.value),
    },
    NONE,
  ]
}

/**
 * The select's parts
 * @param {SelectOwn} own - The select
 * @returns {View} Its parts
 */
function view(own) {
  const value = optimisticValue(own.value)
  return {
    popover: part({
      content: [{ child: 'list' }],
      hidden: !own.open,
      popup: { anchor: ref(['trigger'], null) },
    }),
    root: part({ content: [{ part: 'trigger' }, { part: 'popover' }] }),
    trigger: part({
      aria: {
        activedescendant: own.active === null ? null : ref(['list', 'option'], own.active),
        controls: ref(['list', 'root'], null),
        disabled: own.disabled,
        expanded: own.open,
        haspopup: 'listbox',
        label: own.label,
        labelledby: { outside: 'label' },
      },
      content: value === null ? [{ text: own.placeholder }] : [{ item: value, source: own.source }],
      listens: ['click', 'keydown', 'blur', 'pointerdown', 'pointermove', 'pointerup'],
      role: 'combobox',
      tabindex: own.disabled ? -1 : 0,
    }),
  }
}

const select = /* @__PURE__ */ compose({
  bubble: {
    list: {
      click: (own, input) => (own.open && input.item !== null ? [{ ...own, open: false }, NONE] : [own, NONE]),
      pointerup: (own, input) =>
        own.pressed && own.open && input.part === 'option' && input.item !== null
          ? choose(own, input.item)
          : [own, NONE],
    },
  },
  capture: {
    list: {
      mousedown: (own) => [own, PREVENT],
    },
  },
  children: { list },
  init,
  on: {
    list: {
      active: (own, effect) => [{ ...own, active: effect.item }, STOP],
      change: (own, effect) => {
        const [next, effects] = choose(own, effect.value)
        return [next, [...effects, ...STOP]]
      },
    },
  },
  props: {
    list: (own) => ({
      focusable: false,
      hover: true,
      label: own.label,
      rows: own.rows,
      selected: { value: optimisticValue(own.value) },
      visible: own.open,
      source: own.source,
    }),
  },
  step,
  view,
})

export { select, view as selectView }
