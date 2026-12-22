# @ilo-org/styles

## 1.21.3

### Patch Changes

- 4348a6c: **MegaNav:** New navigation with a mega menu, composed from parts inside `meganav.twig`. Each `parts/item.twig` renders where it is written, its `panel` block holds up to three `parts/column.twig` or markup of your own. The links of `parts/links.twig` are collected, so items that don't fit the bar move under "More" and the mobile drawer lists the same links. New `transparent` option for a header over an image

  **Maestro:** The Storybook Drupal global now provides `Drupal.attachBehaviors`, so components can start content they add after the first render the same way as in Drupal. MegaNav uses it for its mobile drawer

## 1.21.2

### Patch Changes

- Updated dependencies [2a22353]
  - @ilo-org/icons@2.5.0

## 1.21.1

### Patch Changes

- f53d222: **Logo:** The lockup's line height is now set with `--logo-line-height`, a multiple of the font size that is larger for Vazirmatn than for the other display fonts.

## 1.21.0

### Minor Changes

- 16b1762: **MegaNav:** New navigation with a mega menu. Each `MegaNav.Item` renders where it is written: `MegaNav.Trigger` opens `MegaNav.Panel`, which holds up to three `MegaNav.Column` or markup of your own. The `MegaNav.Link`s inside `MegaNav.Links` are collected by their `label`, so items that don't fit the bar move under "More" and the mobile drawer lists the same links; a link's `children` can add richer content, shown in the panel only. Item ids are made from their labels in any script, or set with `id`. `MegaNav` is the default layout; for others, compose `MegaNav.Root` with `Top`, `Bar`, `Menu`, `Search`, `Burger`, `Drawer` and `Container`, and use `useMegaNavState` in pieces of your own. The new `ilo--mega-nav` styles set the menu's free space before "More" with `--ilo-mega-nav-menu-gap`, and panels lay out two columns, or three from xl

### Patch Changes

- Updated dependencies [f524a5a]
  - @ilo-org/fonts@3.0.0

## 1.20.0

### Minor Changes

- 71c7733: **PromoCard:** New optional `image` prop. The image bleeds to the edges of the card above the content at 16:9, and sits beside it in `wide` and `fluid` cards from `md`.

### Patch Changes

- 70063ff: Cards: Fixed color of date text
  Table: Fixed chevron color
  Promocard: Fixed cornercut position in RTL layouts
  Foundation: Added --ilo-color-dark-icon-brand-stronger
- f816dab: Video: Fixed the controls staying visible over the subtitles after the pointer leaves the player. Subtitles now move above the controls while the controls are visible

## 1.19.2

### Patch Changes

- 827e2bc: **DataCard:** Two-column cards are no longer indented on mobile; they use the same padding and corner cut as one-column cards
- be843d0: **FeatureCard:** The image no longer shows a hairline at its edge when the card sits on fractional pixels

## 1.19.1

### Patch Changes

- b04a728: **HeroCard**: add `children` slot for calls to action, rendered after the intro and date copy and before the social media links.
  **Hero**: add `heroCardChildren` pass-through to the card's `children`.

## 1.19.0

### Minor Changes

- 552dd62: **SocialMedia**: Icons in the light theme now appear as ILO blue instead of grey.
- ea7f0ce: **Foundation**

  - change `ilo-color-light-icon-brand` from `ilo-color-brand-800` to `ilo-color-brand-600`
  - add new `ilo-color-light-icon-brand-strong: ilo-color-brand-800`.
  - replace old instances of `ilo-color-light-brand` with `ilo-color-light-icon-brand-strong`

### Patch Changes

- e219a00: **Loading:** The background of the Complete state in the dark theme is now ILO blue

## 1.18.0

### Minor Changes

- 4cafb2a: Breakpoints: raised `xxl` from 1168px to 1440px

### Patch Changes

- 3e1aa43: Modal: centered the close button icon

## 1.17.1

### Patch Changes

- 069e931: Datepicker: fixed the calendar icon color match
- 8964caa: Migrated the Sass sources off the APIs Dart Sass 3.0.0 removes

  - Replaced every `@import` with `@use` and the global built-ins (`map-get`, `str-index`, `unquote`) with their `sass:` module equivalents, the package now compiles with no deprecation warnings.
  - `@use` loads each module once, so `index.css` and `monorepo.css` no longer carry duplicated keyframes or re-emitted Image/Blockquote rules, as a result, image captions inside a RichText now follow the RichText theme instead of the Image's.

## 1.17.0

### Minor Changes

- 77d3212: Ship all stylesheets and Sass utilities with `@ilo-org/react` and `@ilo-org/twig`; drop `@ilo-org/styles` as a hard dependency

  `@ilo-org/styles` gains a `scss/_helpers.scss` entrypoint that forwards the
  design system's Sass functions and mixins from a single place. It is guaranteed
  to emit no CSS (enforced by a test), so it is safe to `@use` from every
  `.module.scss` without duplicating rules into the compiled bundle.

  `@ilo-org/react` and `@ilo-org/twig` already shipped the compiled CSS under
  `styles/`; they now also republish the Sass source under `styles/scss/`,
  mirroring the layout of `@ilo-org/styles`. Everything a consumer needs —
  compiled CSS and Sass — is therefore importable from the component library
  itself, and `@ilo-org/styles` no longer needs to be installed or documented
  alongside it:

  ```scss
  @use "@ilo-org/react/styles/scss/helpers" as *;
  // or, with the Twig flavor:
  @use "@ilo-org/twig/styles/scss/helpers" as *;
  // or, without a component library:
  @use "@ilo-org/styles/scss/helpers" as *;
  ```

  Changes visible to consumers:

  - `@ilo-org/styles` moves from a dependency of `@ilo-org/react` and
    `@ilo-org/twig` to a build-time devDependency, so it no longer lands in
    consumers' dependency trees.
  - `@ilo-org/icons` is now a dependency of `@ilo-org/react`, which the `icon`
    mixin genuinely needs at compile time (`@ilo-org/twig` already had it).
  - The `"./styles/"` export on `@ilo-org/react` is replaced with `"./styles/*"`
    plus an explicit `"./styles/scss/helpers"` key. Trailing-slash exports are
    deprecated (Node DEP0148) and were removed in Node 17 —
    `@ilo-org/react/styles/index.css` previously failed to resolve in plain Node.
    Existing imports keep working.
  - `@ilo-org/twig` gains an exports map with the same `"./styles/*"` and
    `"./styles/scss/helpers"` keys, plus a `"./*"` passthrough so that existing
    deep imports like `@ilo-org/twig/dist/components/...` keep resolving.

### Patch Changes

- e12867b: - `icon()` gains two optional args, `$size` and `$position`, emitting `mask-size` / `mask-position`, both default to `null`.
  - `table`, `video` and `navigation` now use `icon` for their icons instead of `dataurlicon`
- f1caa8e: Split the emitting parts out of `_animations.scss`

  `_animations.scss` mixed two pure mixins (`globaltransition`, `pulse-animation`)
  with five CSS-emitting `@keyframes` blocks, and `_mixins.scss` pulled the whole
  module in. Every stylesheet that used any mixin therefore inherited all five
  keyframes, and because legacy `@import` chains do not dedupe, the compiled
  bundle accumulated hundreds of duplicate copies.

  The two mixins now live in a new `scss/_animation-mixins.scss`, which
  `_mixins.scss` uses instead. `_animations.scss` keeps the keyframes and
  `@forward`s the mixins, so the 16 component stylesheets that `@use "../animations"`
  continue to work unchanged.

  No API changes and no removed selectors — all non-keyframe CSS is byte-identical.
  `@keyframes` blocks in the compiled `index.css` drop from 450 to 80, with all
  five names (`emptygradient`, `pulse`, `slideDown`, `slideUp`, `spin`) intact.
  Consumers importing `scss/mixins.scss` no longer receive any keyframes at all.

## 1.16.0

### Minor Changes

- d181e58: Migrated all component styles onto the light/dark semantic tokens and deprecated the raw colour aliases

  Component styles, Twig templates, React components and Storybook no longer
  reference raw colour aliases such as `--ilo-color-white` or
  `--ilo-color-blue-dark`. Everything now consumes the light/dark semantic sets,
  which name the role a colour plays (Text, Action, Icon, Border, Container
  Background, Page Background, Supportive Feedback, Generic) rather than the
  colour itself.

  ## New tokens

  Added to fill roles the semantic set did not cover, as light/dark pairs:

  - `--ilo-color-light-icon-brand` / `--ilo-color-dark-icon-brand`
  - `--ilo-color-light-icon-disabled` / `--ilo-color-dark-icon-disabled`
  - `--ilo-color-light-container-bg-inactive` / `--ilo-color-dark-container-bg-inactive`
  - `--ilo-color-light-container-bg-inverse` / `--ilo-color-dark-container-bg-inverse`
  - `--ilo-color-light-container-bg-inverse-subtle` / `--ilo-color-dark-container-bg-inverse-subtle`

  And one light-only token, which has no dark counterpart:

  - `--ilo-color-light-container-bg-accent`

  ## Changed token value

  `--ilo-color-dark-action-selected` now resolves to `--ilo-color-brand-600`
  (`rgba(30, 45, 190, 1)`) instead of `--ilo-color-brand-200`
  (`rgba(190, 220, 250, 1)`). If you consume this token directly, expect a
  markedly deeper blue — check anything you have painted with it.

  ## Deprecated aliases

  These legacy aliases still resolve, so nothing breaks today, but nothing in the
  design system uses them any more and they will be removed in the next major.
  Prefer a light/dark semantic token that names the role you need; the global on
  the right is the like-for-like swap if you just want the same colour.

  | Deprecated                    | Currently resolves to                |
  | ----------------------------- | ------------------------------------ |
  | `--ilo-color-white`           | `--ilo-color-neutrals-white`         |
  | `--ilo-color-blue`            | `--ilo-color-brand-600`              |
  | `--ilo-color-blue-lighter`    | `--ilo-color-brand-100`              |
  | `--ilo-color-blue-light`      | `--ilo-color-brand-200`              |
  | `--ilo-color-blue-dark`       | `--ilo-color-brand-800`              |
  | `--ilo-color-blue-ramp`       | `--ilo-color-brand-700`              |
  | `--ilo-color-blue-dark-ramp`  | `--ilo-color-brand-800-transparent`  |
  | `--ilo-color-gray-charcoal`   | `--ilo-color-neutrals-black`         |
  | `--ilo-color-gray-accessible` | `--ilo-color-neutrals-700`           |
  | `--ilo-color-gray-light`      | `--ilo-color-neutrals-200`           |
  | `--ilo-color-gray-base`       | `--ilo-color-neutrals-500`           |
  | `--ilo-color-red`             | `--ilo-color-red-500`                |
  | `--ilo-color-red-light`       | `--ilo-color-red-100`                |
  | `--ilo-color-red-dark`        | `--ilo-color-red-600`                |
  | `--ilo-color-red-ramp`        | `--ilo-color-red-500-transparent`    |
  | `--ilo-color-yellow`          | `--ilo-color-yellow-400`             |
  | `--ilo-color-yellow-light`    | `--ilo-color-yellow-100`             |
  | `--ilo-color-yellow-ramp`     | `--ilo-color-yellow-400-transparent` |
  | `--ilo-color-green`           | `--ilo-color-green-400`              |
  | `--ilo-color-green-light`     | `--ilo-color-green-100`              |
  | `--ilo-color-green-ramp`      | `--ilo-color-green-400-transparent`  |
  | `--ilo-color-turquoise`       | `--ilo-color-turquoise-500`          |
  | `--ilo-color-purple`          | `--ilo-color-purple-600`             |

  Two more are deprecated with no like-for-like global, because they are one-off
  values that were never part of a ramp — pick the closest semantic token instead:

  | Deprecated                                | Value                       | Suggested                  |
  | ----------------------------------------- | --------------------------- | -------------------------- |
  | `--ilo-color-blue-medium`                 | `rgba(210, 213, 242, 1)`    | `--ilo-color-brand-200`    |
  | `--ilo-color-gray-light-semi-transparent` | `rgba(237, 240, 242, 0.25)` | `--ilo-color-neutrals-700` |

  ## Visual changes

  Most of the migration is like-for-like, but some colours now render differently:

  - **Blues shift slightly.** Everywhere `--ilo-color-blue-medium`
    (`rgba(210, 213, 242, 1)`) was used it is now `--ilo-color-brand-200`
    (`rgba(190, 220, 250, 1)`) — a marginally brighter, less mauve blue. This
    affects the textarea focus accent, table row hover and selected borders, the
    table sort chevron, and rich text links in the dark theme.
  - **Dark theme borders are now opaque.** Image captions and feature card link
    lists take `--ilo-color-dark-border-subtle`
    (`--ilo-color-neutrals-700`, opaque) instead of a 25%-transparent neutral, so
    they read as a solid mid grey rather than blending into the background.
  - **Card icons gain contrast.** Score card icons in the light theme darken from
    `--ilo-color-neutrals-700` to black, and detail card icons in the dark theme
    brighten from `--ilo-color-neutrals-200` to white.
  - **Dark theme tabs.** Unselected tab buttons move from `--ilo-color-brand-700`
    to `--ilo-color-brand-600`, a slightly brighter blue against the selected tab.

## 1.15.1

### Patch Changes

- a61a59e: RichText, List: fixed vertical alignment of RTL list bullets on multiline items

## 1.15.0

### Minor Changes

- 8557be2: FormControl: added asteriks to form labels when they are required
- 69b1b79: Video: implemented theme support

### Patch Changes

- f8e5714: Video: removed the deprecated if statement
- 0913d19: DatePicker: set default text color
  FileUpload: set default text color
  NumberPicker: set default text color
  SearchField: set default text color
- 9c45adb: Button: fixed button content color while focused
- d146a79: Profile: fixed content alignment when avatar is absent

## 1.14.3

### Patch Changes

- f2e25d9: Updated dependencies (pnpm-lock.yaml refresh).

  Pinned the transitive dependency `human-id` to 4.1.1 via a pnpm override in the root `package.json`. Newer versions (4.2.0+) are ESM-only and crash `@changesets/write` (and therefore `npx changeset`) with `ERR_REQUIRE_ESM`, since it still loads `human-id` via CommonJS `require()`. The override can be removed once changesets ships a release that imports `human-id` as ESM.

- Updated dependencies [f2e25d9]
  - @ilo-org/fonts@2.0.1
  - @ilo-org/icons@2.4.2

## 1.14.2

### Patch Changes

- fe028afa7: AudioPlayer: Fix styling to make sure long titles will be truncated with ellipsis

## 1.14.1

### Patch Changes

- d0136a568: AudioPlayer: added ellipsis to long track names
- 53cb3e28d: Video: Update video control styles to be in sync with Figma designs

## 1.14.0

### Minor Changes

- 55dfd495f: Video: Video player now supports closed captioning

### Patch Changes

- e30d73909: **Hero:** Removed the seam-bridging `box-shadow` on semi-transparent
  card-offsets. With a translucent fill the shadow composited over the card's
  own semi-transparent layer, producing a darker hairline at the offset/card
  boundary on high-resolution screens. This is a visual change to the Hero in
  any package that renders it.
- 259406e97: Dropdown: Prevented focus styling being applied on hover for disabled dropdowns

## 1.13.1

### Patch Changes

- 14aaede60: **SubsiteNav:** Search widget now supports `type: "button"` with an `onClick` handler, in addition to the existing `redirect` and `input` variants.
- 53744c916: Buttons: Update focus handling to remove persistent focus state

## 1.13.0

### Minor Changes

- f7c926ec3: **Dropdown, SearchField, TextInput:** Add a new `size` property that defaults to `large`. Setting `size` to `small` will render new smaller versions. We'll be adding `small` versions to the rest of the form components soon. For the time being, this prop is only available to the React version of the form elements.

### Patch Changes

- 5bee86a45: **TextInput:** Remove textinput.scss in favor of input.scss which has shared styles for all form elements that use text inputs
- 8eab37b70: **SearchField:** reduce padding at the end of the input

## 1.12.0

### Minor Changes

- 4994ea207: Add new colour theme tokens to the `/scss/theme/_foundation.scss` file. Learn more about the [ILO Design System colors](packages/styles/scss/theme/_foundation.scss).

## 1.11.4

### Patch Changes

- Updated dependencies [429094e31]
  - @ilo-org/icons@2.4.1

## 1.11.3

### Patch Changes

- b647b985b: **List:** Update heading and list item styles

## 1.11.2

### Patch Changes

- 1bf3be5ee: **Logo:** Tweak to logo component needed for logo generator to size logos correctly

## 1.11.1

### Patch Changes

- 385f4b98c: **Video:** Fix bug where restarting the player caused play button to resize

## 1.11.0

### Minor Changes

- 70500d207: We have removed the dependecy on the `@ilo-org/themes` package, which will soon be deprecated.
- 2f571182b: **Hero/HeroCard:** Remove theme package variables

### Patch Changes

- 0cc87c1e8: **Notification:** Fixed layout issues and appearance of cta
- beab2eec1: **SearchField:** Refactor to improve styling and performance

## 1.10.2

### Patch Changes

- 8e8765baa: **TableOfContents:** Fix text overlapping arrow icon
- 69a5029d8: **LinkList:** Fix incorrect font-sizes and weights

## 1.10.1

### Patch Changes

- 3bff82092: **Foundation:** Use `em` values instead of percents for `letter-spacing` tokens. See #1708 for details.
- dd5bce4ca: **Video**: fixed fullscreen button icon when fullscreen is enabled
- Updated dependencies [38242132e]
  - @ilo-org/icons@2.4.0

## 1.10.0

### Minor Changes

- f430e7f13: **MainNav**: New main navigation styles;
- 758f543a1: **Cards:** Each card now has a loading skeleton that can be used in React.

  ```tsx
  <Card.Skeleton {...args}>
  ```

### Patch Changes

- 1cfa21a41: **SocialMedia:** Add `spotify`, `apple_podcasts` and `rss` to social media options
- Updated dependencies [450c1901e]
  - @ilo-org/icons@2.3.0

## 1.9.0

### Minor Changes

- 85599c276: An update to `@ilo-org/fonts` has changed the Arabic font from Noto Sans Arabic to Vazirmatn.
- 18ac64c26: This fixes a weird bug with Vazirmatn whereby practically any `letter-spacing` value will cause incorrect glyphs to be rendered. The fix is to override all `letter-spacing` values that we use with other languages to `0`.

### Patch Changes

- e90383924: **accordion:** fix collapsing open/close icon when accordion titles are long.
- a59bbc896: **Dropdown:** Slight changes to color as a result of css refactor, also to align with designs.
- 3d05543f8: **HeroCard:** Minor fixes to typography and spacing
- 67780ea10: Fixed the display of image credit and added theme support to Image component
  **Image:** Fixed image caption and implemented theme support
- 4b4bee4e3: **TableOfContents:** fixed hover behavior for lengthy items
- 6f2fdf93a: **Detail Card:** RTL styles support for the arrow icon
- fc7bb0652: **Richtext:** Increase line-height of h1
  **Blockquote:** Increase line-height of quote text
- 210c25d7d: Implemented mixins for images and image captions and synced components with design.

  **Image:** synced image caption with design

  **RichText:** synced image caption with design

  **Video:** synced image caption with design

- Updated dependencies [85599c276]
- Updated dependencies [f226fd559]
  - @ilo-org/fonts@2.0.0
  - @ilo-org/icons@2.2.0

## 1.8.5

### Patch Changes

- bfb0fdac3: **ScoreCard:** Correctly align cta's to bottom of the card

## 1.8.4

### Patch Changes

- 366192cd7: **Credit** & **Navigation:** Remove broken icons
- f0f6468df: **Loading:** Update styles and add `dark` theme

## 1.8.3

### Patch Changes

- 698e54099: **ScoreCard:** Fix small layout issues in ScoreCard with size `simple`

## 1.8.2

### Patch Changes

- 746eff08a: **Link:** Align styles with designs and fix appearance in `dark` theme.

## 1.8.1

### Patch Changes

- bae6e5b67: **RichText:** Add basic support for `dark` theme
- 09698a437: **Form:** Form element wrappers '.ilo--form', '.ilo--fieldset' and '.ilo--form-control' now support `dark` theme. The default configuration for `theme` remains `light`.
- 2ec653271: **DetailCard:** Dark theme fixes
- cf345502b: **FeatureCard:** Ensure image takes up full container even if it's not 16x9
- 336c02945: **Breadcrumb:** Enable `dark` theme
- 6c671d7c8: **Pagination:** Correctly supports `dark` theme
- 9b681708e: **DataCard:** Match styles applied to designs.

## 1.8.0

### Minor Changes

- aac20fcb0: **Nav:** Remove styles for dynamic subsite name in Nav.

### Patch Changes

- aac20fcb0: **LanguageToggle:** Accessibility improvements
- 1bc3951da: **SubsiteNav:** Update styles and fix some accessibility issues
- a54793235: **ScoreCard:** Fix dark theme issues and minor style issues

## 1.7.3

### Patch Changes

- 20d48f5a3: **Callout:** Fix unreadable background color and some other minor issues

## 1.7.2

### Patch Changes

- 264a5ebf3: **PromoCard:**

  - Correct `font-size` in mobile view and when `size` is set to `narrow`
  - Refactor and correct sizing and layout

- 2f7dab95a: **ScoreCard:** Corrected typography
- 3041e7607: **Card:** Fix the color of card titles
  **Profile:** Fix the color of link titles
- b648f80f5: **Tag:** Fix hover color when `tagType` is `reset`
- 6366c87e6: **Card:** Change intro font size
  **DetailCard:**

  - Make card full width in mobile view
  - Fix font styles

- 8069f6fbd: **CardGroup:** Allow to set the width of cards that it contains

## 1.7.1

### Patch Changes

- a50d0ad83: **DetailCard:** Fix bug that distorted image width

## 1.7.0

### Minor Changes

- a748e1247: **Tabs:** Now supports `dark` theme

### Patch Changes

- 92d199971: - **LinkList:** Change width
  - **Button:** Add submit prop
  - **DataCard:** Can receive `copy` as ReactNode
  - **Dropdown:** Can receive default value
  - **Tabs:** Can receive custom `className`
- 105d40f7a: **Profile:** Fix dark theme link hover background color

## 1.6.2

### Patch Changes

- 6082b9eae: minor adjustments for the SSR support

## 1.6.1

### Patch Changes

- a0af0f6bf: **Tag:** Make sure disabled tags can't be actioned when they are links

## 1.6.0

### Minor Changes

- 1f1160f94: **Status:** Introducing a new component that can be used to show the status of an event or other changing item of content.
- 1f1160f94: **Tags/Tag:** Complete refactor with some impact on usage and appearance:

  - The `defaultActive` setting of `Tag` is deprecated in favor of `disabled`, which will override it if both are used. `defaultAcive` should no longer be used going forward.
  - The `iconPosition` setting of `Tag` is removed. The icon will now be rendered after the label according to the `direction` context.
  - The `showIcon` setting and `elementId` field of `Tag` are now correctly passed from `Tags` to `Tag`.
  - The `Tag` component is moved into its own folder `@components/tag`
  - All JavaScript for `Tag` is removed, it's now rendered entirely on the server.
  - Documentation for using the `tag` alone has been added to Storybook.

- 525322e47: **Score Card:** Introduce new card for showing details about events with changing status.

### Patch Changes

- 5da6ec816: **Button:** Fix issues affecting icon sizing and positioning
- ea11b2f23: **MultiLink Card:** Fix bug that caused the MultiLink Card to continue being rendered in two columns when there was no image and `size` was set to `wide` or `fluid`.
- 99a2429bb: **Card:** Refactor shared card styles and adjust settings for Score Card
- a2e0e1498: **Cards:** Fix various styling issues with cards
- c69acd279: **Profile**

  - Implement `size` setting which was missing.
  - When `size` is `small`, the Profile does not show a `role`, `description` or `link`
  - Adjust styles and layout to sync with design changes
  - Fully implement `dark` theme

- 177e8adce: Add medium font weight
- 274984e76: **Status:** Fix sizing bug
  **Tag:** Fix sizing bug
- 584d975a2: **Detail Card:** Refactor styles and update appearance

## 1.5.0

### Minor Changes

- 1d9596ea3: **SubsiteNav**: A brand new component to handle the various navigation use cases, with two `compact` and `complex` modes. It replaces the old `LocalNav` component.
  **ContextMenu**: Now supports rendering into a react portal
  **LocalNav**: Deprecated in favor of `SubsiteNav`

### Patch Changes

- 1f428b504: **LanguageToggle:** Fix accessibility issues and BEM classnames
- 9fdfb26cf: **Video:** Fix volume button not appearing

## 1.4.0

### Minor Changes

- 7d41bcb13: **LanguageToggler:** A new stand-alone component for setting languages

### Patch Changes

- 4084b9adc: **Multilink Card:** This fixes image sizing and spacing within the card so that the image will always appear in a 16x9 box regardless of the orientation. It also adds a white and blue theme that can be used to add different background colors to the card.
- 67995d20c: **Feature Card:** Fix some bugs that occured using dark theme
- 47f56d71f: **SocialMedia:** Add icons for Bluesky, Weibo and WeChat.
- 74929064d: **Blockquote:** Creates a new standalone component for the Blockquote which was already available as a styled element in **Richtext** but can now be used separately on its own. This also adjusts the styles of the Blockquote in line with design changes.
- 16e30c518: **List:** Fix spacing and alignment between list items
- Updated dependencies [79857079d]
  - @ilo-org/icons@2.1.0

## 1.3.4

### Patch Changes

- 46abf411f: Fix breadcrumb showing multiple chevrons in RTL
- 2bd377203: Factlist card now appears correctly when dark theme is set
- 2bd377203: List has a dark theme property which correctly determines text and bullet color
- 19d169619: Fix the alignment between ordered and unordered lists

## 1.3.3

### Patch Changes

- 7f86da271: added tab improvements by base theme
- 8c8bc2bd3: adjusted horizontal rule styles
- 41117516c: updated link decoration color
- 75e30e1b0: adjusted fontsize for the narrow promo card

## 1.3.2

### Patch Changes

- 76d200189: reworked linklist icon placement

## 1.3.1

### Patch Changes

- eac2922b5: Fixed pagination not rendering correctly and allowing clicks on disabled links

## 1.3.0

### Minor Changes

- 058345637: - Replaces all of the icons in the Icons package and replaces them with standardised versions that are all the same size, with the minor exception of the `Quote` icon. This required sizing changes to icons and affects the appearance of many components.
  - Pattern definitions for `modal` and `tabs` were adjusted to use the new icon settings.
- 57715d1ce: - Harmonize spacing in Richtext component with designs. This will have a sligh impact on the appearance of RichText content.
  - Add a utility class for responsive embed videos. Simple wrap `<iframes>` with an an element and give it a `.responsive-video-embed` class to make the embed responsive.

### Patch Changes

- Updated dependencies [058345637]
  - @ilo-org/icons@2.0.0

## 1.2.3

### Patch Changes

- 340494e61: Replace deprecated gulp-cssnano with cssnano via postcss for minifying production stylesheets
- 340494e61: fixed tooltip placement divison
  - @ilo-org/icons@1.1.0

## 1.2.2

### Patch Changes

- 2c2813c0a: Make image optional in multilink card
- e6d93b5ab: Fixes the logo grid sizing so that wide, narrow logos take up more of the available space.
- Updated dependencies [a318aa4e6]
  - @ilo-org/icons@1.1.0

## 1.2.1

### Patch Changes

- Updated dependencies [72159bb1a]
  - @ilo-org/fonts@1.0.0
  - @ilo-org/icons@1.0.0

## 1.2.0

### Minor Changes

- 7558808c2: Font family declarations are now made using tokens set in the style foundation file rather than using tokens from the themes package.
- 7558808c2: Chinese and Japanese font family declarations are now set using foundation variables based on the global lang attribute (e.g., <html lang="zh">). Previously, we relied on fallbacks in a universal font-family value, which caused some Chinese characters to be rendered in Japanese.

### Patch Changes

- 66a0bc4c2: Fix icon position to properly align with button label
- 66a0bc4c2: CSS housekeeping for button component
- 963ca6f0b: CSS housekeeping for callout component and sync styles with design
- Updated dependencies [d560f1a86]
  - @ilo-org/themes@0.9.1

## 1.1.1

### Patch Changes

- 97dbd5fd2: Include theme variable definitions in main css bundle

## 1.1.0

### Minor Changes

- f8e19c9af: Add foundation file for the new theming

## 1.0.8

### Patch Changes

- 201fde019: Fix multi-line link decoration from breaking in RichText component

## 1.0.7

### Patch Changes

- f76f43a5f: Improve accordion expanded interactions by refactoring active and hover states
- dd519d704: Add appropriate margin to iframes in richtext

## 1.0.6

### Patch Changes

- e3e9d14a5: Refactor legacy twitter social media icon with the new X icon
- a514679a8: Add new option to change size of icon in the social media component
- Updated dependencies [e3e9d14a5]
  - @ilo-org/icons@0.4.0

## 1.0.5

### Patch Changes

- 222e46d61: Fix accordion text moving inside panel when it is expanding by having constant padding when it is both closed and open
- c80b5ea55: Clean up unused functions,mixins,maps,variabls or keyframes in animation/function/mixin files

## 1.0.4

### Patch Changes

- 0c695f735: Make sure Breadcrumb stays within its container

## 1.0.3

### Patch Changes

- 878ce3fc0: Refactors the Breadcrumb Twig template. The `home` field will soon be deprecated, it will still work, but users should switch to passing in all of the links to the `links` field. The first `link` will be rendered as a house icon. This also fixes several accessibility issues with the Breadcrumb, including adding a `buttonlabel` prop for the context ellipsis that appears when the Breadcrumbs are collapsed.
- 680c0b71c: Change Context Menu from an unordered to an ordered list
- 7a37d7e6d: Clean up accordion styles and use standard class names
- Updated dependencies [7a37d7e6d]
  - @ilo-org/themes@0.9.0

## 1.0.2

### Patch Changes

- 990deb1b5: Reduce the sharpness of the edge of the language switcher button as it becomes too sharp during the hover effect
- 329e927cb: Fix long breadcrumb links not wrapping correctly on small devices
- ce1bd16a6: Better solution for keeping tab labels on one line
- 66a22bd35: In tabs, make sure long label doesn't cover up icon
- Updated dependencies [fdf83a353]
  - @ilo-org/fonts@0.2.2

## 1.0.1

### Patch Changes

- 5e1e3bc22: Fix accordion button text overlapping plus/minus icon
- 597e7cc74: Fix Hero responsive layout
- 7bc83b731: Showing tabs titles always in one line.

## 1.0.0

### Major Changes

- 1a5f3b3a0: 🎉 Version 1 Release

### Patch Changes

- 86850a6b7: Address accessibility issues with the heading order of cards by changing the default element used to render the title from an `<h3>` to `<p>`. Additionaly add an optional prop that allows for configuration of the title element if needed.
- 7165c322e: Fix tab navigation order and accessibility issues in navigation component

## 0.16.1

### Patch Changes

- f1f08712a: Re-set files field in package.json of the package rather than at the monorepo root
- Updated dependencies [f1f08712a]
  - @ilo-org/fonts@0.2.1
  - @ilo-org/icons@0.3.1
  - @ilo-org/themes@0.8.1

## 0.16.0

### Minor Changes

- 977e15006: Fixes a bug where some distribution assets weren't getting included in Design System packages while a lot of non-essential development assets were. At the same time, this removes some `src` directories from the packages which some consumers might have been using.

### Patch Changes

- 3ceaceaa3: Add spacing within articles in rich text
- 13bcd92df: Make cornercut transparent in pullquote
- 8e6c502a7: Fixes some layout issues in List that caused parts of the list item numbers to get chopped off in ordered lists when they were rendered in containers with hidden overflow, as well as some incorrect rendering in RTL layouts.
- f5a78ab73: Fix profile hover in dark mode in text card
- d0a08d7c3: Fix incorrect heading styles in richtext
- Updated dependencies [977e15006]
  - @ilo-org/fonts@0.2.0
  - @ilo-org/icons@0.3.0
  - @ilo-org/themes@0.8.0

## 0.15.0

### Minor Changes

- 5bc989f5d: removed legacy build dir

### Patch Changes

- 7e1460a88: reoragnised css reset with normalisaiton
- 10dadfad7: Fix design bug in pagination for rtl

## 0.14.2

### Patch Changes

- 94c28eae7: Fix table of contents padding on hover

## 0.14.1

### Patch Changes

- d44ee1021: Normalized video implementation for react
- Updated dependencies [be59e9c1f]
  - @ilo-org/themes@0.7.2

## 0.14.0

### Minor Changes

- 138890e7a: implemented new icon component

### Patch Changes

- ac23bf484: Add clear button to search input field
- 1b9c54f99: Fix alignment in navigation header label and icon

## 0.13.3

### Patch Changes

- 4153f99b5: Removed black bars from youtube ebedded video
- c8de2b695: Fix reset tag button having a bigger height than other tags
- 7472dd625: Fix spacing when the date is not shown in the feature card
- bf4432d7c: Force logo to appear a standard height in Navigation
- 1ed3123ae: Re-implemented video.js styles
- f76a35fdc: Refactor spacing in profile and cardgroup to use new mixin
- a3c872512: separated labels for breadcrumbs
- 056754038: Revise and refactor color names with the same values and remove duplicates and replace where it was used
- 4bbac5457: Fix padding and ending quote missing issue in pullquote
- e1000fbbd: added legacy classname for react video component
- ac58b53d2: Fix breadcrumb getting hidden in small devices
- 51b20d4aa: Remove gap between forward and end button in pagination
- 52eeae214: Refactor default heading styles in richtext
- 709675b79: Refactor text alignment on accordion on small devices and fix rtl design bug
- Updated dependencies [056754038]
  - @ilo-org/themes@0.7.1

## 0.13.2

### Patch Changes

- 16dea2974: Add spacing to iframes in richtext
- 0d0341a3c: Fix padding between arrow and label content in table of contents to prevent overlap

## 0.13.1

### Patch Changes

- 08a2141cc: Refactor link hover bottom border
- dea2d0a07: Fix link position on RTL on feature card

## 0.13.0

### Minor Changes

- 6fe60e0d6: Add a `gap` setting to the hero card that allows the developer to set an optional background color on the entire Hero,
  which fills the "gap" between the bottom of the Hero Card and the bottom of the hero image when `align` is set to `bottom` or `baseline`. Options are `transparent`, `white`, `light` and `dark`.

### Patch Changes

- df7080c80: Used popper library to handle tooltip
- c5eaabd55: Support RTL for accordion
- 720825342: Fix accordion spacing
- 6f86e7a94: Add margin to accordion to prevent overflow
- 94b03b9be: Make card animations smoother
- c54ce9923: Fix Breadcrumb spacing vis-a-vis Hero
- 9ed7b873d: build(deps-dev): bump postcss from 8.4.21 to 8.4.31
- c173ec9f8: Tweak breadcrumb spacing, particularly in RTL

## 0.12.0

### Minor Changes

- ed548bcfc: Truncate text of breadcrumbs when it exceeds 40 chars
- bf1ec0843: Truncate long text in tags

### Patch Changes

- 34c8c9a8f: Refactor RTL style using dir in Breadcrumb
- 05a5a4b84: Refactor RTL style using dir in image and caption
- cf4d43446: added hover effect for anchor item inside indented linked list
- e8cec8dfc: Refactor RTL style using dir in linklist and fix style bug
- 045602383: Hero caption should appear above the hero card when justify is set to offset
- 5e051fc7a: corrected promo card spacing
- d74847eff: Refactor RTL style using dir in cards
- b04dd21bb: Refactor RTL style using dir in navigation
- 060748c0f: Refactor rtl style using dir in text area
- ff62947c3: Refactor RTL style using dir in dropdown
- 02a0e177e: Use dir="rtl" to manage RTL layouts in Hero and correctly position RTL Hero Caption
- a010a5077: reworked media components with new spacing utility
- 9b960abc2: Update Detail Card spacing
- 55f0c47aa: Added chained hover effect for video play button
- 30b275924: Support rtl in statcard
- 690efdabb: Refactor rtl style using dir in table of contents
- e48c3cdbd: reworked spacing values for content category and fix design bugs.
- 01c4126c2: reworked spacing for user interface and transition components
- 309733cdd: reworked spacing values for form category and fix design bugs.
- 2b02101ef: Refactor rtl to use dir in richtext
- 4a5afb00e: refatored bare padding values with new spacing tokens for card components
- aa4dce006: Refactor RTL style in tag
- 1794fc434: Fixed hover state styling in tab button
- c885bf0cd: reduced play button size for ended video
- ea4ac05ea: rewroked spacing for navigation components
- 3be0a12ac: reduced padding for accordion inner panel
- f0dbaa608: Update intro spacing for all cards
- b976f7221: Fix ol showing icon instead of numbers
- ca463b9b7: added full width on mobile viewport for affected cards
- 6d089ba7f: Set box-sizing in fieldsets
- ec4cec224: Refactor RTL style using dir in seachfield
- a8ce5d3fc: Make sure form elements have box-sizing: border-box
- bec744d2e: Refactor rtl to use dir in social media
- 6be769d3f: Refactor rtl to use dir in video
- 5df8f748a: fixed text input invalid state
- ee17a3bd2: Top spacing should be removed in hero card when there is no image
- cfba6422c: Make sure Breadcrumb shows first link when condensed with ellipses
- 03d0b6549: reworked spacing for feedback components
- b972abe2e: Fix bug where long Hero titles would stretch the Hero Card when set to justify start, ignoring the size property of the card.
- 1e58f9c7d: Allow added offset for Hero Card when justify is set to offset
- f0e5b51b9: Add blue border on Text Card hover
- 76db527a0: Refactor RTL style using dir in tabs
- 70c645779: Refactor RTL style using dir in herocard
- 86189a0d7: Update card crop shadows
- Updated dependencies [4522e79de]
- Updated dependencies [bf1ec0843]
- Updated dependencies [ccdb35c99]
- Updated dependencies [5df8f748a]
- Updated dependencies [ee17a3bd2]
  - @ilo-org/themes@0.7.0

## 0.11.2

### Patch Changes

- 9b1d93031: Fix various styling issues with the Profile.
- 632a16fcf: Prevent horizontal scrollbar from appearing in Tab content in some browsers
- b8e8265ce: Fix nav logo no appearing in Firefox
- 7dedac6dd: Fix Callout styles
- 8d912f712: Make the accordion function properly inside a modal window. This also smoothens animations and simplifies the accordion styles.
- 50ed7febf: Align source to the bottom of Stat Cards
- 44e42762f: fixed input border-radius on iOS Safari
- Updated dependencies [1f7525b0d]
  - @ilo-org/fonts@0.1.2

## 0.11.1

### Patch Changes

- Updated dependencies [78f48eff5]
- Updated dependencies [03b3c26e4]
  - @ilo-org/fonts@0.1.1

## 0.11.0

### Minor Changes

- b7fcf3426: Data Card dataset field takes an optional `cta` argument that renders a list of secondary buttons with possible headline

### Patch Changes

- 27624a076: Correct spacing in Data Card

## 0.10.6

### Patch Changes

- 266671491: Hero Card and Breadcrumbs get their padding-inline-start value from a CSS variable calculated in the Hero
- 244fae9db: Prevent artifact from appearing between the Hero Card and the card offset space in Chrome
- 1a6d0671f: Align Hero Card content with main body content when `justify` is set to `start` or `offset`
- 371faf0fb: Fix alignment of Hero Card content in RTL layouts

## 0.10.5

### Patch Changes

- 2c4331403: Set opacity with decimals instead of percents to prevent cssnano from clamping values at 1%.
- Updated dependencies [2c4331403]
  - @ilo-org/themes@0.6.1

## 0.10.4

### Patch Changes

- 477ccf7c0: Prevent cssnano from re-setting z-indexes during compilation of stylesheets

## 0.10.3

### Patch Changes

- 0e2e0a039: Update container margins top and bottom auto that cause issues.

## 0.10.2

### Patch Changes

- ee517d0f2: Add margin bottom to the pagination.
- 71002bcde: Correctly centers Hero Card when it's justify centred by taking into account the width of the caption
- 703bc66a6: Offset Hero Card from the edge of the window so it lines up with content in the main content area
- 9be1cd23e: Breadcrumbs in the Hero should be aligned with the main content area
- Updated dependencies [ad52c6442]
  - @ilo-org/themes@0.6.0

## 0.10.1

### Patch Changes

- c3b0e6def: In Form Controls, fix the arrangement of elements (label, input, helper and upload list), especially in the case of the File Upload
- 39ff32a91: Fix appearance of Radio buttons in Firefox
- 0488bc66e: Fix padding in Hero Card
- c86fa4f33: Fix tooltip icon appearing in the wrong color. This adds a new parameter `icontheme` for the tooltip, which defaults to light.
- Updated dependencies [0488bc66e]
  - @ilo-org/themes@0.5.1

## 0.10.0

### Minor Changes

- 6c4ebfeb3: Add layout .`container` class with theme values for maxWidth and padding that automatically center itself in its container.

### Patch Changes

- 1e18e0ca9: Fix RTL styles for social media component
- ad590b833: Use container class to set max widths and padding for Navigation
- e575c2973: Fit content in the footer inside a 1300px max-width container
- e575c2973: Various style fixes in the Footer including to RTL layouts
- Updated dependencies [73640499b]
  - @ilo-org/themes@0.5.0

## 0.9.2

### Patch Changes

- Updated dependencies [3290283dd]
  - @ilo-org/themes@0.4.0

## 0.9.1

### Patch Changes

- 5a4a7255a: Fix navigation spacing and styles
- 5a4a7255a: Fix grid spacing between form control elements
- Updated dependencies [5a4a7255a]
  - @ilo-org/themes@0.3.0

## 0.9.0

### Minor Changes

- 897fe5766: This release includes refactored form components and styles. Whereas before, the Form component took all of the props for all of the form components itself and determined which to render based on data, this release exposes all of the individual form components directly to the developer. The Form component is refactored as a simple wrapper around an HTML form element, which includes a `theme` prop modifying the label and text colors for use on dark backgrounds. Otherwise, it simply provides a layout for different form elements. The Fieldset is used as a layout wrapper to group multiple related form components together, especially theRadio and Checkbox, for which it can also handle error messages. All form components provide access to the underlying form element (usually an `input`) via a `ref` prop.

### Patch Changes

- 897fe5766: fix label/icon misalignment issue
- 897fe5766: Fix error styles for radio buttons

## 0.8.4

### Patch Changes

- 58bc8ff88: Ensure cards in card group take up full width of card group and always have the same gap
- 58a708c3a: Ensure Hero can expand to the full width of its container

## 0.8.3

### Patch Changes

- cefc8690e: Correctly apply max-width to card wrappers

## 0.8.2

### Patch Changes

- 270805a67: Avoid card wrappers getting stretched beyond the width of the actual component
- 9ed7f815a: Cards should have white background by default
- c81b76d1a: All cards in card group should be the same height.
- bffee71ef: In Feature Card, push dates and ctas to the bottom of the card

## 0.8.1

### Patch Changes

- 5887810c3: Feature Card, prevent image from distorting

## 0.8.0

### Minor Changes

- 9edcc451f: Add 2-column layout for Data Cards. `columns` setting allows users to choose preferred layout option.

### Patch Changes

- 9edcc451f: Fix spacing in data card to match designs

## 0.7.2

### Patch Changes

- 0cb90a388: Prevent caption from appearing on top of hero card when it's aligned bottom and justified start
- b0797d2f9: Fixes RTL styles in hero. As for other components, adding the `right-to-left` class to any parent of Hero now correctly renders the RTL styles.

## 0.7.1

### Patch Changes

- 0fd4b60df: - In Card Group, set `theme` and `type` properties for Cards on Card Group, not on invididual cards
  - Use `cardcount` to determine how many cards should be in a row and how wide they should be.

## 0.7.0

### Minor Changes

- bdeca8720: Refactor the Card Group in line with changes made to the Cards.

  - Width of the cards in the card group are set via a new `size` property that uses the `size` property of the cards in the group.
  - A new `collapsed` property optionally removes the space between the cards so they are touching.
  - A new `justify` property allows the user to horizontally align the cards to the beginning or center, or to the left and right edges of the container.

### Patch Changes

- ba46a3a7d: Complete refactor of card styles.
- bbd9262d1: Fix bug preventing sub-links in multilink card from being clickable
- ee14cd3d3: changed spaces between cards
- b56d55cfd: Cards: fix unlinked text changing colors on hover
- 5022dfc4c: Fix bug where profile in dark themed graphic card had unreadable white text on hover
- bacc0bba7: Fix hero image corner cut
- ba46a3a7d: Use clip-path for cornercuts instead of pseudoelements and svgs
- 652966ab7: Add `fluid` size to cards allowing them to take the full width of their container.

## 0.6.0

### Minor Changes

- c0648530f: Accordion items can now be made scrollable by passing `scroll: true` to the Accordion Panel component.
- 0dc9a8538: Add LogoGrid component which shows a list of logos with an optional link

## 0.5.0

### Minor Changes

- 0f45a7aae: Add styles for new social media component

### Patch Changes

- 0f45a7aae: Remove unneeded styles from footer which are now in social media component
- 2f6b0e73f: added background color white to the content tabs
- Updated dependencies [0f45a7aae]
- Updated dependencies [0f45a7aae]
  - @ilo-org/themes@0.2.0
  - @ilo-org/icons@0.2.1

## 0.4.0

### Minor Changes

- 6a7dbe609: Refactor hero and hero card, expose more options for styling and positioning and remove params that tied layout options to template names
- b498c19c4: Add support for tiktok and flickr social media links in footer

### Patch Changes

- Updated dependencies [5df0bb1a9]
- Updated dependencies [51b4be31a]
  - @ilo-org/icons@0.2.0
  - @ilo-org/themes@0.1.16

## 0.3.5

### Patch Changes

- 11801070b: Change request for videojs player to be able to work with Youtube videos.
- 1b942833b: Remove max-width for the video component. Not needed.

## 0.3.4

### Patch Changes

- ee2e53f51: Fix bug where whole nav disappeared when user clicked more button

## 0.3.3

### Patch Changes

- ee859111c: Fix bug where links in language toggle were still clickable even when not showing
- ee859111c: Correct hero card with
- ee859111c: Correctly handle visibility of mobile nav sections when they're covered by other parts

## 0.3.2

### Patch Changes

- be8262383: Use css fonts file for monorepo
- be8262383: Get monorepo fonts from css instead of from sass
- 36960e383: Transpile and export global css for components
  - @ilo-org/icons@0.1.17

## 0.3.1

### Patch Changes

- e5c100219: Correctly export files in styles/css dir

## 0.3.0

### Minor Changes

- 8bc52db6e: Create a new build folder called css which includes both the bundled stylesheets as well as the compiled css for each of the components.

## 0.2.1

### Patch Changes

- bac3cc9d5: Fix bug preventing the sub-brand from rendering with the proper font size on some mobile browsers

## 0.2.0

### Minor Changes

- c24a5f721: Adds responsive logo component and styles

### Patch Changes

- 2aa1f1cc6: feat/react: Implementation of Card and CardGroup components
- 2aa1f1cc6: enable profile to be themeable and address a few minor style issues

## 0.1.19

### Patch Changes

- 1405b9cbf: Fix logo not appearing in Navigation

## 0.1.18

### Patch Changes

- 2f60e9d92: Correct local navigation styles
- c9413b943: Fix small line showing through nav component diagonal at some viewports

## 0.1.17

### Patch Changes

- Updated dependencies [391687e3e]
  - @ilo-org/fonts@0.1.0

## 0.1.16

### Patch Changes

- @ilo-org/icons@0.1.16

## 0.1.15

### Patch Changes

- 8e24e57fc: We've fixed broken exports from @ilo-org/react and ensured that types are exported properly as well. We've upgraded the @ilo-org/react Storybook project to version 7.0.0-beta. This has required us to decouple the installation and build scripts of the react and storybook projects. It's no longer possible to install dependencies and then build both storybook projects together. Instead, users should run `pnpm react:install` or `pnpm twig:install` before building the respective Storbyook project. This should be fixed when Wingsuit upgrades to Webpack5.
- Updated dependencies [8e24e57fc]
  - @ilo-org/themes@0.1.15
  - @ilo-org/fonts@0.0.7
  - @ilo-org/icons@0.1.15

## 0.1.14

### Patch Changes

- b48b386b8: Local nav color for the background is a setting now
- Updated dependencies [b48b386b8]
  - @ilo-org/fonts@0.0.6
  - @ilo-org/icons@0.1.14
  - @ilo-org/themes@0.1.14

## 0.1.13

### Patch Changes

- 62c3c624e: Bugfixes in multiple components
- 1b29018f0: Adds better React Storybook experience
- 43c2b0026: Cornercut changes to make more consistent across sizes and breakpoints for hero and cards
- Updated dependencies [62c3c624e]
- Updated dependencies [1b29018f0]
- Updated dependencies [43c2b0026]
  - @ilo-org/fonts@0.0.5
  - @ilo-org/icons@0.1.13
  - @ilo-org/themes@0.1.13

## 0.1.12

### Patch Changes

- 94bd642d9: ILOUAT-16: Clicking on the page should close subnav menu
  ILOUAT-26: mobile hamburger click shouldn't auto navigate to inside link
  ILOUAT-27: Menu take over on mobile should be the whole page without the ability to scroll past it
  ILOUAT-37: Subnav pane should properly open when subnav items are focused
- a167b7405: - Border radius for context menu
  - Mobile nav disappear on breakpoint instead of any resize event
  - More List spacing fixes (title item)
  - Breadcrumb on mobile in heroes
  - Bugfixes for feature card on wide mode with list item
  - Add in "Back to main site" link for local nav
- 79e17c5d3: Bufdixes to multiple components
- 7b3813bb1: Bugfixes to multiple components
- Updated dependencies [94bd642d9]
- Updated dependencies [a167b7405]
- Updated dependencies [79e17c5d3]
- Updated dependencies [7b3813bb1]
  - @ilo-org/fonts@0.0.4
  - @ilo-org/icons@0.1.12
  - @ilo-org/themes@0.1.12

## 0.1.11

### Patch Changes

- f7f448c65: Fixes to React radio button, SearchField, add ability to serve different langauge fonts
- f4b7bcb7f: Local nav fixes for mobile
- 0dfb90274: Patchfix for Feature card wide version
- Updated dependencies [f7f448c65]
- Updated dependencies [f4b7bcb7f]
- Updated dependencies [0dfb90274]
  - @ilo-org/fonts@0.0.3
  - @ilo-org/themes@0.1.11
  - @ilo-org/icons@0.1.11

## 0.1.10

### Patch Changes

- fdba39df6: Adjust card widths
- 592c40ae9: Hover fix for data card and breadcrumb for hero
- 3005bb74c: Fixes to Video, Accordion, List, Checkbox, favicon
- b72b8aa9e: Update README; various bugfixes with Table, Footer, Notification, Video, RichText
- d7015e194: - Tag fixes for consistent font size
  - Accordion transition, font size and height fixes
  - Tooltip transition fix
  - Cards padding and anchor the date on feature cards
  - List fix font sizes on mobile
  - Callout fix transition timing
- 6ba8ee615: Documentation for wingusit
- Updated dependencies [592c40ae9]
- Updated dependencies [b72b8aa9e]
- Updated dependencies [d7015e194]
- Updated dependencies [6ba8ee615]
  - @ilo-org/icons@0.1.10
  - @ilo-org/themes@0.1.10

## 0.1.9

### Patch Changes

- 48e7a4ada: - Hero: Breadcrumb add in
  - Cards: Video icon for feature and external link option
- 2bfdfd356: Fixes to Hero, Cards components
- Updated dependencies [48e7a4ada]
  - @ilo-org/icons@0.1.9
  - @ilo-org/themes@0.1.9

## 0.1.8

### Patch Changes

- 069cd8eaf: FIxes to cards
- a76395618: ESC exits out of toggle menus in the nav
- 8cd74234c: Bugfixes to Tag, Tooltip, Callout, Checkbox, LinkList
- Updated dependencies [069cd8eaf]
- Updated dependencies [a76395618]
- Updated dependencies [8cd74234c]
  - @ilo-org/themes@0.1.8
  - @ilo-org/icons@0.1.8

## 0.1.7

### Patch Changes

- 84fd6bc7d: Bugfixes with several components
- 6e470111a: Nav, Card and Hero fixes for QA
- Updated dependencies [6e470111a]
  - @ilo-org/icons@0.1.7
  - @ilo-org/themes@0.1.7

## 0.1.6

### Patch Changes

- b65d5c4c1: Various bugfixes
- 487778036: CHangeset wasn't detected by github
- ab6c0a1c7: Set all packages to rely on latest fixed version of other internal packages
- d2b78bb88: Right to left for Profile component
- dd2b3ece6: YHet another changeset, perhaps something is broken with changesets
- Updated dependencies [b65d5c4c1]
- Updated dependencies [ab6c0a1c7]
  - @ilo-org/icons@0.1.6
  - @ilo-org/themes@0.1.6

## 0.1.5

### Patch Changes

- a3bd6c73c: Bugfixes for Form, Loading components
- aa8469ceb: Remove testing code from hero and add RTL style for tags
- da45da834: Bugfixes in several components
- 539894a90: Hero fixes for RTL and lack of image
- 22bda9fb8: Rename tagset to Tags to match other components and work as an npm package
- Updated dependencies [aa8469ceb]
- Updated dependencies [539894a90]
- Updated dependencies [22bda9fb8]
  - @ilo-org/icons@0.1.5
  - @ilo-org/themes@0.1.5

## 0.1.4

### Patch Changes

- a8e627c45: Bugfixes in Form and Footer, and right-to-left styling for Form
- 9d25aa0e8: QA bugfixes for Nav Hero and Callout
- Updated dependencies [a8e627c45]
- Updated dependencies [9d25aa0e8]
  - @ilo-org/icons@0.1.4
  - @ilo-org/themes@0.1.4

## 0.1.3

### Patch Changes

- 774682316: Card fixes such as font sizes and some slight tweaks to make sure all the data is displayed
- 2d7d8114a: Bug fixes and right-to-left stlying for rich text, tabs, image and credit components
- 04fe60f9f: Mostly design bugfixes across multiple components
- Updated dependencies [774682316]
- Updated dependencies [2d7d8114a]
- Updated dependencies [04fe60f9f]
  - @ilo-org/icons@0.1.3
  - @ilo-org/themes@0.1.3

## 0.1.2

### Patch Changes

- a84c36d: Navigation RTL styles and design QA
- Updated dependencies [a84c36d]
  - @ilo-org/icons@0.1.2
  - @ilo-org/themes@0.1.2

## 0.1.1

### Patch Changes

- ce78c7a: Accordion, Callout and Hero minor bugfixing and RTL styling for Cards

  - Added sizes for cards, certain cards have different padding or styles for wide/standard/narrow
  - Changed the parameters for cardgroups, removing settings and adding type to denote variant of card
  - Changed the way cornercut and dark settings work, including a :not selector for cards that do no utilize those features

- 04c5c4e: - Fix some narrow/wide styles for multilink
  - Use px-to-rem
  - Overflow on hero images
  - max-width on mobile logos
- 1a7ac4f: Bugfixes for several components
- 2aa4aed: Bugfixes to Footer and Table components
- Updated dependencies [ce78c7a]
- Updated dependencies [04c5c4e]
- Updated dependencies [1a7ac4f]
- Updated dependencies [2aa4aed]
  - @ilo-org/icons@0.1.1
  - @ilo-org/themes@0.1.1

## 0.1.0

### Minor Changes

- 6bf0e10: Use context menu for language switcher and wingsuit setup for local nav

### Patch Changes

- Updated dependencies [6bf0e10]
  - @ilo-org/icons@0.1.0
  - @ilo-org/themes@0.1.0

## 0.0.3

### Patch Changes

- ab6fd1b: fix(monorepo): update docs and fix css affecting templating
- b68f6fb: Remove styles for cardgroup that should be template styles

## 0.0.2

### Patch Changes

- b61692a: CSS should default to assuming fonts are being loaded via a server rather than by means of the monorepo
- Updated dependencies [b61692a]
  - @ilo-org/fonts@0.0.2
