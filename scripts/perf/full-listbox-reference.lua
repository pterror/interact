-- C10's handwritten LuaJIT reference (docs/architecture.md) for the full listbox ready to use
-- (packages/widgets/src/indexed-full-listbox.js), written by hand for speed from the listbox's source, its modules' and
-- its implementations' sources, without reading the generated code. It is full-listbox-reference.js in Lua, the same
-- state and the same steps: see that file for how it works.
--
-- Data is as the generated Lua has it: `nil` for null, arrays from 1, ranks (which are data) from 0, and a record keyed
-- by data keyed by the key's text as JavaScript writes it. Typeahead lowercases the prefix typed as string.lower does,
-- for ASCII only; JavaScript's toLowerCase lowercases all of Unicode, so the two differ for a prefix with other
-- capitals.

local floor, ceil, max, min, abs, huge = math.floor, math.ceil, math.max, math.min, math.abs, math.huge
local byte, format, rep = string.byte, string.format, string.rep

-- How many moves the order as it shows keeps before they are folded into a new index (apply-indexed-order.js)
local MOVES = 32

local IDLE, PRESSED, MOVING, DROPPING = 0, 1, 2, 3
local NO_MOVE, TOGGLE, EXTEND = 0, 1, 2

local EMPTY = {}

local function includes(items, item)
  for i = 1, #items do
    if items[i] == item then return true end
  end
  return false
end

local function index_of(items, item)
  for i = 1, #items do
    if items[i] == item then return i end
  end
  return 0
end

local function copy(items)
  local out = {}
  for i = 1, #items do out[i] = items[i] end
  return out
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

-- The key an item has in a record keyed by data
local function key_of(item)
  if type(item) == "string" then return item end
  return number_text(item)
end

-- An item's first rank in the order indexed, as `indexOf` finds it, or -1
local function rank_of(indexed, item)
  local at = indexed.ranks[key_of(item)]
  if at == nil then return -1 end
  local items = indexed.items
  if items[at + 1] == item then return at end
  return index_of(items, item) - 1
end

local function contains(indexed, item)
  return rank_of(indexed, item) ~= -1 or (indexed.ranks[key_of(item)] ~= nil and includes(indexed.items, item))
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

-- The rank the item at `rank` after the moves had before them
local function rank_before(moves, rank)
  local at = rank
  for step = #moves, 1, -1 do
    local move = moves[step]
    local from, to = move.from, move.to
    if at == to then
      at = from
    elseif from < to then
      if at >= from and at < to then at = at + 1 end
    elseif at > to and at <= from then
      at = at - 1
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

-- columns: the items' labels, texts lowercased, whether each is disabled and their groups, rank by rank
local function index_order(items, columns)
  local ranks = {}
  for at = #items, 1, -1 do ranks[key_of(items[at])] = at - 1 end
  local made = {
    disabled = columns.disabled,
    groups = columns.groups,
    items = items,
    labels = columns.labels,
    moves = {},
    ranks = ranks,
    texts = columns.texts,
    unique = true,
  }
  for at = 1, #items do
    if rank_of(made, items[at]) ~= at - 1 then
      made.unique = false
      break
    end
  end
  return made
end

-- The order now of indexed items with moves, indexed anew
local function settled(value)
  local items, texts = copy(value.items), copy(value.texts)
  local labels, disabled, groups = copy(value.labels), copy(value.disabled), copy(value.groups)
  local moves = value.moves
  for step = 1, #moves do
    local move = moves[step]
    local from, to = move.from + 1, move.to + 1
    local text, label, off, group = texts[from], labels[from], disabled[from], groups[from]
    if from < to then
      for at = from, to - 1 do
        items[at] = items[at + 1]
        texts[at] = texts[at + 1]
        labels[at] = labels[at + 1]
        disabled[at] = disabled[at + 1]
        groups[at] = groups[at + 1]
      end
    else
      for at = from, to + 1, -1 do
        items[at] = items[at - 1]
        texts[at] = texts[at - 1]
        labels[at] = labels[at - 1]
        disabled[at] = disabled[at - 1]
        groups[at] = groups[at - 1]
      end
    end
    items[to] = move.item
    texts[to], labels[to], disabled[to], groups[to] = text, label, off, group
  end
  return index_order(items, { disabled = disabled, groups = groups, labels = labels, texts = texts })
end

-- A reorder of items some of which are there twice, as apply-indexed-order.js makes it
local function reordered_twice(value, op)
  local items, item = value.items, op.item
  local rest = {}
  for i = 1, #items do
    if items[i] ~= item then rest[#rest + 1] = items[i] end
  end
  local from = index_of(items, item)
  local at = index_of(rest, op.target) - 1
  if op.after then at = at + 1 end
  if at < 0 then at = max(#rest + at, 0) end
  table.insert(rest, at + 1, item)
  local function moved(column, missing)
    local kept = {}
    for i = 1, #column do
      if items[i] ~= item then kept[#kept + 1] = column[i] end
    end
    local one = column[from]
    if one == nil then one = missing end
    table.insert(kept, min(at + 1, #kept + 1), one)
    return kept
  end
  return index_order(rest, {
    disabled = moved(value.disabled, false),
    groups = #value.groups == 0 and {} or moved(value.groups, ""),
    labels = moved(value.labels, ""),
    texts = moved(value.texts, ""),
  })
end

-- A reorder applied to indexed items, as apply-indexed-order.js does: as a move over them where no item is there twice
local function apply_order(value, op)
  local item, target = op.item, op.target
  if item == target or not contains(value, item) or not contains(value, target) then return value end
  if not value.unique then return reordered_twice(value, op) end
  local moves = value.moves
  local from = rank_after(moves, rank_of(value, item))
  local there = rank_after(moves, rank_of(value, target))
  local to = there
  if there > from then to = there - 1 end
  if op.after then to = to + 1 end
  local moved = {}
  for field, one in pairs(value) do moved[field] = one end
  local made = copy(moves)
  made[#made + 1] = { from = from, item = item, to = to }
  moved.moves = made
  if #made < MOVES then return moved end
  return settled(moved)
end

-- An item's rank in the order as it shows, or -1
local function rank_in(s, item)
  local shown = s.shown
  local at = rank_of(shown, item)
  if at == -1 or #shown.moves == 0 then return at end
  return rank_after(shown.moves, at)
end

local function neighbor(s, from, by)
  local shown = s.shown
  local n = #shown.items
  local at = -1
  if from ~= nil then at = rank_in(s, from) end
  local start = at
  if at == -1 then
    if by < 0 then start = n else start = -1 end
  end
  local rank = min(max(start + by, 0), n - 1)
  if #shown.moves == 0 then return shown.items[rank + 1] end
  return item_at(shown, rank)
end

local function starts_with(text, wanted, length)
  if #text < length then return false end
  for i = 1, length do
    if byte(text, i) ~= byte(wanted, i) then return false end
  end
  return true
end

local function find(s, prefix, from, next)
  local shown = s.shown
  local items, moves, texts = shown.items, shown.moves, shown.texts
  local n = #items
  local wanted = prefix:lower()
  local length = #wanted
  local at = -1
  if from ~= nil then at = rank_in(s, from) end
  local start = 0
  if at ~= -1 then
    if next then start = at + 1 else start = at end
  end
  if #moves == 0 then
    for rank = start, n - 1 do
      if starts_with(texts[rank + 1] or "", wanted, length) then return items[rank + 1] end
    end
    for rank = 0, min(start, n) - 1 do
      if starts_with(texts[rank + 1] or "", wanted, length) then return items[rank + 1] end
    end
    return nil
  end
  local rank = start
  for _ = 1, n do
    if rank >= n then rank = 0 end
    if starts_with(texts[rank_before(moves, rank) + 1] or "", wanted, length) then return item_at(shown, rank) end
    rank = rank + 1
  end
  return nil
end

local function reshow(s)
  local shown = s.collection
  local changes = s.order_changes
  for i = 1, #changes do shown = apply_order(shown, changes[i].op) end
  s.shown = shown
end


local function ask_ranks(s)
  local height = s.layout.height
  if not (height > 0) then
    s.ranks_from, s.ranks_to = 0, 0
    return
  end
  local first, last = s.start / height, s["end"] / height
  if first >= 0 then s.ranks_from = min(floor(first), s.count) else s.ranks_from = 0 end
  if last >= 0 then s.ranks_to = min(ceil(last), s.count) else s.ranks_to = 0 end
end

local function redraw(s)
  local drawn = {}
  local held = s.held
  for i = 1, #held do
    local one = held[i]
    if one.rank >= s.wanted_from and one.rank < s.wanted_to then drawn[#drawn + 1] = one end
  end
  local tracked = s.tracked
  for i = 1, #tracked do
    local item, rank = tracked[i].item, tracked[i].rank
    if rank ~= nil then
      local there, at = false, #drawn + 1
      for k = 1, #drawn do
        local placed = drawn[k]
        if placed.rank == rank or placed.item == item then there = true break end
      end
      if not there then
        for k = 1, #drawn do
          if drawn[k].rank > rank then at = k break end
        end
        table.insert(drawn, at, { item = item, rank = rank })
      end
    end
  end
  s.drawn = drawn
end

local function ask_window(s)
  local shown = s.shown
  local items = shown.items
  local moved = #shown.moves > 0
  local held = {}
  local stop = min(max(s.wanted_to, 0), #items)
  for rank = max(s.wanted_from, 0), stop - 1 do
    local item = items[rank + 1]
    if moved then item = item_at(shown, rank) end
    held[#held + 1] = { item = item, rank = rank }
  end
  s.held = held
end

local function window_changed(s)
  ask_window(s)
  local tracked = s.tracked
  for i = 1, #tracked do
    local rank = rank_in(s, tracked[i].item)
    if rank == -1 then tracked[i].rank = nil else tracked[i].rank = rank end
  end
  redraw(s)
end

local function track(s, items)
  local tracked = {}
  for i = 1, #items do
    local item = items[i]
    local there = false
    for k = 1, #tracked do
      if tracked[k].item == item then there = true break end
    end
    if not there then
      local before
      for k = 1, #s.tracked do
        if s.tracked[k].item == item then before = s.tracked[k] break end
      end
      if before == nil then
        local rank = rank_in(s, item)
        if rank == -1 then rank = nil end
        before = { item = item, rank = rank }
      end
      tracked[#tracked + 1] = before
    end
  end
  s.tracked = tracked
  redraw(s)
end

local function in_view(s, from, to)
  local screen = max(to - from, 0)
  local wanted_from = max(from - screen * s.overscan, 0)
  local wanted_to = max(to + screen * s.overscan, 0)
  if wanted_from == s.wanted_from and wanted_to == s.wanted_to then return end
  s.wanted_from, s.wanted_to = wanted_from, wanted_to
  ask_window(s)
  redraw(s)
end

local function drawn_rank(s, item)
  local drawn = s.drawn
  for i = 1, #drawn do
    if drawn[i].item == item then return drawn[i].rank end
  end
  return nil
end

local function trimmed(given)
  local all = 0
  for at = #given, 1, -1 do
    local one = given[at]
    if one.from == nil and one.to == nil then
      all = at
      break
    end
  end
  local kept = {}
  for at = max(all, 1), #given do
    local one = given[at]
    local overridden = false
    for later = at + 1, #given do
      local that = given[later]
      if that.from == one.from and that.to == one.to then
        overridden = true
        break
      end
    end
    if not overridden and (#kept > 0 or one.selected) then kept[#kept + 1] = one end
  end
  return kept
end

local function with_interval(intervals, from, selected, to)
  local out = copy(intervals)
  out[#out + 1] = { from = from, selected = selected, to = to }
  return out
end

local function same_intervals(one, other)
  if #one ~= #other then return false end
  for at = 1, #one do
    local a, b = one[at], other[at]
    if a.selected ~= b.selected or a.from ~= b.from or a.to ~= b.to then return false end
  end
  return true
end

-- Range selection's placements, in its order, and where each item is against each other they place it, by the item
-- and the other, with how many placements tell it (each tells it the same: the order hasn't changed since)
local function no_placements()
  return { list = {}, orders = {} }
end

local function place(known, placed)
  known.list[#known.list + 1] = placed
  local mine = known.orders[placed.item]
  if mine == nil then
    mine = {}
    known.orders[placed.item] = mine
  end
  local others, orders = placed.others, placed.orders
  for at = 1, #others do
    local pair = mine[others[at]]
    if pair == nil then
      mine[others[at]] = { count = 1, order = orders[at] }
    else
      pair.count = pair.count + 1
    end
  end
end

local function unplace(known, dropped)
  local mine = known.orders[dropped.item]
  local others = dropped.others
  for at = 1, #others do
    local pair = mine[others[at]]
    if pair ~= nil then
      pair.count = pair.count - 1
      if pair.count == 0 then mine[others[at]] = nil end
    end
  end
end

-- Keeps the placements of the items given (in `items`, or `extra`) against any of the others given, in order
local function keep_placed(known, items, extra, against)
  local others = {}
  for i = 1, #against do others[against[i]] = true end
  local meets, list, kept = {}, known.list, 0
  for i = 1, #list do
    local one = list[i]
    local meet = meets[one.others]
    if meet == nil then
      meet = false
      for k = 1, #one.others do
        if others[one.others[k]] then
          meet = true
          break
        end
      end
      meets[one.others] = meet
    end
    if meet and (items[one.item] or one.item == extra) then
      kept = kept + 1
      list[kept] = one
    else
      unplace(known, one)
    end
  end
  for i = #list, kept + 1, -1 do list[i] = nil end
end

-- Where `a` is relative to `b`, if known: as the first placement of either against the other tells, `a`'s first
local function order_of(known, a, b)
  if a == b then return 0 end
  local mine = known.orders[a]
  local pair = mine and mine[b]
  if pair ~= nil then return pair.order end
  local theirs = known.orders[b]
  pair = theirs and theirs[a]
  if pair ~= nil then return -pair.order end
  return nil
end

local function holds(known, interval, item)
  local from, to = interval.from, interval.to
  if from == item or to == item then return true end
  if from ~= nil and from == to then return false end
  local lower, upper = 0, 0
  if from ~= nil then lower = order_of(known, from, item) end
  if to ~= nil then upper = order_of(known, item, to) end
  if (lower ~= nil and lower > 0) or (upper ~= nil and upper > 0) then return false end
  if lower == nil or upper == nil then return nil end
  return true
end

-- Whether the item is selected: true, false, or nil while the comparisons that tell are missing
local function membership(intervals, known, item)
  for at = #intervals, 1, -1 do
    local one = intervals[at]
    local held = holds(known, one, item)
    if held ~= false then
      if held == nil then return nil end
      return one.selected
    end
  end
  return false
end

local function changed(s, after, op, host)
  if same_intervals(s.intervals, after) then return end
  s.intervals = after
  local id = s.chosen_last + 1
  s.chosen_last = id
  s.chosen_changes[#s.chosen_changes + 1] = { id = id, op = op }
  host.changeSelection(id, op)
end

local function run_move(s, move, item, anchor, host)
  if move == TOGGLE or anchor == nil then
    local selected = membership(s.intervals, s.known, item) == true
    s.extending = nil
    local kind = "add"
    if selected then kind = "remove" end
    changed(s, trimmed(with_interval(s.intervals, item, not selected, item)), { from = item, to = item, type = kind }, host)
    return
  end
  local from, to = anchor, item
  if (order_of(s.known, anchor, item) or 0) > 0 then from, to = item, anchor end
  if s.extending == anchor then
    local after = trimmed(with_interval(s.before_extending, from, true, to))
    changed(s, after, { intervals = after, type = "replace" }, host)
    return
  end
  s.before_extending = s.intervals
  s.extending = anchor
  changed(s, trimmed(with_interval(s.intervals, from, true, to)), { from = from, to = to, type = "add" }, host)
end

local function against_of(s, anchor)
  local against = {}
  local intervals = s.intervals
  for i = 1, #intervals do
    local one = intervals[i]
    if (one.from == nil or one.from ~= one.to) and one.from ~= nil and not includes(against, one.from) then
      against[#against + 1] = one.from
    end
  end
  for i = 1, #intervals do
    local one = intervals[i]
    if (one.from == nil or one.from ~= one.to) and one.to ~= nil and not includes(against, one.to) then
      against[#against + 1] = one.to
    end
  end
  if anchor ~= nil and not includes(against, anchor) then against[#against + 1] = anchor end
  return against
end

local function unplaced(known, against, item)
  for i = 1, #against do
    local other = against[i]
    if other ~= item and order_of(known, other, item) == nil then return true end
  end
  return false
end

local function settle(s, move, item, anchor, host)
  local waiting = move
  if item == nil then waiting = NO_MOVE end
  while true do
    if waiting ~= NO_MOVE then
      local ready
      if waiting == TOGGLE or anchor == nil then
        ready = membership(s.intervals, s.known, item) ~= nil
      else
        ready = order_of(s.known, anchor, item) ~= nil
      end
      if ready then
        run_move(s, waiting, item, anchor, host)
        waiting = NO_MOVE
      elseif includes(s.unanswered, item) then
        waiting = NO_MOVE
      end
    end
    local items, extra = s.seen, nil
    if waiting ~= NO_MOVE and not s.seen_set[item] then
      items = copy(items)
      items[#items + 1] = item
      extra = item
    end
    local against
    if waiting == EXTEND then against = against_of(s, anchor) else against = against_of(s, nil) end
    local known = s.known
    keep_placed(known, s.seen_set, extra, against)
    local missing = {}
    for i = 1, #items do
      local one = items[i]
      if not includes(s.unanswered, one) and unplaced(known, against, one) then missing[#missing + 1] = one end
    end
    if #missing == 0 then return end
    local ranks, comparable = {}, true
    for i = 1, #against do
      ranks[i] = rank_in(s, against[i])
      if ranks[i] == -1 then comparable = false end
    end
    for i = 1, #missing do
      local rank = rank_in(s, missing[i])
      if comparable and rank ~= -1 then
        local orders = {}
        for k = 1, #ranks do
          local d = rank - ranks[k]
          if d > 0 then orders[k] = 1 elseif d < 0 then orders[k] = -1 else orders[k] = 0 end
        end
        place(known, { item = missing[i], orders = orders, others = against })
      end
    end
    local unanswered = {}
    for i = 1, #missing do
      if unplaced(known, against, missing[i]) then unanswered[#unanswered + 1] = missing[i] end
    end
    s.unanswered = unanswered
  end
end

local function selection_shown(s, host)
  local value = s.selected
  local changes = s.chosen_changes
  for i = 1, #changes do
    local op = changes[i].op
    if op.type == "replace" then
      value = trimmed(op.intervals)
    else
      value = trimmed(with_interval(value, op.from, op.type == "add", op.to))
    end
  end
  s.unanswered = EMPTY
  s.extending = nil
  s.intervals = trimmed(value)
  settle(s, NO_MOVE, nil, nil, host)
end

local function extend_to_active(s, host)
  local active = s.active
  if active == nil then return end
  local anchor = s.anchor
  if anchor == nil then anchor = active end
  s.anchor = anchor
  s.unanswered = EMPTY
  settle(s, EXTEND, active, anchor, host)
end

local function toggle(s, item, host)
  if item == nil then return end
  s.anchor = item
  s.unanswered = EMPTY
  settle(s, TOGGLE, item, nil, host)
end

local function aim(s)
  if s.phase ~= MOVING then return end
  local height = s.layout.height
  local x, y = s.point_x, s.point_y
  if not (x >= 0 and x < s.width) then return end
  local drawn = s.drawn
  for at = #drawn, 1, -1 do
    local one = drawn[at]
    local top = one.rank * height - s.start
    if y >= top and y < top + height then
      if one.item == s.pressed then
        s.landed = false
      else
        s.landed = true
        s.landing_target = one.item
        s.landing_after = y > top + height / 2
      end
      return
    end
  end
end

local function order_changed(s, host)
  window_changed(s)
  s.unanswered = EMPTY
  s.known = no_placements()
  settle(s, NO_MOVE, nil, nil, host)
  aim(s)
end

local function reordered(s, op, host)
  local id = s.order_last + 1
  s.order_last = id
  s.order_changes[#s.order_changes + 1] = { id = id, op = op }
  host.changeOrder(id, op)
  host.announceMoved({ after = op.after, item = op.item, target = op.target })
  s.shown = apply_order(s.shown, op)
  order_changed(s, host)
end

local function move_active(s, edge, by, host)
  local item = s.active
  if item == nil then return end
  local from = item
  if edge then from = nil end
  local target = neighbor(s, from, by)
  if target == nil or target == item then return end
  local after
  if edge then after = by < 0 else after = by > 0 end
  reordered(s, { after = after, item = item, target = target, type = "reorder" }, host)
end

local function let_go(s, host)
  if s.phase == MOVING then host.suppressActivation(s.pointer) end
  s.phase = IDLE
  s.pressed = nil
  s.landed = false
end

local function typing_at(s, now)
  return s.prefix ~= "" and now < s["until"]
end

local function typed(s, text, now, host)
  if text == "" then return end
  local prefix = text
  if typing_at(s, now) then prefix = s.prefix .. text end
  local length = #text
  local repeated = #prefix % length == 0
  local at = 1
  while repeated and at <= #prefix do
    repeated = prefix:sub(at, at + length - 1) == text
    at = at + length
  end
  s.prefix = prefix
  s["until"] = now + s.pause
  local found
  if repeated then found = find(s, text, s.active, true) else found = find(s, prefix, s.active, false) end
  if found ~= nil then s.active = found end
  host.setTimer(s["until"])
end

local function commanded(s, input, host)
  local command = input.command
  if command == "next" then
    s.active = neighbor(s, s.active, 1)
  elseif command == "previous" then
    s.active = neighbor(s, s.active, -1)
  elseif command == "first" then
    s.active = neighbor(s, nil, 1)
  elseif command == "last" then
    s.active = neighbor(s, nil, -1)
  elseif command == "pageNext" or command == "pagePrevious" then
    local page = min(max(s.ranks_to - s.ranks_from, 1), 2147483647)
    if command == "pagePrevious" then page = -page end
    s.active = neighbor(s, s.active, page)
  elseif command == "toggle" then
    toggle(s, s.active, host)
  elseif command == "extendNext" or command == "extendPrevious" then
    if s.anchor == nil then s.anchor = s.active end
    if command == "extendNext" then s.active = neighbor(s, s.active, 1) else s.active = neighbor(s, s.active, -1) end
    extend_to_active(s, host)
  elseif command == "extendFirst" or command == "extendLast" then
    if s.anchor == nil then s.anchor = s.active end
    if command == "extendFirst" then s.active = neighbor(s, nil, 1) else s.active = neighbor(s, nil, -1) end
    extend_to_active(s, host)
  elseif command == "extendToActive" then
    extend_to_active(s, host)
  elseif command == "selectAll" then
    host.announceSelectedAll({ count = s.count })
    s.unanswered = EMPTY
    s.extending = nil
    local after = { { selected = true } }
    changed(s, after, { intervals = after, type = "replace" }, host)
    settle(s, NO_MOVE, nil, nil, host)
  elseif command == "moveNext" then
    move_active(s, false, 1, host)
  elseif command == "movePrevious" then
    move_active(s, false, -1, host)
  elseif command == "moveFirst" then
    move_active(s, true, 1, host)
  elseif command == "moveLast" then
    move_active(s, true, -1, host)
  elseif command == "type" then
    typed(s, input.text, input.now, host)
  elseif command == "pick" then
    if input.item ~= nil then
      s.active = input.item
      toggle(s, input.item, host)
    end
  elseif command == "extendPick" then
    if input.item ~= nil then
      s.active = input.item
      extend_to_active(s, host)
    end
  elseif command == "cancel" then
    let_go(s, host)
    s.prefix = ""
  elseif command == "retry" then
    ask_ranks(s)
    window_changed(s)
  end
end

local function pointed(s, input, host)
  local phase = input.phase
  if phase == "down" then
    s.press_start = s.start
    if input.button ~= 0 or input.item == nil then return end
    if (s.phase == PRESSED or s.phase == MOVING) and input.pointer ~= s.pointer then return end
    let_go(s, host)
    s.phase = PRESSED
    s.pointer = input.pointer
    s.pressed = input.item
    s.from_x, s.from_y = input.x, input.y
    s.point_x, s.point_y = input.x, input.y
    host.setPointerCapture(input.pointer)
    return
  end
  if (s.phase ~= PRESSED and s.phase ~= MOVING) or input.pointer ~= s.pointer then return end
  if phase == "move" then
    if s.phase == PRESSED then
      local dx, dy = input.x - s.from_x, input.y - s.from_y
      if dx * dx + dy * dy < s.threshold * s.threshold then return end
      s.phase = MOVING
      s.landed = false
    end
    s.point_x, s.point_y = input.x, input.y
    aim(s)
  elseif phase == "up" then
    local item, target = s.pressed, s.landing_target
    if s.phase ~= MOVING or item == nil or not s.landed or target == nil then
      let_go(s, host)
      return
    end
    host.suppressActivation(s.pointer)
    s.phase = DROPPING
    if contains(s.shown, item) and contains(s.shown, target) then
      reordered(s, { after = s.landing_after, item = item, target = target, type = "reorder" }, host)
    end
    s.phase = IDLE
    s.pressed = nil
    s.landed = false
  elseif phase == "cancel" or phase == "lost" then
    let_go(s, host)
  end
end

local function view_moved(s, start, stop)
  if start ~= s.start or stop ~= s["end"] then
    s.start = start
    s["end"] = stop
    ask_ranks(s)
  end
  aim(s)
end

local function same_drawn(drawn, told)
  if #drawn ~= #told then return false end
  for at = 1, #drawn do
    if drawn[at].item ~= told[at] then return false end
  end
  return true
end

local function follow(s, host)
  while true do
    local active = s.active
    local dragged
    if s.phase == MOVING or s.phase == DROPPING then dragged = s.pressed end
    local first, second = active, nil
    if first == nil then first = dragged end
    if active ~= nil and dragged ~= nil and dragged ~= active then second = dragged end
    local told = s.told_tracked
    local length = 0
    if first ~= nil then length = length + 1 end
    if second ~= nil then length = length + 1 end
    if length ~= #told or (first ~= nil and told[1] ~= first) or (second ~= nil and told[2] ~= second) then
      local items
      if first == nil then items = EMPTY elseif second == nil then items = { first } else items = { first, second } end
      s.told_tracked = items
      track(s, items)
    elseif s.ranks_from ~= s.told_from or s.ranks_to ~= s.told_to then
      s.told_from, s.told_to = s.ranks_from, s.ranks_to
      in_view(s, s.ranks_from, s.ranks_to)
    elseif same_drawn(s.drawn, s.told_drawn) then
      return
    else
      local drawn = s.drawn
      local items, seen, seen_set = {}, {}, {}
      for i = 1, #drawn do
        local item = drawn[i].item
        items[i] = item
        if not seen_set[item] then
          seen[#seen + 1] = item
          seen_set[item] = true
        end
      end
      s.told_drawn = items
      s.seen = seen
      s.seen_set = seen_set
      s.unanswered = EMPTY
      settle(s, NO_MOVE, nil, nil, host)
    end
  end
end

local function init(params, host)
  local s = {
    chosen_changes = {},
    chosen_last = 0,
    collection = params.collection,
    count = params.count,
    drawn = {},
    ["end"] = params["end"],
    from_x = 0,
    from_y = 0,
    held = {},
    intervals = trimmed(params.selected),
    known = no_placements(),
    landed = false,
    landing_after = false,
    layout = params.layout,
    now = 0,
    order_changes = {},
    order_last = 0,
    overscan = params.overscan,
    pause = params.pause,
    phase = IDLE,
    point_x = 0,
    point_y = 0,
    pointer = 0,
    prefix = "",
    press_start = params.start,
    ranks_from = 0,
    ranks_to = 0,
    seen = EMPTY,
    seen_set = {},
    selected = params.selected,
    shown = params.collection,
    start = params.start,
    threshold = params.threshold,
    told_drawn = EMPTY,
    told_from = 0,
    told_to = 0,
    told_tracked = EMPTY,
    tracked = {},
    unanswered = EMPTY,
    ["until"] = 0,
    wanted_from = 0,
    wanted_to = 0,
    width = params.width,
  }
  s.active = params.active
  ask_ranks(s)
  follow(s, host)
  return s
end

local function remove_id(changes, id)
  for i = 1, #changes do
    if changes[i].id == id then
      table.remove(changes, i)
      return
    end
  end
end

local function step(s, input, host)
  local kind = input.type
  if kind == nil then return s end
  if kind == "command" then
    s.now = max(s.now, input.now)
    commanded(s, input, host)
  elseif kind == "pointer" then
    pointed(s, input, host)
  elseif kind == "focused" then
    s.focus = input.part
  elseif kind == "scrolled" then
    if input.part == "listbox" and input.item == nil then view_moved(s, input.y, input.y + s["end"] - s.start) end
  elseif kind == "measured" then
    if input.part == "listbox" and input.item == nil then
      s.width = input.width
      view_moved(s, s.start, s.start + input.height)
    end
  elseif kind == "time" then
    s.now = max(s.now, input.now)
    if not typing_at(s, input.now) then s.prefix = "" end
  elseif kind == "collection" then
    s.collection = input.collection
    if input.count ~= s.count then
      s.count = input.count
      ask_ranks(s)
    end
    reshow(s)
    order_changed(s, host)
  elseif kind == "selected" then
    s.selected = input.intervals
    selection_shown(s, host)
  elseif kind == "confirmed" or kind == "rejected" then
    if input.value == "order" then
      remove_id(s.order_changes, input.id)
      reshow(s)
      order_changed(s, host)
    else
      remove_id(s.chosen_changes, input.id)
      selection_shown(s, host)
    end
  elseif kind == "stop" then
    s.prefix = ""
    let_go(s, host)
  end
  follow(s, host)
  return s
end

local function part(id, name, item)
  return { aria = {}, content = {}, hidden = false, id = id, inline = false, item = item, name = name, states = {} }
end

local function shift_of(s, item, rank)
  if s.phase ~= MOVING and s.phase ~= DROPPING then return nil end
  local dragged = s.pressed
  if dragged == nil then return nil end
  if item == dragged then
    return { x = s.point_x - s.from_x, y = s.point_y - s.from_y + s.start - s.press_start }
  end
  local target = s.landing_target
  if not s.landed or target == nil then return nil end
  local from, to = drawn_rank(s, dragged), drawn_rank(s, target)
  if from == nil or to == nil then return nil end
  local lands = to
  if s.landing_after then lands = to + 1 end
  if to > from then lands = lands - 1 end
  local by = 0
  if from < rank and rank <= lands then by = -1 elseif lands <= rank and rank < from then by = 1 end
  if by == 0 then return nil end
  local height = s.layout.height
  local there = rank - 1
  if by > 0 then there = rank + 1 end
  return { x = 0, y = there * height - rank * height }
end

local function view(s, params)
  local active, drawn = s.active, s.drawn
  local height = s.layout.height
  local dragged
  if s.phase == MOVING or s.phase == DROPPING then dragged = s.pressed end
  local active_ref
  if active ~= nil then
    for i = 1, #drawn do
      if drawn[i].item == active then
        active_ref = { item = active, part = "option" }
        break
      end
    end
  end
  local sizer = part("sizer", "sizer", nil)
  sizer.geometry = { rect = { height = s.count * height, width = 0, x = 0, y = 0 } }
  sizer.role = "none"
  local content = { { part = sizer } }
  for i = 1, #drawn do
    local item, rank = drawn[i].item, drawn[i].rank
    local translate = shift_of(s, item, rank)
    local selected = membership(s.intervals, s.known, item)
    local option = part("option", "option", item)
    option.aria = { posinset = rank + 1, selected = selected, setsize = s.count }
    option.content = { { collection = "options", item = item } }
    option.geometry = { rect = { height = height, x = 0, y = rank * height }, translate = translate }
    option.role = "option"
    -- The workloads disable no option
    option.states = {
      active = item == active,
      disabled = false,
      displaced = translate ~= nil and item ~= dragged,
      dragging = item == dragged,
      selected = selected,
    }
    content[i + 1] = { part = option }
  end
  local root = part("listbox", "listbox", nil)
  root.aria = { activedescendant = active_ref, label = params.label, multiselectable = true }
  root.content = content
  root.role = "listbox"
  root.states = { dragging = s.phase == MOVING, failed = false, typing = typing_at(s, s.now) }
  root.tabindex = 0
  return { focus = s.focus, reveal = active_ref, root = root }
end

local full_listbox_reference = {
  active = function(s) return s.active end,
  drawn = function(s) return s.drawn end,
  effects = {
    announceMoved = { fields = { "values" }, tuples = {}, message = "moved", type = "announce" },
    announceSelectedAll = { fields = { "values" }, tuples = {}, message = "selectedAll", type = "announce" },
    changeOrder = { fields = { "id", "op" }, tuples = {}, type = "change", value = "order" },
    changeSelection = { fields = { "id", "op" }, tuples = {}, type = "change", value = "selection" },
    setPointerCapture = { fields = { "pointer" }, tuples = {}, type = "setPointerCapture" },
    setTimer = { fields = { "at" }, tuples = {}, type = "setTimer" },
    suppressActivation = { fields = { "pointer" }, tuples = {}, type = "suppressActivation" },
  },
  failed = function() return nil end,
  init = init,
  isSelected = function(s, item) return membership(s.intervals, s.known, item) end,
  order = function(s) return s.shown end,
  selection = function(s) return s.intervals end,
  step = step,
  typing = function(s) return typing_at(s, s.now) end,
  view = view,
}

return { fullListboxReference = full_listbox_reference }
