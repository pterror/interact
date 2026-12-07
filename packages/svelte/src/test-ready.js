/**
 * Compiles the package's ready components with the Svelte the tests run on, for tests: each `.svelte` file in the
 * syntax that Svelte reads (runes for Svelte 5, the legacy syntax under `legacy/` for Svelte 4) into JavaScript, beside
 * a copy of the package's modules, under node_modules (so the compiled files import what the package does)
 */

// oxlint-disable-next-line import/no-namespace -- compileModule is Svelte 5's: a named import of it fails to link on Svelte 4
import * as compiler from 'svelte/compiler'

const { compile, VERSION } = compiler

const SRC = new URL('.', import.meta.url).pathname
const MAJOR = Number(VERSION.split('.')[0])

/** Props as Svelte 5 state the props of a component mounted by a test read, so that setting them updates it */
const PROPS_MODULE = `export function reactive(initial) {
  let props = $state.raw(initial)
  return {
    get props() {
      return props
    },
    set: (next) => {
      props = next
    },
  }
}
`

/**
 * Compiles the components for a target, into a directory of their own
 * @param {'client' | 'server'} target - Where the components run
 * @returns {Promise<string>} The directory, holding the package's src as compiled
 */
async function compiled(target) {
  const out = `${SRC}../node_modules/.ready/${target}`
  await Bun.$`rm -rf ${out} && mkdir -p ${out}`.quiet()
  const files = await Array.fromAsync(new Bun.Glob('**/*.{js,svelte}').scan({ cwd: SRC }))
  await Promise.all(
    files
      .filter(
        (file) =>
          !file.includes('widgets/') &&
          !file.endsWith('.test.js') &&
          (!file.endsWith('.svelte') || file.startsWith('legacy/') === MAJOR < 5),
      )
      .map(async (file) => {
        const text = await Bun.file(`${SRC}${file}`).text()
        /** @type {Readonly<Record<string, unknown>>} */
        const legacy = MAJOR >= 5 ? {} : { generate: target === 'server' ? 'ssr' : 'dom', hydratable: true }
        const code = file.endsWith('.svelte')
          ? compile(text, { filename: file, generate: target, ...legacy }).js.code
          : text
        const rewritten = code.replaceAll(
          /(?<from>from\s+['"][^'"]+)\.svelte(?<quote>['"])/gu,
          '$<from>.svelte.js$<quote>',
        )
        await Bun.write(`${out}/${file}${file.endsWith('.svelte') ? '.js' : ''}`, rewritten)
      }),
  )
  if (MAJOR >= 5 && 'compileModule' in compiler && typeof compiler.compileModule === 'function') {
    const state = compiler.compileModule(PROPS_MODULE, { filename: 'test-props.svelte.js', generate: target })
    await Bun.write(`${out}/test-props.svelte.js`, state.js.code)
  }
  return out
}

/**
 * A compiled module's exports
 * @param {string} path - The module
 * @returns {Promise<Readonly<Record<string, unknown>>>} Its exports
 */
async function load(path) {
  /** @type {unknown} */
  const loaded = await import(path)
  if (typeof loaded !== 'object' || loaded === null) {
    throw new TypeError(`${path} is not a module`)
  }
  return Object.fromEntries(Object.entries(loaded))
}

export { MAJOR, compiled, load }
