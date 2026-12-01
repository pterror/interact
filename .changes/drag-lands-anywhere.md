---
list: minor
---

list: drag lands anywhere its Gap says: a Gap answers any landing with a `target` (`{ target, after }` in a list,
`{ target, point }` on a canvas), and drag hands it whole to `drop(key, landing)`, which replaces `reorder` (breaking,
so a minor version below 1.0; a list wires `drop: (key, { target, after }) => reorder(key, target, after)`). drag takes
`start` (pending work, so Escape cancels a drag) and listens to its element's document as each press starts. follow
takes any landing. place places by any position (a layout by key) and takes `unsized` (`stretch` or `content`). New:
`freeform` and `dock` layouts; `elementFrame`, `transformed` and `transformStyle` (a container's coordinates through its
matrix); `pointGap` and `innermostGap`; `items().inRect`; `marquee`, selecting by a box; and `notes`, feedback shown
where an action happened.
