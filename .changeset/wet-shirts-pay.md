---
"@ilo-org/twig": minor
"@ilo-org/styles": patch
"@ilo-org/maestro": minor
---

**MegaNav:** New navigation with a mega menu, composed from parts inside `meganav.twig`. Each `parts/item.twig` renders where it is written, its `panel` block holds up to three `parts/column.twig` or markup of your own. The links of `parts/links.twig` are collected, so items that don't fit the bar move under "More" and the mobile drawer lists the same links. New `transparent` option for a header over an image

**Maestro:** The Storybook Drupal global now provides `Drupal.attachBehaviors`, so components can start content they add after the first render the same way as in Drupal. MegaNav uses it for its mobile drawer
