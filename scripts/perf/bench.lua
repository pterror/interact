-- The performance checks under LuaJIT: measure.js's measurements of a widget (generated, or its handwritten reference)
-- over a script written as data by scripts/bench.js. The options' names are made and indexed here, as workload.js makes
-- and indexes them, so that a script over a million options needn't be written out: the script's file gives the
-- number of options, the names' seed, and a function that makes the script from the options indexed, which its
-- parameters and inputs refer to.
--
-- luajit bench.lua <script.lua> <runs> <warmup> (<dir> <module> <export>)...
-- prints one line per measurement: "<what>\t<listbox, from 1>\t<value>"; times in milliseconds, sizes in bytes.

local ffi = require("ffi")
ffi.cdef([[
  typedef struct { long tv_sec; long tv_nsec; } timespec;
  int clock_gettime(int clock, timespec *time);
]])
local MONOTONIC = 1
local clock = ffi.new("timespec")

local function now()
  ffi.C.clock_gettime(MONOTONIC, clock)
  return tonumber(clock.tv_sec) * 1e3 + tonumber(clock.tv_nsec) / 1e6
end

local script_file, runs, warmup = arg[1], tonumber(arg[2]), tonumber(arg[3])
local modules = {}
for at = 4, #arg, 3 do
  package.path = arg[at] .. "/?.lua;" .. package.path
  modules[#modules + 1] = require(arg[at + 1])[arg[at + 2]]
end

local SYLLABLES = { "ka", "lo", "mi", "ra", "ve", "to", "su", "ne", "pa", "di", "go", "fe", "bu", "zi", "ho", "ja" }

-- workload.js's names: the same generator (test-data.js's `random`), the same choices
local function names(count, seed)
  local at = seed
  local function int(below)
    at = (at * 16807) % 2147483647
    return at % below
  end
  local made = {}
  for rank = 0, count - 1 do
    local word = {}
    for one = 1, 2 + int(2) do word[one] = SYLLABLES[int(#SYLLABLES) + 1] end
    local text = table.concat(word)
    made[rank + 1] = text:sub(1, 1):upper() .. text:sub(2) .. " " .. string.format("%d", rank)
  end
  return made
end

-- The names indexed, as indexed-items.js's indexItems indexes them: lowercasing is ASCII's, as the names are; each
-- labelled by itself, none disabled
local function index_items(items)
  local texts, ranks, labels, disabled = {}, {}, {}, {}
  for rank = #items, 1, -1 do
    texts[rank] = items[rank]:lower()
    labels[rank] = items[rank]
    disabled[rank] = false
    ranks[items[rank]] = rank - 1
  end
  local unique = true
  for rank = 1, #items do
    if ranks[items[rank]] ~= rank - 1 then unique = false end
  end
  return {
    disabled = disabled,
    items = items,
    labels = labels,
    moves = {},
    ranks = ranks,
    texts = texts,
    unique = unique,
  }
end

local made = dofile(script_file)
local collection = index_items(names(made.count, made.seed))
local script = made.script(collection)
local params = script.params
params.collection = collection
local inputs = script.inputs

local function quiet(module)
  local host = {}
  for method in pairs(module.effects) do host[method] = function() end end
  return host
end

local function time_steps(module)
  local host = quiet(module)
  local state = module.init(params, host)
  local started = now()
  for i = 1, #inputs do state = module.step(state, inputs[i], host) end
  return now() - started
end

for _ = 1, warmup do
  for m = 1, #modules do time_steps(modules[m]) end
end
for _ = 1, runs do
  for m = 1, #modules do io.write("time\t", m, "\t", string.format("%.6f", time_steps(modules[m])), "\n") end
end

for m = 1, #modules do
  local module = modules[m]
  local host = quiet(module)

  -- Allocation: the collector stopped over chunks of the script, so the count only grows by what they allocate
  collectgarbage("collect")
  local state = module.init(params, host)
  local allocated, chunk, at = 0, 64, 1
  while at <= #inputs do
    collectgarbage("collect")
    collectgarbage("stop")
    local before = collectgarbage("count")
    local stop = math.min(at + chunk - 1, #inputs)
    for i = at, stop do state = module.step(state, inputs[i], host) end
    allocated = allocated + (collectgarbage("count") - before) * 1024
    collectgarbage("restart")
    at = stop + 1
  end
  io.write("allocation\t", m, "\t", string.format("%.3f", allocated / #inputs), "\n")

  -- Memory per item: what the listbox holds after the script, beyond the app's collection
  state = nil
  collectgarbage("collect")
  collectgarbage("collect")
  local base = collectgarbage("count")
  state = module.init(params, host)
  for i = 1, #inputs do state = module.step(state, inputs[i], host) end
  collectgarbage("collect")
  collectgarbage("collect")
  io.write("memory\t", m, "\t", string.format("%.3f", (collectgarbage("count") - base) * 1024 / made.count), "\n")

  -- Latency: each input, and the view after it
  state = module.init(params, host)
  for i = 1, #inputs do
    local started = now()
    state = module.step(state, inputs[i], host)
    module.view(state, params)
    io.write("latency\t", m, "\t", string.format("%.6f", now() - started), "\n")
  end

  -- Startup: init and the first view
  for _ = 1, runs do
    local started = now()
    local first = module.init(params, host)
    module.view(first, params)
    io.write("startup\t", m, "\t", string.format("%.6f", now() - started), "\n")
  end
end
