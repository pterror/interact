---
solid: patch
---

solid: an Observable or RenderedKeys made inside a Solid owner stops telling its listeners when that owner goes, so a
module that never stops watching leaves nothing running after the component that made it.
