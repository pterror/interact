/**
 * Asking before a binding takes another id's: a binding assigned to a slot goes in, unless another id has the same
 * binding in that field, which waits as the conflict until it is accepted (the other id's goes, this one goes in) or
 * cancelled. One conflict at a time; a new one replaces it.
 */

import { findConflict } from '@pterror/interact-keybinds'

/** @typedef {'axes' | 'keys' | 'mouse' | 'pad'} Field */

/**
 * @typedef {Readonly<{ keys?: readonly string[], mouse?: readonly string[], pad?: readonly string[],
 *   axes?: readonly string[] }>} Fields
 */

/** @typedef {Readonly<{ id: string, field: Field, index?: number | undefined }>} Slot */

/**
 * The conflict: the slot and binding assigned, and the id that has it
 * @typedef {Readonly<{ slot: Slot, binding: string, owner: string }>} Conflict
 */

/**
 * @typedef {Readonly<{
 *   bindings: Readonly<{ get: () => Readonly<Record<string, Fields>> }>,
 *   lookupOf: (field: Field) => (binding: string) => string,
 *   put: (slot: Slot, binding: string) => void,
 *   replace: (slot: Slot, binding: string, from: string, same: (binding: string) => boolean) => void,
 * }>} ConflictPromptOptions
 */

/**
 * Whether two bindings are the same through a normal form; one that doesn't parse is the same as nothing
 * @param {(binding: string) => string} lookup - The normal form
 * @param {string} binding - One binding
 * @returns {(other: string) => boolean} Whether another is the same
 */
function sameAs(lookup, binding) {
  const wanted = lookup(binding)
  return (other) => {
    try {
      return lookup(other) === wanted
    } catch {
      return false
    }
  }
}

/**
 * The conflict, as state
 * @param {ConflictPromptOptions} options - The bindings in effect; a field's normal form (its input's lookup);
 *   putting a binding in a slot; and putting one in a slot in place of another id's same ones (rebind()'s)
 * @returns {Readonly<{ get: () => Conflict | undefined, watch: (listener: () => void) => () => void,
 *   assign: (slot: Slot, binding: string) => void, accept: () => void, cancel: () => void }>} The conflict now;
 *   hearing it change; assigning a binding; and answering
 */
function conflictPrompt({ bindings, lookupOf, put, replace }) {
  /** @type {Conflict | undefined} */
  let conflict = undefined
  /** @type {Set<() => void>} */
  const listeners = new Set()
  /**
   * @param {Conflict | undefined} next - The conflict from now
   * @returns {void}
   */
  const setConflict = (next) => {
    if (next !== conflict) {
      conflict = next
      for (const listener of listeners) {
        listener()
      }
    }
  }
  return {
    accept() {
      const accepted = conflict
      setConflict(undefined)
      if (accepted !== undefined) {
        const { binding, owner, slot } = accepted
        replace(slot, binding, owner, sameAs(lookupOf(slot.field), binding))
      }
    },
    assign(slot, binding) {
      const owner = findConflict(bindings.get(), {
        binding,
        except: slot.id,
        field: slot.field,
        lookup: lookupOf(slot.field),
      })
      setConflict(owner === undefined ? undefined : { binding, owner, slot })
      if (owner === undefined) {
        put(slot, binding)
      }
    },
    cancel() {
      setConflict(undefined)
    },
    get: () => conflict,
    watch(listener) {
      listeners.add(listener)
      return () => {
        listeners.delete(listener)
      }
    },
  }
}

export { conflictPrompt }
