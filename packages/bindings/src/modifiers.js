/**
 * Modifier keys, as bindings write them and as normalized input carries them: Ctrl, Alt, Shift and Meta, and `$mod`
 * for the platform's own (Meta on a Mac, Ctrl elsewhere). Which platform it is comes in as data: nothing here reads
 * the host.
 */

/**
 * Which modifiers are held, or which a binding needs
 * @typedef {Readonly<{ ctrl: boolean, alt: boolean, shift: boolean, meta: boolean }>} Modifiers
 */

/** @typedef {'' | 'ctrl' | 'alt' | 'shift' | 'meta'} Modifier */

/** @type {Modifiers} */
const NO_MODIFIERS = { alt: false, ctrl: false, meta: false, shift: false }

/**
 * The modifier a part of a binding names
 * @param {string} part - One part of a binding, lowercase
 * @param {boolean} mac - Whether `$mod` is Meta (a Mac) rather than Ctrl
 * @returns {Modifier} The modifier, or `''` if the part isn't one
 */
function modifierOf(part, mac) {
  switch (part) {
    case '$mod': {
      return mac ? 'meta' : 'ctrl'
    }
    case 'alt':
    case 'option': {
      return 'alt'
    }
    case 'cmd':
    case 'command':
    case 'meta': {
      return 'meta'
    }
    case 'control':
    case 'ctrl': {
      return 'ctrl'
    }
    case 'shift': {
      return 'shift'
    }
    default: {
      return ''
    }
  }
}

/**
 * The modifiers among a binding's parts, and the parts that aren't modifiers
 * @param {readonly string[]} parts - A binding split at "+", lowercase
 * @param {boolean} mac - Whether `$mod` is Meta
 * @returns {Readonly<{ mods: Modifiers, rest: readonly string[] }>} The modifiers it needs, and the rest in order
 */
function parseModifiers(parts, mac) {
  return {
    mods: {
      alt: parts.some((part) => modifierOf(part, mac) === 'alt'),
      ctrl: parts.some((part) => modifierOf(part, mac) === 'ctrl'),
      meta: parts.some((part) => modifierOf(part, mac) === 'meta'),
      shift: parts.some((part) => modifierOf(part, mac) === 'shift'),
    },
    rest: parts.filter((part) => modifierOf(part, mac) === ''),
  }
}

/**
 * Modifiers as the start of a lookup ("ctrl+alt+"), in one order whatever order they were written in
 * @param {Modifiers} mods - The modifiers
 * @returns {string} Each held one followed by "+"
 */
function modifierPrefix(mods) {
  return `${mods.ctrl ? 'ctrl+' : ''}${mods.alt ? 'alt+' : ''}${mods.shift ? 'shift+' : ''}${mods.meta ? 'meta+' : ''}`
}

/**
 * Whether every modifier a binding needs is held
 * @param {Modifiers} required - What the binding needs
 * @param {Modifiers} held - What is held
 * @returns {boolean} Whether all of it is
 */
function holdsAll(required, held) {
  return (
    (!required.ctrl || held.ctrl) &&
    (!required.alt || held.alt) &&
    (!required.shift || held.shift) &&
    (!required.meta || held.meta)
  )
}

/**
 * The choice for a platform: a command whose default binding differs on a Mac gives both,
 * `keys: byPlatform({ mac: ['alt+Escape'], other: ['ctrl+Space'] }, mac)`
 * @template T
 * @param {Readonly<{ mac: T, other: T }>} choices - What to use on a Mac, and elsewhere
 * @param {boolean} mac - Whether this is a Mac (the host says; the same flag `$mod` is read with)
 * @returns {T} The Mac's choice on a Mac, the other otherwise
 */
function byPlatform(choices, mac) {
  return mac ? choices.mac : choices.other
}

export { NO_MODIFIERS, byPlatform, holdsAll, modifierOf, modifierPrefix, parseModifiers }
