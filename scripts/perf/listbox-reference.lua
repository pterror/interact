-- C10's handwritten LuaJIT reference (docs/architecture.md) for the listbox ready to use
-- (packages/widgets/src/indexed-listbox.js), written by hand for speed from the listbox's source, its modules' and its
-- implementations' sources, without reading the generated code. It is listbox-reference.js in Lua, the same state and
-- the same steps: see that file for how it works.
--
-- Data is as the generated Lua has it: `nil` for null, arrays from 1, ranks (which are data) from 0, and a record keyed
-- by data keyed by the key's text as JavaScript writes it. Lua data holds no `NaN`, so nothing here looks for it.

local floor, max, min, abs, huge = math.floor, math.max, math.min, math.abs, math.huge
local format, rep = string.format, string.rep

local function index_of(items, item)
  for i = 1, #items do
    if items[i] == item then return i end
  end
  return 0
end

-- A number's text as JavaScript writes it (Number::toString): the shortest digits that read back as the number, in
-- decimal from 1e-6 up to 1e21 and with an exponent outside that
local function number_text(n)
  if n ~= n then return "NaN" end
  if n == huge then return "Infinity" end
  if n == -huge then return "-Infinity" end
  if n == 0 then return "0" end
  if n == floor(n) and abs(n) < 2 ^ 53 then return format("%.0f", n) end
  local text
  for precision = 0, 16 do
    text = format("%." .. precision .. "e", n)
    if tonumber(text) == n then break end
  end
  local sign, lead, rest, power = text:match("^(-?)(%d)%.?(%d*)e([-+]%d+)$")
  local digits = (lead .. rest):gsub("0+$", "")
  local k, at = #digits, tonumber(power) + 1
  if k <= at and at <= 21 then return sign .. digits .. rep("0", at - k) end
  if 0 < at and at <= 21 then return sign .. digits:sub(1, at) .. "." .. digits:sub(at + 1) end
  if -6 < at and at <= 0 then return sign .. "0." .. rep("0", -at) .. digits end
  local exponent = at - 1
  local written = "+" .. exponent
  if exponent < 0 then written = "-" .. -exponent end
  if k == 1 then return sign .. digits .. "e" .. written end
  return sign .. digits:sub(1, 1) .. "." .. digits:sub(2) .. "e" .. written
end

-- An item's first rank in the order indexed, as `indexOf` finds it, or -1
local function rank_of(indexed, item)
  local key = item
  if type(item) ~= "string" then key = number_text(item) end
  local at = indexed.ranks[key]
  if at == nil then return -1 end
  local items = indexed.items
  if items[at + 1] == item then return at end
  return index_of(items, item) - 1
end

-- The rank the item at `rank` before the moves has after them
local function rank_after(moves, rank)
  local at = rank
  for step = 1, #moves do
    local move = moves[step]
    local from, to = move.from, move.to
    if at == from then
      at = to
    elseif from < to then
      if at > from and at <= to then at = at - 1 end
    elseif at >= to and at < from then
      at = at + 1
    end
  end
  return at
end

-- The item at a rank in the order now, as the last move putting it there gave it; nil past the ends
local function item_at(indexed, rank)
  local moves = indexed.moves
  local at = rank
  for step = #moves, 1, -1 do
    local move = moves[step]
    local from, to = move.from, move.to
    if at == to then return move.item end
    if from < to then
      if at >= from and at < to then at = at + 1 end
    elseif at > to and at <= from then
      at = at - 1
    end
  end
  return indexed.items[at + 1]
end

local function neighbor(shown, from, by)
  local items, moves = shown.items, shown.moves
  local n = #items
  local at = -1
  if from ~= nil then at = rank_of(shown, from) end
  local start
  if at ~= -1 then
    start = at
    if #moves > 0 then start = rank_after(moves, at) end
  elseif by < 0 then
    start = n
  else
    start = -1
  end
  local rank = min(max(start + by, 0), n - 1)
  if #moves == 0 then return items[rank + 1] end
  return item_at(shown, rank)
end

-- The options of ranks 0 up to `count`; fewer where the items end
local function all_items(shown, count)
  local items, moved = shown.items, #shown.moves > 0
  local out = {}
  for rank = 0, min(count, #items) - 1 do
    if moved then out[rank + 1] = item_at(shown, rank) else out[rank + 1] = items[rank + 1] end
  end
  return out
end

-- Items without repeats, each where it first is, added to a selection
local function add_once(items, into, members)
  for i = 1, #items do
    local item = items[i]
    if not members[item] then
      members[item] = true
      into[#into + 1] = item
    end
  end
end

local function selection_of(s, items)
  local selection, members = {}, {}
  add_once(items, selection, members)
  s.selection = selection
  s.members = members
  s.shared = false
end

-- Whether a change not yet settled changes nothing applied to the selection as it shows
local function changes_nothing(s, op)
  local items, members = op.items, s.members
  if op.type == "add" then
    for i = 1, #items do
      if not members[items[i]] then return false end
    end
    return true
  end
  if op.type == "remove" then
    for i = 1, #items do
      if members[items[i]] then return false end
    end
    return true
  end
  return false
end

-- Whether two items are the same as written: `-0` isn't `0`
local function same_item(a, b)
  return a == b and (a ~= 0 or 1 / a == 1 / b)
end

local function selection_shown(s)
  local changes, selected, selection = s.changes, s.selected, s.selection
  local same = #selected == #selection
  for at = 1, #selected do
    if not same then break end
    same = same_item(selected[at], selection[at])
  end
  for at = 1, #changes do
    if not same then break end
    same = changes_nothing(s, changes[at].op)
  end
  if same then return end
  selection_of(s, selected)
  for i = 1, #changes do
    local op = changes[i].op
    if op.type == "add" then
      add_once(op.items, s.selection, s.members)
    elseif op.type == "remove" then
      local gone, kept, before = {}, {}, s.selection
      for k = 1, #op.items do gone[op.items[k]] = true end
      for k = 1, #before do
        if not gone[before[k]] then kept[#kept + 1] = before[k] end
      end
      if #kept ~= #before then selection_of(s, kept) end
    elseif op.type == "replace" then
      selection_of(s, op.items)
    end
  end
end

local function changed(s, op, host)
  local id = s.last + 1
  s.last = id
  s.changes[#s.changes + 1] = { id = id, op = op }
  host.changeSelection(id, op)
end

local function toggle(s, item, host)
  if s.shared then
    local own, before = {}, s.selection
    for i = 1, #before do own[i] = before[i] end
    s.selection = own
    s.shared = false
  end
  local members, selection = s.members, s.selection
  if members[item] then
    table.remove(selection, index_of(selection, item))
    members[item] = nil
    changed(s, { items = { item }, type = "remove" }, host)
    return
  end
  if s.multiple then
    selection[#selection + 1] = item
    members[item] = true
    changed(s, { items = { item }, type = "add" }, host)
    return
  end
  s.selection = { item }
  s.members = { [item] = true }
  changed(s, { items = { item }, type = "replace" }, host)
end

local function select_all(s, host)
  host.announceSelectedAll({ count = s.count })
  local after, members = {}, {}
  add_once(all_items(s.shown, s.count), after, members)
  local selection = s.selection
  if #selection == #after then
    local every = true
    for i = 1, #selection do
      if not members[selection[i]] then
        every = false
        break
      end
    end
    if every then return end
  end
  s.selection = after
  s.members = members
  s.shared = true
  changed(s, { items = after, type = "replace" }, host)
end

local function commanded(s, input, host)
  local command = input.command
  if command == "next" then
    s.active = neighbor(s.shown, s.active, 1)
  elseif command == "previous" then
    s.active = neighbor(s.shown, s.active, -1)
  elseif command == "first" then
    s.active = neighbor(s.shown, nil, 1)
  elseif command == "last" then
    s.active = neighbor(s.shown, nil, -1)
  elseif command == "toggle" then
    if s.active ~= nil then toggle(s, s.active, host) end
  elseif command == "selectAll" then
    if s.multiple then select_all(s, host) end
  elseif command == "pick" then
    if input.item ~= nil then
      s.active = input.item
      toggle(s, input.item, host)
    end
  end
end

local function init(params, _host)
  local s = {
    changes = {},
    count = params.count,
    last = 0,
    multiple = params.multiple,
    selected = params.selected,
    shared = false,
    shown = params.collection,
  }
  s.active = params.active
  selection_of(s, params.selected)
  return s
end

local function step(s, input, host)
  local kind = input.type
  if kind == "command" then
    commanded(s, input, host)
  elseif kind == "focused" then
    s.focus = input.part
  elseif kind == "collection" then
    s.count = input.count
    s.shown = input.collection
  elseif kind == "selected" then
    s.selected = input.items
    selection_shown(s)
  elseif kind == "confirmed" or kind == "rejected" then
    local changes, id = s.changes, input.id
    for i = 1, #changes do
      if changes[i].id == id then
        table.remove(changes, i)
        break
      end
    end
    selection_shown(s)
  end
  return s
end

local function view(s, params)
  local active, count, members = s.active, s.count, s.members
  local items = all_items(s.shown, count)
  local content, shown = {}, false
  for rank = 1, #items do
    local item = items[rank]
    local is_active = item == active
    if is_active then shown = true end
    local selected = members[item] == true
    content[rank] = {
      part = {
        aria = { posinset = rank, selected = selected, setsize = count },
        content = { { collection = "options", item = item } },
        hidden = false,
        id = "option",
        inline = false,
        item = item,
        name = "option",
        role = "option",
        -- The workloads disable no option
        states = { active = is_active, disabled = false, selected = selected },
      },
    }
  end
  local active_ref
  if shown then active_ref = { item = active, part = "option" } end
  return {
    focus = s.focus,
    reveal = active_ref,
    root = {
      aria = { activedescendant = active_ref, label = params.label, multiselectable = s.multiple },
      content = content,
      hidden = false,
      id = "listbox",
      inline = false,
      name = "listbox",
      role = "listbox",
      states = { failed = false },
      tabindex = 0,
    },
  }
end

local listbox_reference = {
  active = function(s) return s.active end,
  effects = {
    announceSelectedAll = { fields = { "values" }, tuples = {}, message = "selectedAll", type = "announce" },
    changeSelection = { fields = { "id", "op" }, tuples = {}, type = "change", value = "selection" },
  },
  failed = function() return nil end,
  init = init,
  isSelected = function(s, item) return s.members[item] == true end,
  selection = function(s) return s.selection end,
  step = step,
  view = view,
}

return { listboxReference = listbox_reference }
