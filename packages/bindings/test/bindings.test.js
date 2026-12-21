import { describe, expect, test } from 'bun:test'

import { bindings, defaultTiming } from '../src/bindings.js'
import { APP, SYNTAX, bind, consumed, run, scope } from './test-input.js'
import { checkPure } from './test-purity.js'
import { below, pick } from './test-random.js'

/** @import { DeviceInput, Where } from '../src/bindings.js' */

/** Where the condition `on` holds */
const ON = { path: [scope('app', { conditions: ['on'] })], text: false }

/** Where text is typed */
const FIELD = { path: [scope('app')], text: true }

/**
 * @param {Readonly<{ pointer?: number, button?: number, phase: 'down' | 'move' | 'up' | 'cancel' | 'lost',
 *   ctrl?: boolean, now?: number, kind?: string }>} fields - The pointer input
 * @returns {DeviceInput} It
 */
function pointer({ button = 0, ctrl = false, kind = 'mouse', now = 0, phase, pointer: id = 1 }) {
  return {
    alt: false,
    button,
    ctrl,
    item: null,
    kind,
    meta: false,
    now,
    part: null,
    phase,
    pointer: id,
    shift: false,
    type: 'pointer',
    x: 0,
    y: 0,
  }
}

/**
 * @param {number} dy - How far it scrolls down
 * @param {number} now - When
 * @returns {DeviceInput} A wheel input
 */
function wheel(dy, now) {
  return { alt: false, ctrl: false, dx: 0, dy, item: null, meta: false, now, part: null, shift: false, type: 'wheel' }
}

describe('presses', () => {
  test('runs the first binding that applies, which takes the press', () => {
    const keys = run([
      {
        bindings: [
          bind('off', { keys: ['k'], when: ['on'] }),
          bind('takes', { keys: ['k'] }),
          bind('later', { keys: ['k'] }),
        ],
        scope: 'app',
      },
    ])
    expect(consumed(keys.tap('k'))).toBe(true)
    expect(keys.ran).toEqual(['takes:press'])
  })

  test('leaves an input no binding takes', () => {
    const keys = run([{ bindings: [bind('off', { keys: ['k'], when: ['on'] })], scope: 'app' }])
    expect(keys.tap('k')).toEqual([])
  })

  test('runs only bindings for typing where text is typed', () => {
    const keys = run([
      {
        bindings: [bind('plain', { keys: ['a', 'escape'] }), bind('typing', { keys: ['escape'], typing: true })],
        scope: 'app',
      },
    ])
    keys.tap('a', { where: FIELD })
    keys.tap('Escape', { code: 'Escape', where: FIELD })
    expect(keys.ran).toEqual(['typing:press'])
  })

  test('holds a binding until its press comes up, through repeats', () => {
    const keys = run([{ bindings: [bind('forward', { keys: ['w'] })], scope: 'app' }])
    expect(bindings.held(keys.state(), 'app', 'forward')).toBe(false)
    keys.down('w')
    keys.down('w', { repeat: true })
    expect(bindings.held(keys.state(), 'app', 'forward')).toBe(true)
    keys.up('w')
    expect(bindings.held(keys.state(), 'app', 'forward')).toBe(false)
  })

  test('holds no binding for an untaken press', () => {
    const keys = run([{ bindings: [bind('off', { keys: ['a'], when: ['on'] })], scope: 'app' }])
    keys.down('a')
    expect(bindings.held(keys.state(), 'app', 'off')).toBe(false)
  })

  test('runs a repeat as the press it repeats', () => {
    const keys = run([{ bindings: [bind('shifted', { keys: ['shift+w'] }), bind('w', { keys: ['w'] })], scope: 'app' }])
    keys.down('w')
    keys.down('W', { code: 'KeyW', repeat: true, shift: true })
    expect(keys.ran).toEqual(['w:press', 'w:press'])
  })

  test('runs only the binding for the pressed key', () => {
    const keys = run([{ bindings: [bind('save', { keys: ['ctrl+s'] })], scope: 'app' }])
    keys.down('a', { ctrl: true })
    expect(keys.ran).toEqual([])
    keys.down('s', { ctrl: true })
    expect(keys.ran).toEqual(['save:press'])
  })

  test('gives the command the input that ran it', () => {
    const keys = run([{ bindings: [bind('type', { keys: ['printable'] })], scope: 'app' }], {
      syntax: { printable: true },
    })
    const [effect] = keys.down('é', { code: 'KeyE' })
    expect(effect?.type === 'command' ? effect.input : null).toMatchObject({ key: 'é', type: 'keyDown' })
  })
})

describe('anyModifiers', () => {
  test('matches whatever other modifiers are held', () => {
    const keys = run([{ bindings: [bind('w', { anyModifiers: true, keys: ['w'] })], scope: 'app' }])
    keys.down('w')
    keys.down('W', { code: 'KeyW', shift: true })
    keys.down('w', { alt: true, ctrl: true })
    expect(keys.ran).toEqual(['w:press', 'w:press', 'w:press'])
  })

  test("still requires a binding's own modifiers", () => {
    const keys = run([{ bindings: [bind('x', { anyModifiers: true, keys: ['shift+x'] })], scope: 'app' }])
    keys.down('x')
    expect(keys.ran).toEqual([])
    keys.down('X', { code: 'KeyX', ctrl: true, shift: true })
    expect(keys.ran).toEqual(['x:press'])
  })

  test('prefers an exact binding', () => {
    const keys = run([
      {
        bindings: [bind('loose', { anyModifiers: true, keys: ['x'] }), bind('exact', { keys: ['shift+x'] })],
        scope: 'app',
      },
    ])
    keys.tap('X', { code: 'KeyX', shift: true })
    keys.tap('x', { ctrl: true })
    expect(keys.ran).toEqual(['exact:press', 'loose:press'])
  })

  test('releases a press started with a modifier', () => {
    const keys = run([{ bindings: [bind('w', { anyModifiers: true, keys: ['w', 'w:up'] })], scope: 'app' }])
    keys.down('W', { code: 'KeyW', shift: true })
    keys.up('w')
    expect(keys.ran).toEqual(['w:press', 'w:up'])
  })

  test('leaves other bindings matching exactly', () => {
    const keys = run([{ bindings: [bind('w', { keys: ['w'] })], scope: 'app' }])
    keys.down('W', { code: 'KeyW', shift: true })
    expect(keys.ran).toEqual([])
  })
})

describe('releases', () => {
  test('runs once when a pressed key comes up', () => {
    const keys = run([{ bindings: [bind('up', { keys: ['k:up'] })], scope: 'app' }])
    keys.down('k')
    expect(keys.ran).toEqual([])
    expect(consumed(keys.up('k'))).toBe(true)
    keys.up('k')
    expect(keys.ran).toEqual(['up:up'])
  })

  test('skips a release whose press was not seen', () => {
    const keys = run([{ bindings: [bind('up', { keys: ['k:up'] })], scope: 'app' }])
    keys.up('k')
    expect(keys.ran).toEqual([])
  })

  test('matches the modifiers held at key down', () => {
    const keys = run([{ bindings: [bind('up', { keys: ['ctrl+k:up'] })], scope: 'app' }])
    keys.down('k', { ctrl: true })
    keys.up('k')
    keys.down('k')
    keys.up('k', { ctrl: true })
    expect(keys.ran).toEqual(['up:up'])
  })

  test('runs a press and its release of one binding', () => {
    const keys = run([{ bindings: [bind('k', { keys: ['k', 'k:up'] })], scope: 'app' }])
    keys.tap('k')
    expect(keys.ran).toEqual(['k:press', 'k:up'])
  })

  test("checks a release-only binding's conditions on key up", () => {
    const keys = run([{ bindings: [bind('up', { keys: ['k:up'], when: ['on'] })], scope: 'app' }])
    keys.down('k', { where: ON })
    keys.up('k')
    expect(keys.ran).toEqual([])
  })

  test('gives a ran press its release despite its conditions', () => {
    const keys = run([{ bindings: [bind('hold', { keys: ['space', 'space:up'], when: ['on'] })], scope: 'app' }])
    keys.down(' ', { code: 'Space', where: ON })
    keys.up(' ', { code: 'Space' })
    expect(keys.ran).toEqual(['hold:press', 'hold:up'])
  })

  test('releases a ran press another binding took first', () => {
    const keys = run([
      { bindings: [bind('other', { keys: ['k:up'] }), bind('hold', { keys: ['k', 'k:up'] })], scope: 'app' },
    ])
    keys.tap('k')
    expect(keys.ran).toEqual(['hold:press', 'other:up', 'hold:up'])
  })

  test('gives no outer scope the release of a press an inner one took', () => {
    const keys = run([
      { bindings: [bind('press', { keys: ['space:up'] })], scope: 'app' },
      { bindings: [bind('toggle', { keys: ['space'] })], scope: 'menu' },
    ])
    const menu = { path: [scope('menu'), scope('app')], text: false }
    keys.down(' ', { code: 'Space', where: menu })
    keys.up(' ', { code: 'Space', where: menu })
    keys.down(' ', { code: 'Space' })
    keys.up(' ', { code: 'Space' })
    expect(keys.ran).toEqual(['toggle:press', 'press:up'])
  })

  test('gives the release only to the ran binding', () => {
    const keys = run([
      {
        bindings: [bind('off', { keys: ['k:up'], when: ['on'] }), bind('hold', { keys: ['k', 'k:up'] })],
        scope: 'app',
      },
    ])
    keys.tap('k')
    expect(keys.ran).toEqual(['hold:press', 'hold:up'])
  })

  test('keeps the ran bindings through repeats', () => {
    const keys = run([{ bindings: [bind('k', { keys: ['k', 'k:up'], when: ['on'] })], scope: 'app' }])
    keys.down('k', { where: ON })
    keys.down('k', { repeat: true })
    keys.up('k')
    expect(keys.ran).toEqual(['k:press', 'k:up'])
  })

  test('skips releases where text is typed, except for ran presses', () => {
    const keys = run([
      { bindings: [bind('plain', { keys: ['j:up'] }), bind('k', { keys: ['k', 'k:up'], typing: true })], scope: 'app' },
    ])
    keys.tap('j', { where: FIELD })
    keys.tap('k', { where: FIELD })
    expect(keys.ran).toEqual(['k:press', 'k:up'])
  })

  test('skips releases inside an overlay, except for ran presses', () => {
    const keys = run([{ bindings: [bind('j', { keys: ['j:up'] }), bind('k', { keys: ['k', 'k:up'] })], scope: 'app' }])
    keys.down('j')
    keys.down('k')
    const overlay = { path: [scope('dialog', { modal: true }), scope('app')], text: false }
    keys.up('j', { where: overlay })
    keys.up('k', { where: overlay })
    expect(keys.ran).toEqual(['k:press', 'k:up'])
  })

  test('releases every key down when the keyboard is lost', () => {
    const keys = run([{ bindings: [bind('k', { keys: ['k', 'k:up'] })], scope: 'app' }])
    keys.down('k')
    const effects = keys.send({ now: 0, type: 'keyboardLost' })
    keys.up('k')
    expect([keys.ran, consumed(effects)]).toEqual([['k:press', 'k:up'], false])
  })
})

describe('holds', () => {
  test('runs a hold binding once held long enough, asking for the time', () => {
    const keys = run([{ bindings: [bind('charge', { keys: ['k:hold'] })], scope: 'app' }], {
      timing: { holdDelay: 30 },
    })
    expect(keys.down('k')).toEqual([{ at: 30, type: 'setTimer' }])
    keys.wait(29)
    expect(keys.ran).toEqual([])
    keys.wait(1)
    expect(keys.ran).toEqual(['charge:hold'])
    keys.up('k')
    expect(keys.ran).toEqual(['charge:hold'])
  })

  test('treats a key released early as a tap', () => {
    const keys = run(
      [{ bindings: [bind('hold', { keys: ['k:hold'] }), bind('tap', { keys: ['k:tap'] })], scope: 'app' }],
      {
        timing: { holdDelay: 30 },
      },
    )
    keys.tap('k')
    keys.wait(60)
    expect(keys.ran).toEqual(['tap:tap'])
    keys.down('k')
    keys.wait(60)
    keys.up('k')
    expect(keys.ran).toEqual(['tap:tap', 'hold:hold'])
  })

  test('runs a hold that is due before the input that comes after it, even with its timer late', () => {
    const keys = run(
      [{ bindings: [bind('hold', { keys: ['k:hold'] }), bind('tap', { keys: ['k:tap'] })], scope: 'app' }],
      {
        timing: { holdDelay: 30 },
      },
    )
    keys.down('k')
    keys.send({
      alt: false,
      code: 'KeyK',
      ctrl: false,
      key: 'k',
      meta: false,
      now: 45,
      repeat: false,
      shift: false,
      type: 'keyUp',
    })
    expect(keys.ran).toEqual(['hold:hold'])
  })

  test('holds a hold binding until key up', () => {
    const keys = run([{ bindings: [bind('charge', { keys: ['k:hold'] })], scope: 'app' }], {
      timing: { holdDelay: 30 },
    })
    keys.down('k')
    keys.wait(30)
    expect(bindings.held(keys.state(), 'app', 'charge')).toBe(true)
    keys.up('k')
    expect(bindings.held(keys.state(), 'app', 'charge')).toBe(false)
  })

  test('gives a ran hold its release despite its conditions', () => {
    const keys = run([{ bindings: [bind('charge', { keys: ['k:hold', 'k:up'], when: ['on'] })], scope: 'app' }], {
      timing: { holdDelay: 30 },
    })
    keys.down('k', { where: ON })
    keys.wait(30)
    keys.up('k')
    expect(keys.ran).toEqual(['charge:hold', 'charge:up'])
  })

  test('times only presses that have a hold or a tap', () => {
    const keys = run([{ bindings: [bind('k', { keys: ['k'] })], scope: 'app' }])
    expect(keys.down('k').some((effect) => effect.type === 'setTimer')).toBe(false)
  })
})

describe('sequences', () => {
  test('runs on the last step, taking the earlier ones', () => {
    const keys = run([{ bindings: [bind('inbox', { keys: ['g i'] })], scope: 'app' }])
    expect(consumed(keys.tap('g'))).toBe(true)
    expect(keys.ran).toEqual([])
    keys.tap('i')
    keys.tap('i')
    expect(keys.ran).toEqual(['inbox:press'])
  })

  test('takes modifier steps and double taps', () => {
    const keys = run([
      { bindings: [bind('save', { keys: ['ctrl+k ctrl+s'] }), bind('twice', { keys: ['j j'] })], scope: 'app' },
    ])
    keys.tap('k', { ctrl: true })
    keys.tap('s', { ctrl: true })
    keys.tap('j')
    keys.tap('j')
    expect(keys.ran).toEqual(['save:press', 'twice:press'])
  })

  test('lets an off-sequence press run on its own', () => {
    const keys = run([{ bindings: [bind('inbox', { keys: ['g i'] }), bind('other', { keys: ['x'] })], scope: 'app' }])
    keys.tap('g')
    keys.tap('x')
    keys.tap('i')
    expect(keys.ran).toEqual(['other:press'])
  })

  test('needs the next step within the timeout', () => {
    const keys = run([{ bindings: [bind('inbox', { keys: ['g i'] })], scope: 'app' }], {
      timing: { sequenceTimeout: 20 },
    })
    keys.tap('g')
    expect(bindings.pendingSequence(keys.state(), keys.now())).toBe('g')
    keys.wait(40)
    expect(bindings.pendingSequence(keys.state(), keys.now())).toBe('')
    keys.tap('i')
    expect(keys.ran).toEqual([])
  })

  test('continues through Shift between steps', () => {
    const keys = run([{ bindings: [bind('end', { keys: ['g shift+g'] })], scope: 'app' }])
    keys.tap('g')
    keys.down('Shift', { code: 'ShiftLeft', shift: true })
    keys.tap('G', { code: 'KeyG', shift: true })
    expect(keys.ran).toEqual(['end:press'])
  })

  test('skips the first step while it does not apply', () => {
    const keys = run([{ bindings: [bind('inbox', { keys: ['g i'], when: ['on'] })], scope: 'app' }])
    expect(consumed(keys.tap('g'))).toBe(false)
  })

  test('leaves a last step that does not apply to its key', () => {
    const keys = run([
      { bindings: [bind('inbox', { keys: ['g i'], when: ['on'] }), bind('own', { keys: ['i'] })], scope: 'app' },
    ])
    keys.tap('g', { where: ON })
    keys.tap('i')
    expect(keys.ran).toEqual(['own:press'])
  })

  test("swallows a step's auto-repeat", () => {
    const keys = run([{ bindings: [bind('inbox', { keys: ['g i'] })], scope: 'app' }])
    keys.down('g')
    expect(consumed(keys.down('g', { repeat: true }))).toBe(true)
  })

  test('leaves out conflicting or unsupported sequences, saying why', () => {
    const keys = run([
      {
        bindings: [
          bind('g', { keys: ['g'] }),
          bind('gi', { keys: ['g i'] }),
          bind('up', { keys: ['g i:up'] }),
          bind('loose', { anyModifiers: true, keys: ['g o'] }),
        ],
        scope: 'app',
      },
    ])
    expect(
      ['g', 'gi', 'up', 'loose'].map((id) => bindings.errors(keys.state(), 'app', id).map((error) => error.error)),
    ).toEqual([
      [],
      ['"g" is both a binding and the start of a sequence'],
      [`"g i:up": a sequence can't end in ":up"`],
      [`"g o" is a sequence, which can't match any modifiers`],
    ])
    keys.tap('g')
    expect(keys.ran).toEqual(['g:press'])
  })
})

describe('the overlay rule', () => {
  const tables = [
    { bindings: [bind('save', { keys: ['ctrl+s'] })], scope: 'app' },
    { bindings: [bind('next', { keys: ['ArrowDown'] })], scope: 'menu' },
    { bindings: [bind('previous', { keys: ['ArrowUp'] })], scope: 'item' },
  ]

  test('keeps bindings outside an open modal popup from running', () => {
    const keys = run(tables)
    const inside = { path: [scope('menu', { modal: true }), scope('app')], text: false }
    keys.tap('s', { ctrl: true, where: inside })
    expect(keys.ran).toEqual([])
    keys.tap('s', { ctrl: true, where: { path: [scope('menu'), scope('app')], text: false } })
    expect(keys.ran).toEqual(['save:press'])
  })

  test('runs bindings on the popup and inside it', () => {
    const keys = run(tables)
    const inner = { path: [scope('item'), scope('menu', { modal: true }), scope('app')], text: false }
    keys.tap('ArrowDown', { code: 'ArrowDown', where: inner })
    keys.tap('ArrowUp', { code: 'ArrowUp', where: inner })
    keys.tap('s', { ctrl: true, where: inner })
    expect(keys.ran).toEqual(['next:press', 'previous:press'])
  })

  test('holds gamepads to the same rule, from where focus is', () => {
    const keys = run([{ bindings: [bind('jump', { pad: ['south'] })], scope: 'app' }])
    const press = /** @type {const} */ ({ button: 0, now: 0, pad: 0, pressed: true, type: 'padButton' })
    keys.send(press, { path: [scope('dialog', { modal: true }), scope('app')], text: false })
    keys.send({ ...press, pressed: false })
    keys.send(press)
    expect(keys.ran).toEqual(['jump:press'])
  })

  test('runs the innermost scope first', () => {
    const keys = run([
      { bindings: [bind('outer', { keys: ['k'] })], scope: 'app' },
      { bindings: [bind('inner', { keys: ['k'] })], scope: 'list' },
    ])
    keys.tap('k', { where: { path: [scope('list'), scope('app')], text: false } })
    keys.tap('k')
    expect(keys.ran).toEqual(['inner:press', 'outer:press'])
  })

  test("reads each binding's conditions in its own scope", () => {
    const keys = run([
      { bindings: [bind('outer', { keys: ['k'], when: ['on'] })], scope: 'app' },
      { bindings: [bind('inner', { keys: ['k'], when: ['on'] })], scope: 'list' },
    ])
    keys.tap('k', { where: { path: [scope('list'), scope('app', { conditions: ['on'] })], text: false } })
    expect(keys.ran).toEqual(['outer:press'])
  })
})

describe('typing (the printable key)', () => {
  test('gets typed keys after bound ones', () => {
    const keys = run(
      [{ bindings: [bind('type', { keys: ['printable'] }), bind('x', { keys: ['x'] })], scope: 'app' }],
      {
        syntax: { printable: true },
      },
    )
    keys.tap('a')
    keys.tap('A', { code: 'KeyA', shift: true })
    keys.tap('x')
    keys.tap('b', { ctrl: true })
    expect(keys.ran).toEqual(['type:press', 'type:press', 'x:press'])
  })

  test('takes Space once typing has started', () => {
    const keys = run(
      [
        {
          bindings: [bind('select', { keys: ['space'], unless: ['typing'] }), bind('type', { keys: ['printable'] })],
          scope: 'app',
        },
      ],
      { syntax: { printable: true } },
    )
    const typing = { path: [scope('app', { conditions: ['typing'] })], text: false }
    keys.tap(' ', { code: 'Space' })
    keys.tap('f')
    expect(consumed(keys.tap(' ', { code: 'Space', where: typing }))).toBe(true)
    expect(keys.ran).toEqual(['select:press', 'type:press', 'type:press'])
  })
})

describe('the mouse and the wheel', () => {
  test('runs button bindings with their modifiers, and releases', () => {
    const keys = run([
      {
        bindings: [bind('pan', { mouse: ['MiddleClick', 'middle:up'] }), bind('open', { mouse: ['$mod+Click'] })],
        scope: 'app',
      },
    ])
    keys.send(pointer({ button: 1, phase: 'down' }))
    keys.send(pointer({ button: 1, phase: 'up' }))
    keys.send(pointer({ phase: 'down' }))
    keys.send(pointer({ phase: 'up' }))
    keys.send(pointer({ ctrl: true, phase: 'down' }))
    expect(keys.ran).toEqual(['pan:press', 'pan:up', 'open:press'])
  })

  test('a touch presses as Touch and then as Click: a long press runs Touch:hold alone, and its release nothing after it', () => {
    const keys = run(
      [
        {
          bindings: [bind('select', { mouse: ['Touch:hold'] }), bind('pick', { mouse: ['Click:up'] })],
          scope: 'app',
        },
      ],
      { timing: { holdDelay: 30 } },
    )
    keys.send(pointer({ kind: 'touch', phase: 'down' }))
    keys.send(pointer({ kind: 'touch', now: 10, phase: 'up' }))
    expect(keys.ran).toEqual(['pick:up'])
    keys.send(pointer({ kind: 'touch', now: 20, phase: 'down' }))
    keys.wait(60)
    keys.send(pointer({ kind: 'touch', now: 70, phase: 'up' }))
    expect(keys.ran).toEqual(['pick:up', 'select:hold'])
    keys.send(pointer({ now: 80, phase: 'down' }))
    keys.wait(200)
    keys.send(pointer({ now: 200, phase: 'up' }))
    expect(keys.ran).toEqual(['pick:up', 'select:hold', 'pick:up'])
  })

  test('ends every press of a pointer it loses', () => {
    const keys = run([{ bindings: [bind('pan', { mouse: ['middle', 'middle:up'] })], scope: 'app' }])
    keys.send(pointer({ button: 1, phase: 'down' }))
    keys.send(pointer({ button: -1, phase: 'lost' }))
    expect(keys.ran).toEqual(['pan:press', 'pan:up'])
  })

  test('steps by the wheel, holding the platform still through a bound gesture', () => {
    const keys = run([{ bindings: [bind('zoom', { mouse: ['ScrollUp'] })], scope: 'app' }], {
      timing: { wheelStep: 50 },
    })
    expect(consumed(keys.send(wheel(-30, 0)))).toBe(true)
    expect(keys.ran).toEqual([])
    keys.send(wheel(-30, 10))
    expect(keys.ran).toEqual(['zoom:press'])
    expect(keys.send(wheel(30, 20))).toEqual([])
  })

  test('starts a gesture again after a pause', () => {
    const keys = run([{ bindings: [bind('zoom', { mouse: ['ScrollUp'] })], scope: 'app' }], {
      timing: { wheelIdle: 200, wheelStep: 50 },
    })
    keys.send(wheel(-30, 0))
    keys.send(wheel(-30, 300))
    expect(keys.ran).toEqual([])
    keys.send(wheel(-30, 400))
    expect(keys.ran).toEqual(['zoom:press'])
  })

  test('leaves the wheel to the platform where no binding applies', () => {
    const keys = run([{ bindings: [bind('zoom', { mouse: ['ScrollUp'], when: ['on'] })], scope: 'app' }])
    expect(keys.send(wheel(-60, 0))).toEqual([])
    expect(consumed(keys.send(wheel(-60, 0), ON))).toBe(true)
  })
})

describe('gamepad buttons', () => {
  test('runs a button by any of its names, and its release', () => {
    const keys = run([{ bindings: [bind('jump', { pad: ['south', 'a:up'] })], scope: 'app' }])
    keys.send({ button: 0, now: 0, pad: 0, pressed: true, type: 'padButton' })
    keys.send({ button: 0, now: 0, pad: 0, pressed: false, type: 'padButton' })
    keys.send({ button: 99, now: 0, pad: 0, pressed: true, type: 'padButton' })
    expect(keys.ran).toEqual(['jump:press', 'jump:up'])
  })
})

describe('tables', () => {
  test('leave out what does not parse, saying why', () => {
    const keys = run([
      {
        bindings: [
          bind('bad', { keys: ['$mod+banana', '$mod', 'a+b', ':up', 'ctrl+:up'], mouse: ['wheel'], pad: ['z'] }),
        ],
        scope: 'app',
      },
    ])
    expect(bindings.errors(keys.state(), 'app', 'bad').map((error) => error.error)).toEqual([
      'Unknown key "banana" in binding "$mod+banana"',
      'Key binding has no key (only modifiers): "$mod"',
      'Key binding has multiple keys: "a+b" (got: a, b)',
      'Invalid key binding: an empty string',
      'Key binding has no key (only modifiers): "ctrl+"',
      'Unknown mouse button "wheel" in binding "wheel". Valid: Click, RightClick, MiddleClick, BackClick, ForwardClick, Touch, ScrollUp, ScrollDown, ScrollLeft, ScrollRight',
      'Unknown gamepad button "z" in binding "z". Valid: a, b, x, y, lb, rb, lt, rt, back, start, ls, rs, up, down, left, right, home',
    ])
  })

  test('change while presses are down, which keep what they took', () => {
    const keys = run([{ bindings: [bind('next', { keys: ['ArrowDown', 'ArrowDown:up'] })], scope: 'list' }])
    const list = { path: [scope('list'), scope('app')], text: false }
    keys.down('ArrowDown', { code: 'ArrowDown', where: list })
    keys.tables([{ bindings: [bind('next', { keys: ['j', 'ArrowDown:up'] })], scope: 'list' }])
    keys.up('ArrowDown', { code: 'ArrowDown', where: list })
    keys.tap('j', { where: list })
    expect(keys.ran).toEqual(['next:press', 'next:up', 'next:press'])
  })
})

describe('bindings is pure (C2)', () => {
  test('step and readers', () => {
    const tables = [
      {
        bindings: [
          bind('k', { keys: ['k', 'k:up'] }),
          bind('hold', { keys: ['j:hold', 'j:tap'], when: ['on'] }),
          bind('seq', { keys: ['g i'] }),
          bind('click', { mouse: ['click', 'ScrollUp'] }),
          bind('pad', { pad: ['a'] }),
        ],
        scope: 'app',
      },
    ]
    /** @type {readonly Where[]} */
    const places = [APP, ON, FIELD, { path: [scope('pop', { modal: true }), scope('app')], text: false }]
    checkPure(
      bindings,
      () => bindings.init({ ...defaultTiming, syntax: SYNTAX, tables }),
      (draw, state) => {
        const now = (state.timer ?? 0) + below(draw, 700)
        const keyInput = {
          alt: false,
          code: '',
          ctrl: draw() < 0.2,
          key: pick(draw, ['k', 'j', 'g', 'i', 'Shift']),
          meta: false,
          now,
          repeat: draw() < 0.2,
          shift: false,
          type: pick(draw, /** @type {const} */ (['keyDown', 'keyUp'])),
        }
        /** @type {readonly import('../src/bindings.js').BindingsInput<string>[]} */
        const inputs = [
          { input: keyInput, type: 'input', where: pick(draw, places) },
          {
            input: pointer({ button: below(draw, 3), now, phase: pick(draw, ['down', 'up', 'lost']) }),
            type: 'input',
            where: APP,
          },
          { input: wheel(-below(draw, 80), now), type: 'input', where: pick(draw, places) },
          {
            input: { button: below(draw, 3), now, pad: 0, pressed: draw() < 0.5, type: 'padButton' },
            type: 'input',
            where: APP,
          },
          { now, type: 'time' },
          { input: { now, type: 'keyboardLost' }, type: 'input', where: APP },
        ]
        return pick(draw, inputs)
      },
      (state) => ({
        errors: bindings.errors(state, 'app', 'seq'),
        held: bindings.held(state, 'app', 'k'),
        pending: bindings.pendingSequence(state, 0),
      }),
      { inputs: 60, runs: 40 },
    )
  })
})
