---
"@ilo-org/react": major
"@ilo-org/twig": major
---

**Picture:** Fixed bugs in the Picture component in both twig and react versions of the DS. Picture now accepts image urls with the largest min-width breakpoints first and the smallest breakpoint / fallback image as the end. Any instance where you pass in multiple image urls with breakpoints (e.g. in card components) will need to have this order.
