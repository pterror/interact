/**
 * Modules for the generator's tests, not library modules: what the packages' modules don't use (a `let` changed in a
 * loop, bitwise operators over any number, records a state owns nested in it and changed by spreads, a test over the
 * effects a call made, `??` over a result or `null`, `includes` over a slice, an `init` taking nothing, the length of a call's
 * effects, a step's result held whole, a dictionary with one key set, in place and copied, a call reading a record whole after a field of it is changed in place, its values `null` too,
 * `Math.round` of halves either side of 0, calls behind guards read after a change, and an input kept and handed on
 * changed)
 */

/** @typedef {number} i32 */

/**
 * @template S, E
 * @typedef {readonly [S, readonly E[]]} Result
 */

/** @typedef {Readonly<{ tops: readonly i32[], count: i32, dragged: i32, target: i32, after: boolean }>} SearchState */
/** @typedef {Readonly<{ type: 'move', y: number }>} SearchInput */
/** @typedef {Readonly<{ type: 'show', target: number, after: boolean }>} Show */

/** @type {readonly Show[]} */
const NO_SHOW = []

/**
 * The row under a pixel, by binary search over the rows' tops
 * @param {SearchState} state - The rows
 * @param {SearchInput} input - The pixel
 * @returns {Result<SearchState, Show>} The state; a show when the row or side changed
 */
function searchStep(state, input) {
  const { tops } = state
  const { y } = input
  /** @type {i32} */
  let target = -1
  let after = false
  if (y >= 0 && y < (tops[state.count] ?? 0)) {
    /** @type {i32} */
    let low = 0
    /** @type {i32} */
    let high = (state.count - 1) | 0
    while (low < high) {
      const middle = (low + high + 1) >> 1
      if ((tops[middle] ?? 0) <= y) {
        low = middle
      } else {
        high = (middle - 1) | 0
      }
    }
    if (low !== state.dragged) {
      target = low
      after = y > ((tops[low] ?? 0) + (tops[low + 1] ?? 0)) / 2
    }
  }
  const changed = target !== state.target || after !== state.after
  return [{ ...state, after, target }, changed ? [{ after, target, type: 'show' }] : NO_SHOW]
}

/**
 * The rows' first state
 * @param {Readonly<{ tops: readonly i32[], dragged: i32 }>} params - The rows' tops, and the row dragged
 * @returns {Result<SearchState, Show>} The state
 */
function searchInit(params) {
  return [
    { after: false, count: (params.tops.length - 1) | 0, dragged: params.dragged, target: -1, tops: params.tops },
    NO_SHOW,
  ]
}

const search = { init: searchInit, step: searchStep }

/** @typedef {Readonly<{ total: number }>} BitsState */
/** @typedef {Readonly<{ type: 'mix', a: number, b: number }>} BitsInput */
/** @typedef {Readonly<{ type: 'mixed', values: readonly number[] }>} Mixed */

/**
 * Every bitwise operator over two numbers, whatever they are
 * @param {BitsState} state - The running total
 * @param {BitsInput} input - The numbers
 * @returns {Result<BitsState, Mixed>} The total; the values made
 */
function bitsStep(state, input) {
  const { a, b } = input
  const values = [
    a >> 1,
    a >> b,
    a << 3,
    a << b,
    a >>> 2,
    a >>> b,
    a & b,
    a | b,
    a ^ b,
    (a + b) | 0,
    -a >> 31,
    Math.round(a / 4),
    Math.round(-b / 2),
  ]
  let total = state.total
  let at = 0
  while (at < values.length) {
    total = (total + (values[at] ?? 0)) % 1_000_003
    at += 1
  }
  return [{ total }, [{ type: 'mixed', values }]]
}

/**
 * The total's first state
 * @param {Readonly<{ total: number }>} params - The total to start from
 * @returns {Result<BitsState, Mixed>} The state
 */
function bitsInit(params) {
  return [{ total: params.total }, []]
}

const bits = { init: bitsInit, step: bitsStep }

/** @typedef {Readonly<{ x: number, y: number }>} Point */
/** @typedef {Readonly<{ at: Point, last: Point, kept: Point, moves: number }>} NestState */
/** @typedef {Readonly<{ type: 'move', x: number, y: number, keep: boolean, reset: boolean }>} NestInput */
/** @typedef {Readonly<{ type: 'kept', point: Point }>} Kept */

/** @type {Point} */
const ORIGIN = { x: 0, y: 0 }

/**
 * Records a state owns, changed by spreads: at and last only read, kept also handed out in an effect
 * @param {NestState} state - The points
 * @param {NestInput} input - The move
 * @returns {Result<NestState, Kept>} The points; the kept one, when kept
 */
function nestStep(state, input) {
  if (input.reset) {
    return [{ ...state, at: ORIGIN, last: { ...state.at } }, []]
  }
  const { at } = state
  const moved = { ...state, at: { ...at, x: at.x + input.x }, last: { ...state.last, y: at.y } }
  const next = { ...moved, at: { ...moved.at, y: moved.at.y + input.y }, moves: state.moves + 1 }
  if (input.keep) {
    return [{ ...next, kept: { ...next.at } }, [{ point: next.kept, type: 'kept' }]]
  }
  return [{ ...next, kept: { ...next.kept, x: next.kept.x + 1 } }, []]
}

/**
 * The points' first state
 * @param {Readonly<{ moves: number }>} params - The moves to count from
 * @returns {Result<NestState, Kept>} The state
 */
function nestInit(params) {
  return [{ at: ORIGIN, kept: { x: 0, y: 0 }, last: ORIGIN, moves: params.moves }, []]
}

const nest = { init: nestInit, step: nestStep }

/** @typedef {Readonly<{ v: number }>} Counter */
/** @typedef {Readonly<{ counter: Counter, label: string }>} StaleState */
/** @typedef {Readonly<{ type: 'bump', relabel: boolean, held: boolean }>} StaleInput */
/** @typedef {Readonly<{ type: 'bumped', was: number, now: number }>} Bumped */

/**
 * @param {Counter} counter - A counter
 * @returns {Counter} It one up
 */
function bumped(counter) {
  return { ...counter, v: counter.v + 1 }
}

/**
 * @param {Counter} counter - A counter
 * @returns {readonly number[]} Its number, alone
 */
function numbersOf(counter) {
  return [counter.v]
}

/**
 * @param {StaleState} state - The state
 * @returns {number} Its counter's number, read through a call, as a reader of another module's state reads it
 */
function counterOf(state) {
  const [v = 0] = numbersOf(state.counter)
  return v
}

/**
 * @param {StaleState} state - The state
 * @param {boolean} relabel - Whether its label is made anew
 * @returns {StaleState} The state, a new one where relabeled
 */
function relabeled(state, relabel) {
  return relabel ? { ...state, label: `${state.label}!` } : state
}

/**
 * @param {StaleState} state - The state
 * @param {number} v - A number
 * @returns {StaleState} The state, labeled where its counter's number isn't the one given
 */
function labeledUnless(state, v) {
  return v === state.counter.v ? state : { ...state, label: 'moved' }
}

/**
 * A field the state owns changed in place by a call, the state read whole by a call afterwards, inside a returned
 * effect evaluated after the state's own spread: the read moves before the first change, not only the last. Held: the
 * state handed to a call before an argument that spreads it, which the call must get unchanged
 * @param {StaleState} state - The state
 * @param {StaleInput} input - Whether the label is made anew first, and whether the state is held
 * @returns {Result<StaleState, Bumped>} The state; what the counter was and is
 */
function staleStep(state, input) {
  const after = relabeled(state, input.relabel)
  const counter = bumped(after.counter)
  if (input.held) {
    return [labeledUnless(after, counterOf({ ...after, counter })), []]
  }
  return [{ ...after, counter }, [{ now: counter.v, type: 'bumped', was: counterOf(after) }]]
}

/**
 * @param {Readonly<{ v: number }>} params - Where the counter starts
 * @returns {Result<StaleState, Bumped>} The state
 */
function staleInit(params) {
  return [{ counter: { v: params.v }, label: '' }, []]
}

const stale = { init: staleInit, step: staleStep }

/** @typedef {Readonly<{ n: number, evens: number }>} TallyState */
/** @typedef {Readonly<{ type: 'add', by: number }>} TallyInput */
/** @typedef {Readonly<{ type: 'even', n: number }> | Readonly<{ type: 'odd', n: number }>} Parity */

/**
 * Adds to the count, saying whether it is even or odd
 * @param {TallyState} state - The count
 * @param {number} by - What is added
 * @returns {Result<TallyState, Parity>} The count; its parity
 */
function add(state, by) {
  const n = state.n + by
  return [{ ...state, n }, n % 2 === 0 ? [{ n, type: 'even' }] : [{ n, type: 'odd' }]]
}

/**
 * A test over the effects a call made: the evens counted from them
 * @param {TallyState} state - The count
 * @param {TallyInput} input - What is added
 * @returns {Result<TallyState, Parity>} The count; its parity
 */
function tallyStep(state, input) {
  const [next, made] = add(state, input.by)
  if (made.some((effect) => effect.type === 'even')) {
    return [{ ...next, evens: next.evens + 1 }, made]
  }
  return [next, made]
}

/**
 * The count's first state
 * @param {Readonly<{ n: number }>} params - The count to start from
 * @returns {Result<TallyState, Parity>} The state
 */
function tallyInit(params) {
  return [{ evens: 0, n: params.n }, []]
}

const tally = { init: tallyInit, step: tallyStep }

/** @typedef {Readonly<{ seen: readonly i32[], from: i32, hits: number, said: number }>} RouteState */
/** @typedef {Readonly<{ type: 'see', value: i32 }> | Readonly<{ type: 'skip', by: i32 }>} RouteInput */
/**
 * @typedef {Readonly<{ type: 'hit', value: i32 }>
 *   | Readonly<{ type: 'miss', value: i32 }>
 *   | Readonly<{ type: 'moved', from: i32 }>} Heard
 */

/**
 * A value seen: a hit if it is among the values seen since `from`, a miss otherwise; nothing for a skip
 * @param {RouteState} state - What was seen
 * @param {RouteInput} input - The input
 * @returns {Result<RouteState, Heard> | null} The state and what was heard, or `null` for a skip
 */
function see(state, input) {
  if (input.type !== 'see') {
    return null
  }
  if (state.seen.slice(state.from).includes(input.value)) {
    return [{ ...state, hits: state.hits + 1 }, [{ type: 'hit', value: input.value }]]
  }
  return [{ ...state, seen: [...state.seen, input.value] }, [{ type: 'miss', value: input.value }]]
}

/**
 * Moves where hits are looked for from
 * @param {RouteState} state - What was seen
 * @param {i32} by - How far
 * @returns {Result<RouteState, Heard>} The state; where from, if it moved
 */
function skip(state, by) {
  const from = Math.max(0, Math.min(state.from + by, state.seen.length)) | 0
  return [{ ...state, from }, from === state.from ? [] : [{ from, type: 'moved' }]]
}

/**
 * A skip, counted
 * @param {RouteState} state - What was seen
 * @param {i32} by - How far
 * @returns {Result<RouteState, Heard>} The state
 */
function tallied(state, by) {
  const [next, heard] = skip(state, by)
  return [{ ...next, said: next.said + 1 }, heard]
}

/**
 * Routes an input to `see`, and when it gives nothing, to the skip
 * @param {RouteState} state - What was seen
 * @param {RouteInput} input - The input
 * @returns {Result<RouteState, Heard>} The state; what was heard
 */
function routeStep(state, input) {
  return see(state, input) ?? tallied(state, input.type === 'skip' ? input.by : 0)
}

/**
 * Nothing seen yet
 * @param {Readonly<{ seen: readonly i32[] }>} params - What was seen before
 * @returns {Result<RouteState, Heard>} The state
 */
function routeInit(params) {
  return [{ from: 0, hits: 0, said: 0, seen: params.seen }, []]
}

const route = { init: routeInit, step: routeStep }

/** @typedef {Readonly<{ n: i32, calls: i32 }>} CountState */
/** @typedef {Readonly<{ type: 'add', by: i32 }>} CountInput */
/** @typedef {Readonly<{ type: 'counted', n: i32 }>} Counted */

/**
 * Adds to the count, saying so unless it lands on a multiple of three
 * @param {CountState} state - The count
 * @param {i32} by - What is added
 * @returns {Result<CountState, Counted>} The count; what it came to
 */
function counted(state, by) {
  const n = (state.n + by) | 0
  return [{ ...state, n }, n % 3 === 0 ? [] : [{ n, type: 'counted' }]]
}

/**
 * Adds, after the effects so far
 * @param {CountState} state - The count
 * @param {i32} by - What is added
 * @param {readonly Counted[]} out - Effects so far
 * @returns {Result<CountState, Counted>} The count; what it came to
 */
function bump(state, by, out) {
  const n = (state.n + by) | 0
  return [{ ...state, n }, n % 2 === 0 ? out : [...out, { n, type: 'counted' }]]
}

/**
 * Adds twice, the result held whole
 * @param {CountState} state - The count
 * @param {i32} by - What is added
 * @param {readonly Counted[]} out - Effects so far
 * @returns {Result<CountState, Counted>} The count; what it came to
 */
function twice(state, by, out) {
  const result = bump(state, by, out)
  const [mid, made] = result
  return made.length > 2 ? result : bump(mid, made.length | 0, made)
}

/**
 * Adds by one way or another, the result held from a conditional, then once more
 * @param {CountState} state - The count
 * @param {i32} by - What is added
 * @param {readonly Counted[]} out - Effects so far
 * @returns {Result<CountState, Counted>} The count; what it came to
 */
function either(state, by, out) {
  /** @type {Counted} */
  const said = { n: by, type: 'counted' }
  const [mid, made] = by > 1 ? [state, out] : by < -1 ? [{ ...state, n: by }, [...out, said]] : bump(state, by, out)
  return bump(mid, 1, made)
}

/**
 * Adds, then as many as the first addition said, then twice more after what the second said, then either way
 * @param {CountState} state - The count
 * @param {CountInput} input - What is added
 * @returns {Result<CountState, Counted>} The count; what it came to, each time
 */
function countStep(state, input) {
  const [next, made] = counted(state, input.by)
  const result = counted(next, made.length | 0)
  const [last, more] = twice(result[0], input.by, result[1])
  const [end, most] = either(last, input.by, more)
  return [{ ...end, calls: (end.calls + 1) | 0 }, [...made, ...most]]
}

/**
 * A count from nothing: `init` takes no parameters
 * @returns {Result<CountState, Counted>} The state
 */
function countInit() {
  return [{ calls: 0, n: 0 }, []]
}

const count = { init: countInit, step: countStep }

/**
 * @typedef {Readonly<{
 *   index: Readonly<Record<string, string | null>>,
 *   before: Readonly<Record<string, string | null>>,
 *   own: Readonly<Record<string, string | null>>,
 *   log: readonly string[],
 *   sets: i32,
 * }>} KeysState
 */
/**
 * @typedef {Readonly<{ type: 'set', key: string | number, value: string }>
 *   | Readonly<{ type: 'drop', key: string | number }>
 *   | Readonly<{ type: 'keep' }>} KeysInput
 */
/** @typedef {Readonly<{ type: 'had', key: string | number, value: string }>} Had */

/**
 * The value a key holds, if it holds one other than `null`
 * @param {Readonly<Record<string, string | null>>} index - The keys
 * @param {string | number} key - A key
 * @returns {string | null} Its value
 */
function valueAt(index, key) {
  return Object.hasOwn(index, key) ? (index[key] ?? null) : null
}

/**
 * Keys set and dropped (set to `null`) in a dictionary the state owns (`own`), and in one it shares with a copy kept
 * beside it (`index`); the values set, logged, and all but the first and the `x`s kept when the keys are
 * @param {KeysState} state - The keys
 * @param {KeysInput} input - A key set or dropped, or the keys kept as they are
 * @returns {Result<KeysState, Had>} The keys; what a key held before it was set
 */
function keysStep(state, input) {
  if (input.type === 'keep') {
    return [{ ...state, before: state.index, log: state.log.filter((one, at) => at > 0 && one !== 'x') }, []]
  }
  const old = valueAt(state.index, input.key)
  const value = input.type === 'set' ? input.value : null
  const index = { ...state.index, [input.key]: value }
  return [
    {
      ...state,
      index,
      log: [...state.log, value ?? '-'],
      own: { ...state.own, [input.key]: value },
      sets: (state.sets + 1) | 0,
    },
    old === null ? [] : [{ key: input.key, type: 'had', value: old }],
  ]
}

/**
 * No keys
 * @param {Readonly<{ first: string }>} params - A key set at first, to itself
 * @returns {Result<KeysState, Had>} The state
 */
function keysInit(params) {
  return [
    {
      before: {},
      index: Object.fromEntries([[params.first, params.first]]),
      log: [],
      own: Object.fromEntries([[params.first, params.first]]),
      sets: 0,
    },
    [],
  ]
}

/**
 * @param {KeysState} state - The keys
 * @param {string | number} key - A key
 * @returns {string | null} Its value now
 */
function keyValue(state, key) {
  return valueAt(state.index, key)
}

/**
 * @param {KeysState} state - The keys
 * @param {string | number} key - A key
 * @returns {string | null} Its value in the dictionary the state owns
 */
function ownValue(state, key) {
  return valueAt(state.own, key)
}

/**
 * @param {KeysState} state - The keys
 * @param {string | number} key - A key
 * @returns {boolean} Whether the copy kept holds it, even as `null`
 */
function keptHas(state, key) {
  return Object.hasOwn(state.before, key)
}

/**
 * @param {KeysState} state - The keys
 * @returns {readonly string[]} The values logged
 */
function logged(state) {
  return state.log
}

const keys = { init: keysInit, keptHas, log: logged, own: ownValue, step: keysStep, value: keyValue }

/** @typedef {Readonly<{ x: i32 }>} Spot */
/** @typedef {Readonly<{ n: i32, at: Spot | null, marks: readonly i32[] }>} GuardState */
/** @typedef {Readonly<{ type: 'go', at: Spot | null, by: i32 }>} GuardInput */
/** @typedef {Readonly<{ type: 'marked', yes: boolean, either: boolean }>} Marked */

/**
 * @param {GuardState} state - The marks
 * @param {i32} x - A place
 * @returns {boolean} Whether it is marked
 */
function marked(state, x) {
  return state.marks.includes(x)
}

/**
 * Reads of the state behind guards after the state is changed in place: each runs only where its guard lets it, as a
 * spot read of `null` would fail
 * @param {GuardState} state - The marks, and the spot last gone to
 * @param {GuardInput} input - Where to go, and how far to count
 * @returns {Result<GuardState, Marked>} The state; whether the last spot was unmarked, and the spot gone to marked
 */
function guardStep(state, input) {
  const last = state.at
  const next = { ...state, at: input.at, n: (state.n + input.by) | 0 }
  const yes = last !== null && !marked(state, last.x)
  const gone = input.at === null ? last === null || marked(state, last.x) : marked(state, input.at.x)
  return [next, [{ either: gone, type: 'marked', yes }]]
}

/**
 * @param {Readonly<{ marks: readonly i32[] }>} params - The places marked
 * @returns {Result<GuardState, Marked>} The state
 */
function guardInit(params) {
  return [{ at: null, marks: params.marks, n: 0 }, []]
}

const guard = { init: guardInit, step: guardStep }

/** @typedef {Readonly<{ type: 'say', word: string, n: i32 }>} RelayInput */
/** @typedef {Readonly<{ heard: readonly RelayInput[], n: i32 }>} RelayState */
/** @typedef {Readonly<{ type: 'said', word: string }>} Said */

/**
 * @param {RelayState} state - What was heard
 * @param {RelayInput} input - A word
 * @returns {Result<RelayState, Said>} The count added to; the word said
 */
function spoken(state, input) {
  return [{ ...state, n: (state.n + input.n) | 0 }, [{ type: 'said', word: input.word }]]
}

/**
 * Keeps a word heard, then says it changed: a record kept whole in an array isn't changed in place afterwards
 * @param {RelayState} state - What was heard
 * @param {RelayInput} input - A word
 * @returns {Result<RelayState, Said>} The state
 */
function echoed(state, input) {
  return spoken({ ...state, heard: [...state.heard, input] }, { ...input, word: `${input.word}!` })
}

/**
 * The input kept and handed on changed (`{ ...input, word }`), straight or through a function taking it: the input is
 * the caller's, so it is copied, never changed
 * @param {RelayState} state - What was heard
 * @param {RelayInput} input - A word
 * @returns {Result<RelayState, Said>} The state; the words said
 */
function relayStep(state, input) {
  if (input.n % 2 === 0) {
    const [next, made] = echoed(state, input)
    return [next, [...made, { type: 'said', word: input.word }]]
  }
  const kept = { ...state, heard: [...state.heard, input] }
  const [next, made] = spoken(kept, { ...input, word: `${input.word}?` })
  return [next, [...made, { type: 'said', word: input.word }]]
}

/**
 * @returns {Result<RelayState, Said>} Nothing heard
 */
function relayInit() {
  return [{ heard: [], n: 0 }, []]
}

/**
 * @param {RelayState} state - What was heard
 * @returns {readonly string[]} The words heard
 */
function heardWords(state) {
  return state.heard.map((one) => one.word)
}

const relay = { heard: heardWords, init: relayInit, step: relayStep }
export { bits, count, guard, keys, nest, relay, route, search, stale, tally }
