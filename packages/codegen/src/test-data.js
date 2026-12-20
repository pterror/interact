/**
 * Plain data for the equivalence tests, as JavaScript and Lua both write it: one serialization the two agree on, inputs
 * written as Lua, and seeded choices, the same in any engine.
 *
 * The serialization identifies what Lua can't tell apart and JavaScript's plain data never relies on: a null field
 * and an absent one (records have every field their type has), and an empty array and an empty record.
 */

/**
 * Numbers 1 to 2^31 - 2, the same in any engine: every product stays below 2^53
 * @param {number} seed - The seed, 1 to 2^31 - 2
 * @returns {() => number} The next number
 */
function rng(seed) {
  let at = seed
  return () => {
    at = (at * 16_807) % 2_147_483_647
    return at
  }
}

/**
 * Choices from a generator
 * @typedef {Readonly<{
 *   int: (below: number) => number,
 *   chance: (percent: number) => boolean,
 *   pick: <T>(list: readonly T[]) => T,
 * }>} Random
 */

/**
 * Choices from a seed
 * @param {number} seed - The seed
 * @returns {Random} The choices
 */
function random(seed) {
  const next = rng(seed)
  /**
   * @param {number} below - The bound
   * @returns {number} 0 to `below - 1`
   */
  const int = (below) => next() % below
  return {
    chance: (percent) => int(100) < percent,
    int,
    pick: (list) => {
      const one = list[int(list.length)]
      if (one === undefined) {
        throw new Error('pick from nothing')
      }
      return one
    },
  }
}

/**
 * A number as both serializations write it: an integer in decimal, any other double by its bits
 * @param {number} value - The number
 * @returns {string} Its text
 */
function numberText(value) {
  if (Number.isNaN(value)) {
    return 'nan'
  }
  if (!Number.isFinite(value)) {
    return value > 0 ? 'inf' : '-inf'
  }
  if (Object.is(value, -0)) {
    return '-0'
  }
  if (Number.isInteger(value) && Math.abs(value) < 2 ** 53) {
    return String(value)
  }
  const view = new DataView(new ArrayBuffer(8))
  view.setFloat64(0, value)
  return `f:${view.getBigUint64(0).toString(16).padStart(16, '0')}`
}

/**
 * Plain data, serialized: the one text JavaScript and Lua agree on
 * @param {unknown} value - The value
 * @returns {string} Its text
 */
function canon(value) {
  if (value === null || value === undefined) {
    return 'null'
  }
  if (typeof value === 'boolean') {
    return String(value)
  }
  if (typeof value === 'number') {
    return numberText(value)
  }
  if (typeof value === 'string') {
    return quoteText(value)
  }
  if (Array.isArray(value)) {
    return value.length === 0 ? '{}' : `[${value.map((item) => canon(item)).join(',')}]`
  }
  if (isRecord(value)) {
    const fields = Object.entries(value)
      .filter(([, field]) => field !== null && field !== undefined)
      .toSorted(([a], [b]) => (a < b ? -1 : 1))
    return `{${fields.map(([name, field]) => `${quoteText(name)}:${canon(field)}`).join(',')}}`
  }
  throw new TypeError(`Not plain data: ${typeof value}`)
}

/**
 * A string as the serialization writes it: `\` and `"` escaped, a control character as `\code;`
 * @param {string} text - The string
 * @returns {string} It, quoted
 */
function quoteText(text) {
  let out = '"'
  for (const char of text) {
    const code = char.codePointAt(0) ?? 0
    out += char === '\\' || char === '"' ? `\\${char}` : code < 32 ? `\\${String(code)};` : char
  }
  return `${out}"`
}

/**
 * Plain data as a Lua expression, its strings' bytes UTF-8
 * @param {unknown} value - The value
 * @returns {string} The Lua source
 */
function toLua(value) {
  if (value === null || value === undefined) {
    return 'nil'
  }
  if (typeof value === 'boolean') {
    return String(value)
  }
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) {
      throw new TypeError(`Inputs hold finite numbers: ${String(value)}`)
    }
    return Object.is(value, -0) ? '-0.0' : String(value)
  }
  if (typeof value === 'string') {
    const bytes = [...new TextEncoder().encode(value)]
    return `"${bytes.map((byte) => (byte >= 32 && byte < 127 && byte !== 34 && byte !== 92 ? String.fromCodePoint(byte) : `\\${String(byte).padStart(3, '0')}`)).join('')}"`
  }
  if (Array.isArray(value)) {
    if (value.some((item) => item === null || item === undefined)) {
      throw new TypeError('An array of inputs holds null')
    }
    return `{${value.map((item) => toLua(item)).join(',')}}`
  }
  if (isRecord(value)) {
    const fields = Object.entries(value).filter(([, field]) => field !== null && field !== undefined)
    return `{${fields.map(([name, field]) => `[${toLua(name)}]=${toLua(field)}`).join(',')}}`
  }
  throw new TypeError(`Not plain data: ${typeof value}`)
}

/**
 * @param {unknown} value - A value
 * @returns {value is Readonly<Record<string, unknown>>} Whether it is a record
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/** `canon` written in Lua: `canon(value)` serializes plain data as the JavaScript one does */
const LUA_CANON = String.raw`
local ffi = require("ffi")
local bits = ffi.new("union { double d; uint64_t u; }")

local function number_text(n)
  if n ~= n then return "nan" end
  if n == math.huge then return "inf" end
  if n == -math.huge then return "-inf" end
  if n == 0 and 1 / n < 0 then return "-0" end
  if n == math.floor(n) and math.abs(n) < 2 ^ 53 then return string.format("%d", n) end
  bits.d = n
  return "f:" .. string.format("%016x", bits.u)
end

local function quote(s)
  return '"' .. s:gsub('[\\"%c]', function(c)
    if c == "\\" or c == '"' then return "\\" .. c end
    return "\\" .. tostring(c:byte()) .. ";"
  end) .. '"'
end

local canon
function canon(v)
  local t = type(v)
  if v == nil then return "null" end
  if t == "boolean" then return tostring(v) end
  if t == "number" then return number_text(v) end
  if t == "string" then return quote(v) end
  if t ~= "table" then error("not plain data: " .. t) end
  local count = 0
  for _, field in pairs(v) do
    if getmetatable(field) ~= "null" then count = count + 1 end
  end
  if count == 0 then return "{}" end
  if v[1] ~= nil and count == #v then
    local parts = {}
    for i = 1, #v do parts[i] = canon(v[i]) end
    return "[" .. table.concat(parts, ",") .. "]"
  end
  local keys = {}
  for k, field in pairs(v) do
    if type(k) ~= "string" then error("a record's key is not a string: " .. tostring(k)) end
    if getmetatable(field) ~= "null" then keys[#keys + 1] = k end
  end
  table.sort(keys)
  local parts = {}
  for i = 1, #keys do parts[i] = quote(keys[i]) .. ":" .. canon(v[keys[i]]) end
  return "{" .. table.concat(parts, ",") .. "}"
end
`

export { canon, LUA_CANON, random, toLua }
