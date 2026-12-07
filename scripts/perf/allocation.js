/**
 * Runs a listbox over C11's script between two full collections, for scripts/bench.js to count what it allocates: run
 * with `BUN_JSC_logGC=true`, JavaScriptCore logs each collection with the bytes allocated in the cycle before it
 * (`ca=…kb`), and the sum of those logged between the markers this writes to stderr is what the inputs allocated.
 *
 *   BUN_JSC_logGC=true bun allocation.js <module path> <export> <how many options> <how many inputs>
 */

import { fullGC } from 'bun:jsc'

import { call, driven, quietHost } from './measure.js'
import { workload } from './workload.js'

const [path = '', name = '', count = '0', length = '0'] = process.argv.slice(2)
/** @type {unknown} */
const loaded = await import(path)
const module = driven(typeof loaded === 'object' && loaded !== null ? Reflect.get(loaded, name) : undefined)
const script = workload(Number(count), Number(length))
const host = quietHost(module)
let state = call(module, 'init', [script.params, host])
fullGC()
console.error('BEGIN')
for (const input of script.inputs) {
  state = call(module, 'step', [state, input, host])
}
fullGC()
console.error('END')
