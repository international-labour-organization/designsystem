# @ilo-org/twig

## 1.21.0

### Minor Changes

- 4348a6c: **MegaNav:** New navigation with a mega menu, composed from parts inside `meganav.twig`. Each `parts/item.twig` renders where it is written, its `panel` block holds up to three `parts/column.twig` or markup of your own. The links of `parts/links.twig` are collected, so items that don't fit the bar move under "More" and the mobile drawer lists the same links. New `transparent` option for a header over an image

  **Maestro:** The Storybook Drupal global now provides `Drupal.attachBehaviors`, so components can start content they add after the first render the same way as in Drupal. MegaNav uses it for its mobile drawer

### Patch Changes

- Updated dependencies [4348a6c]
  - @ilo-org/styles@1.21.3
  - @ilo-org/maestro@2.1.0

## 1.20.0

### Minor Changes

- 2a22353: **Icons:** Add `edit` and `delete` icons

### Patch Changes

- Updated dependencies [2a22353]
  - @ilo-org/icons@2.5.0
  - @ilo-org/styles@1.21.2

## 1.19.2

### Patch Changes

- Updated dependencies [f53d222]
  - @ilo-org/styles@1.21.1

## 1.19.1

### Patch Changes

- Updated dependencies [f524a5a]
- Updated dependencies [16b1762]
  - @ilo-org/fonts@3.0.0
  - @ilo-org/styles@1.21.0

## 1.19.0

### Minor Changes

- 71c7733: **PromoCard:** New optional `image` prop. The image bleeds to the edges of the card above the content at 16:9, and sits beside it in `wide` and `fluid` cards from `md`.

### Patch Changes

- 70063ff: Search: Fixed close icon color
  Tag: Fixed close icon color
- 70063ff: Cards: Fixed color of date text
  Table: Fixed chevron color
  Promocard: Fixed cornercut position in RTL layouts
  Foundation: Added --ilo-color-dark-icon-brand-stronger
- f816dab: Video: Fixed the controls staying visible over the subtitles after the pointer leaves the player. Subtitles now move above the controls while the controls are visible
- Updated dependencies [71c7733]
- Updated dependencies [70063ff]
- Updated dependencies [f816dab]
  - @ilo-org/styles@1.20.0

## 1.18.2

### Patch Changes

- 827e2bc: **DataCard:** Two-column cards are no longer indented on mobile; they use the same padding and corner cut as one-column cards
- be843d0: **FeatureCard:** The image no longer shows a hairline at its edge when the card sits on fractional pixels
- Updated dependencies [827e2bc]
- Updated dependencies [aea069a]
- Updated dependencies [be843d0]
  - @ilo-org/styles@1.19.2
  - @ilo-org/maestro@2.0.0

## 1.18.1

### Patch Changes

- Updated dependencies [b04a728]
  - @ilo-org/styles@1.19.1

## 1.18.0

### Minor Changes

- 552dd62: **SocialMedia**: Icons in the light theme now appear as ILO blue instead of grey.

### Patch Changes

- e219a00: **Loading:** The background of the Complete state in the dark theme is now ILO blue
- Updated dependencies [552dd62]
- Updated dependencies [e219a00]
- Updated dependencies [24f9e73]
- Updated dependencies [ea7f0ce]
  - @ilo-org/styles@1.19.0
  - @ilo-org/maestro@1.0.3

## 1.17.1

### Patch Changes

- 41a27b3: - Hero: added defaults for `justify` (`start`), `align` (`baseline`), `postersize` (`large`) and `cardsize` (`small`), `theme` and `background` fall back to `dark` and `solid` when the hero card sets none
  - Hero card: added defaults for `theme` (`dark`) and `background` (`solid`)
  - Card: added a default `type` (`feature`)
  - Data card, detail card: added a default `size` (`narrow`)
  - Fact list card: added defaults for `size` (`narrow`) and `theme` (`dark`)
  - Multi-link card: added defaults for `size` (`standard`) and `alignment` (`left`)
  - Promo card: added a default `theme` (`light`)
  - Stat card: added defaults for `size` (`standard`) and `color` (`blue`)
  - Text card: added defaults for `size` (`narrow`) and `theme` (`light`)
  - Callout: added a default `alert` (`info`)
  - Notification: added defaults for `placement` (`dialog`) and `type` (`info`)
  - Link list, logo grid: added a default `theme` (`light`)
  - Profile: the name and role now render when `size` isn't set (defaults to `large`)
  - Icon: added defaults for `size` (`24`) and `color` (`#000000`)

## 1.17.0

### Minor Changes

- 8576d22: Hero: added a `fetchPriority` prop (Twig: `fetchpriority`) that loads the hero image with `high` priority by default

### Patch Changes

- Updated dependencies [4cafb2a]
- Updated dependencies [3e1aa43]
  - @ilo-org/styles@1.18.0

## 1.16.1

### Patch Changes

- 8bf7f2f: Declare `@ilo-org/styles` as a runtime dependency again. Both packages ship the compiled styles in their build output, so this keeps them in step with every styles release.

## 1.16.0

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

## 1.15.0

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

### Patch Changes

- Updated dependencies [d181e58]
  - @ilo-org/styles@1.16.0

## 1.14.1

### Patch Changes

- a61a59e: RichText, List: fixed vertical alignment of RTL list bullets on multiline items
- Updated dependencies [a61a59e]
  - @ilo-org/styles@1.15.1

## 1.14.0

### Minor Changes

- 8557be2: FormControl: added asteriks to form labels when they are required
- 69b1b79: Video: implemented theme support

### Patch Changes

- 0913d19: DatePicker: set default text color
  FileUpload: set default text color
  NumberPicker: set default text color
  SearchField: set default text color
- 9c45adb: Button: fixed button content color while focused
- d146a79: Profile: fixed content alignment when avatar is absent
- 7997326: Icon: fixed element size before svg is loaded
- Updated dependencies [f8e5714]
- Updated dependencies [0913d19]
- Updated dependencies [8557be2]
- Updated dependencies [9c45adb]
- Updated dependencies [69b1b79]
- Updated dependencies [d146a79]
  - @ilo-org/styles@1.15.0

## 1.13.2

### Patch Changes

- f2e25d9: Updated dependencies (pnpm-lock.yaml refresh).

  Pinned the transitive dependency `human-id` to 4.1.1 via a pnpm override in the root `package.json`. Newer versions (4.2.0+) are ESM-only and crash `@changesets/write` (and therefore `npx changeset`) with `ERR_REQUIRE_ESM`, since it still loads `human-id` via CommonJS `require()`. The override can be removed once changesets ships a release that imports `human-id` as ESM.

- Updated dependencies [f2e25d9]
  - @ilo-org/maestro@1.0.2
  - @ilo-org/styles@1.14.3
  - @ilo-org/brand-assets@1.0.2
  - @ilo-org/fonts@2.0.1
  - @ilo-org/icons@2.4.2

## 1.13.1

### Patch Changes

- fe028afa7: AudioPlayer: Fix styling to make sure long titles will be truncated with ellipsis
- Updated dependencies [fe028afa7]
  - @ilo-org/styles@1.14.2

## 1.13.0

### Minor Changes

- 5dad8c44a: Video: Supports closed captioning

### Patch Changes

- d0136a568: AudioPlayer: added ellipsis to long track names
- 53cb3e28d: Video: Update video control styles to be in sync with Figma designs
- Updated dependencies [d0136a568]
- Updated dependencies [53cb3e28d]
  - @ilo-org/styles@1.14.1

## 1.12.8

### Patch Changes

- e30d73909: **Hero:** Removed the seam-bridging `box-shadow` on semi-transparent
  card-offsets. With a translucent fill the shadow composited over the card's
  own semi-transparent layer, producing a darker hairline at the offset/card
  boundary on high-resolution screens. This is a visual change to the Hero in
  any package that renders it.
- 259406e97: Dropdown: Prevented focus styling being applied on hover for disabled dropdowns
- Updated dependencies [e30d73909]
- Updated dependencies [55dfd495f]
- Updated dependencies [259406e97]
  - @ilo-org/styles@1.14.0

## 1.12.7

### Patch Changes

- Updated dependencies [14aaede60]
- Updated dependencies [53744c916]
  - @ilo-org/styles@1.13.1

## 1.12.6

### Patch Changes

- 992a7398d: **textinput.twig** now uses `.ilo--input` instead of deprecated `.ilo--text-input`
- 75c6ed884: Updated `eslint` and fixed some new linting errors
- 5bee86a45: **TextInput:** Remove textinput.scss in favor of input.scss which has shared styles for all form elements that use text inputs
- 8eab37b70: **SearchField:** reduce padding at the end of the input
- Updated dependencies [f7c926ec3]
- Updated dependencies [5bee86a45]
- Updated dependencies [8eab37b70]
  - @ilo-org/styles@1.13.0

## 1.12.5

### Patch Changes

- Updated dependencies [4994ea207]
  - @ilo-org/styles@1.12.0

## 1.12.4

### Patch Changes

- Updated dependencies [429094e31]
  - @ilo-org/icons@2.4.1
  - @ilo-org/styles@1.11.4

## 1.12.3

### Patch Changes

- b647b985b: **List:** Update heading and list item styles
- 718776194: **CardGroup:** Make sure `isvideo` gets passed to cards.
- Updated dependencies [b647b985b]
  - @ilo-org/styles@1.11.3

## 1.12.2

### Patch Changes

- Updated dependencies [1bf3be5ee]
  - @ilo-org/styles@1.11.2

## 1.12.1

### Patch Changes

- Updated dependencies [385f4b98c]
  - @ilo-org/styles@1.11.1

## 1.12.0

### Minor Changes

- 990a3586c: We have removed the dependecy on the `@ilo-org/themes` package, which will soon be deprecated.

### Patch Changes

- 0cc87c1e8: **Notification:** Fixed layout issues and appearance of cta
- beab2eec1: **SearchField:** Refactor to improve styling and performance
- Updated dependencies [70500d207]
- Updated dependencies [0cc87c1e8]
- Updated dependencies [beab2eec1]
- Updated dependencies [2f571182b]
  - @ilo-org/styles@1.11.0

## 1.11.1

### Patch Changes

- 014b07f72: **Navigation:** This component will be deprecated in favor of `SubsiteNav` with `type=main`. It will now show a deprecation warning in the console.
- Updated dependencies [8e8765baa]
- Updated dependencies [69a5029d8]
  - @ilo-org/styles@1.10.2

## 1.11.0

### Minor Changes

- 38242132e: **Audioplayer**: We added a new component for playing audio files. Check it out!
- a3b9b7e2f: **PhotoGallery**: We're introducing a new component for displaying collections of photos. Check it out!

### Patch Changes

- d2c64b9d6: We are deprecating the `@ilo-org/utils` package. In this release, we removed the dependency from both the `@ilo-org/react` and `@ilo-org/twig` packages. If you're using `@ilo-org/utils` be aware that it won't be maintained anymore and the values and functions it exported will no longer be used by the Design System.
- Updated dependencies [3bff82092]
- Updated dependencies [dd5bce4ca]
- Updated dependencies [38242132e]
  - @ilo-org/styles@1.10.1
  - @ilo-org/icons@2.4.0

## 1.10.0

### Minor Changes

- c85faa3ce: **MainNav**: New navigation component that will replace the old `Navigation` one
- ac6bccd14: **List**: Dynamic title level support added via `titleLevel` variable (defaults to `h2`).
  **LinkList**: Dynamic title level support added via `titleLevel` variable (defaults to `h3`).
  **SocialMedia**: Dynamic title level support added via `titleLevel` variable (defaults to `h5`).

### Patch Changes

- Updated dependencies [f430e7f13]
- Updated dependencies [450c1901e]
- Updated dependencies [758f543a1]
- Updated dependencies [1cfa21a41]
  - @ilo-org/styles@1.10.0
  - @ilo-org/icons@2.3.0

## 1.9.0

### Minor Changes

- 85599c276: An update to `@ilo-org/fonts` has changed the Arabic font from Noto Sans Arabic to Vazirmatn.

### Patch Changes

- 67780ea10: Fixed the display of image credit and added theme support to Image component
  **Image:** Fixed image caption and implemented theme support
- a0c63938b: **Icon:** Class passing support
  **Detail Card:** RTL arrow icon
- 4b4bee4e3: **TableOfContents:** fixed hover behavior for lengthy items
- Updated dependencies [85599c276]
- Updated dependencies [e90383924]
- Updated dependencies [a59bbc896]
- Updated dependencies [3d05543f8]
- Updated dependencies [f226fd559]
- Updated dependencies [67780ea10]
- Updated dependencies [85599c276]
- Updated dependencies [4b4bee4e3]
- Updated dependencies [18ac64c26]
- Updated dependencies [6f2fdf93a]
- Updated dependencies [fc7bb0652]
- Updated dependencies [210c25d7d]
  - @ilo-org/fonts@2.0.0
  - @ilo-org/styles@1.9.0
  - @ilo-org/icons@2.2.0

## 1.8.6

### Patch Changes

- Updated dependencies [c306f6922]
- Updated dependencies [bfb0fdac3]
  - @ilo-org/brand-assets@1.0.1
  - @ilo-org/styles@1.8.5

## 1.8.5

### Patch Changes

- f0f6468df: **Loading:** Update styles and add `dark` theme
- Updated dependencies [366192cd7]
- Updated dependencies [f0f6468df]
  - @ilo-org/styles@1.8.4

## 1.8.4

### Patch Changes

- Updated dependencies [698e54099]
  - @ilo-org/styles@1.8.3

## 1.8.3

### Patch Changes

- 746eff08a: **Link:** Align styles with designs and fix appearance in `dark` theme.
- Updated dependencies [746eff08a]
  - @ilo-org/styles@1.8.2

## 1.8.2

### Patch Changes

- 5acf809ab: **DetailCard:** Correctly supports dark theme
- ceab17f19: **Form**: Adds a `theme` field that sets the theme for all form elements. Default setting for `theme` is `light`.
- bae6e5b67: **RichText:** Add basic support for `dark` theme
- 336c02945: **Breadcrumb:** Enable `dark` theme
- 6c671d7c8: **Pagination:** Correctly supports `dark` theme
- Updated dependencies [bae6e5b67]
- Updated dependencies [09698a437]
- Updated dependencies [2ec653271]
- Updated dependencies [cf345502b]
- Updated dependencies [336c02945]
- Updated dependencies [6c671d7c8]
- Updated dependencies [9b681708e]
  - @ilo-org/styles@1.8.1

## 1.8.1

### Patch Changes

- c17028c23: - **Nav:** Adds the ability to give the logo a link. This should have been implemented before so is being released as a patch here. See the component docs for information on how to wrap the logo image in a link.
  - **Logo:** Adds a new standalone Logo component. This is primarily intended for internal consumption by other design system components, but a story has been added with documentation nonetheless.

## 1.8.0

### Minor Changes

- 4a718ea43: **Nav:** This version introduces a new `Nav` component which will eventually take the place of [Navigation](https://twig.ui.ilo.org/?path=/docs/components-navigation-navigation--docs). This version implements the `SubsiteNav` variant, which supports `complex` and `compact` navigation menus for subsites. In future versions, it will support the navigation of flagship sites as well, taking the place of [Navigation](https://twig.ui.ilo.org/?path=/docs/components-navigation-navigation--docs) which will be deprecated.

### Patch Changes

- bde0a5ee3: **LanguageToggle:** Can take an optional `className` component
- 4a718ea43: **ContextMenu:** Now accepts `className` field.
- 4a718ea43: **LanguageToggle:** Accessibility improvements
- Updated dependencies [aac20fcb0]
- Updated dependencies [1bc3951da]
- Updated dependencies [a54793235]
- Updated dependencies [aac20fcb0]
  - @ilo-org/styles@1.8.0

## 1.7.4

### Patch Changes

- 24d56f42c: **Accordion:** Fix issue where accordion item icon wasn't getting rendered by default

## 1.7.3

### Patch Changes

- 20d48f5a3: **Callout:** Fix unreadable background color and some other minor issues
- Updated dependencies [20d48f5a3]
  - @ilo-org/styles@1.7.3

## 1.7.2

### Patch Changes

- 4973a9803: **PromoCard:** Remove unused `date` field from pattern definition
- 15ecd11cb: **PromoCard:** Correctly set default `size` as `standard`
- Updated dependencies [264a5ebf3]
- Updated dependencies [2f7dab95a]
- Updated dependencies [3041e7607]
- Updated dependencies [b648f80f5]
- Updated dependencies [6366c87e6]
- Updated dependencies [8069f6fbd]
  - @ilo-org/styles@1.7.2

## 1.7.1

### Patch Changes

- 83c331510: **Card/CardGroup:** Add support for `ScoreCard`
- Updated dependencies [a50d0ad83]
  - @ilo-org/styles@1.7.1

## 1.7.0

### Minor Changes

- a748e1247: **Tabs:** Now supports `dark` theme

### Patch Changes

- Updated dependencies [92d199971]
- Updated dependencies [a748e1247]
- Updated dependencies [105d40f7a]
  - @ilo-org/styles@1.7.0

## 1.6.3

### Patch Changes

- 46a8a7323: **Accordion:** Support configurable anchor tags for accordion items.

## 1.6.2

### Patch Changes

- Updated dependencies [6082b9eae]
  - @ilo-org/styles@1.6.2

## 1.6.1

### Patch Changes

- Updated dependencies [a0af0f6bf]
  - @ilo-org/styles@1.6.1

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

- 9627997bc: **Icon:** Fix bug that prevented component from sizing correctly
- 9df5eecdb: **Feature Card:** Set default values that weren't set before
- 74ec65792: **DetailCard:** Do not show `date` field if `dateExtra` is also used.
- f3d5fde44: **Feature Card:** Updated markup to show additional CTA on its own line beneath the card content
- fa96ab5e8: **Icon:** Add `aria-hidden` attribute so decorate icons won't be perceived by screen readers.
- 5da6ec816: **Button**

  - Set appropriate defaults for button and icon sizing.
  - Add `elementId` field so the element can targetted

- c69acd279: **Profile**

  - Implement `size` setting which was missing.
  - When `size` is `small`, the Profile does not show a `role`, `description` or `link`
  - Adjust styles and layout to sync with design changes
  - Fully implement `dark` theme

- 584d975a2: **Detail Card:** Refactor styles and update appearance
- Updated dependencies [5da6ec816]
- Updated dependencies [1f1160f94]
- Updated dependencies [ea11b2f23]
- Updated dependencies [99a2429bb]
- Updated dependencies [a2e0e1498]
- Updated dependencies [1f1160f94]
- Updated dependencies [c69acd279]
- Updated dependencies [177e8adce]
- Updated dependencies [274984e76]
- Updated dependencies [525322e47]
- Updated dependencies [584d975a2]
  - @ilo-org/styles@1.6.0

## 1.5.0

### Minor Changes

- 9b761264f: **LanguageToggle:** A new standalone component to handle setting languages

### Patch Changes

- Updated dependencies [1f428b504]
- Updated dependencies [1d9596ea3]
- Updated dependencies [9fdfb26cf]
  - @ilo-org/styles@1.5.0

## 1.4.0

### Minor Changes

- 74929064d: **Blockquote:** Creates a new standalone component for the Blockquote which was already available as a styled element in **Richtext** but can now be used separately on its own. This also adjusts the styles of the Blockquote in line with design changes.

### Patch Changes

- 2d99f2d62: **Card:** Removed the basic variant from the pattern definition because it was preventing the other variants from rendering correctly
- 4084b9adc: **Multilink Card:** This fixes image sizing and spacing within the card so that the image will always appear in a 16x9 box regardless of the orientation. It also adds a white and blue theme that can be used to add different background colors to the card.
- 67995d20c: **Feature Card:** Fix some bugs that occured using dark theme
- 8b3cf4ee3: **Data Card:** can only have two columns if `size` is set to `wide` or `narrow`
- 47f56d71f: **SocialMedia:** Add icons for Bluesky, Weibo and WeChat.
- Updated dependencies [79857079d]
- Updated dependencies [4084b9adc]
- Updated dependencies [67995d20c]
- Updated dependencies [47f56d71f]
- Updated dependencies [74929064d]
- Updated dependencies [7d41bcb13]
- Updated dependencies [16e30c518]
  - @ilo-org/icons@2.1.0
  - @ilo-org/styles@1.4.0

## 1.3.4

### Patch Changes

- 2bd377203: Factlist card now appears correctly when dark theme is set
- 2bd377203: List has a dark theme property which correctly determines text and bullet color
- Updated dependencies [46abf411f]
- Updated dependencies [2bd377203]
- Updated dependencies [2bd377203]
- Updated dependencies [19d169619]
  - @ilo-org/styles@1.3.4

## 1.3.3

### Patch Changes

- a0242e580: removed broken types
- Updated dependencies [7f86da271]
- Updated dependencies [8c8bc2bd3]
- Updated dependencies [41117516c]
- Updated dependencies [75e30e1b0]
  - @ilo-org/styles@1.3.3

## 1.3.2

### Patch Changes

- dd8e77ac1: fixed the localnav menu issue for responsive screens
- Updated dependencies [76d200189]
  - @ilo-org/styles@1.3.2

## 1.3.1

### Patch Changes

- Updated dependencies [eac2922b5]
  - @ilo-org/styles@1.3.1

## 1.3.0

### Minor Changes

- 058345637: - Replaces all of the icons in the Icons package and replaces them with standardised versions that are all the same size, with the minor exception of the `Quote` icon. This required sizing changes to icons and affects the appearance of many components.
  - Pattern definitions for `modal` and `tabs` were adjusted to use the new icon settings.

### Patch Changes

- Updated dependencies [058345637]
- Updated dependencies [57715d1ce]
  - @ilo-org/icons@2.0.0
  - @ilo-org/styles@1.3.0

## 1.2.6

### Patch Changes

- b63faa7c3: Data Cards can pass a `target` to buttons rendered by `dataset.files.items`. This fixes some inconsistent handling in cases where those links were pointing to files.

## 1.2.5

### Patch Changes

- Updated dependencies [340494e61]
- Updated dependencies [340494e61]
  - @ilo-org/styles@1.2.3
  - @ilo-org/brand-assets@1.0.0
  - @ilo-org/utils@0.1.1
  - @ilo-org/icons@1.1.0
  - @ilo-org/maestro@1.0.1

## 1.2.4

### Patch Changes

- 8a9ac6a5f: Adds backward compatibility to the socialmedia component which in 1.1.1 removed the twitter icon and replaced it with X. With this, passing `twitter` to as an argument to the icon field will render an X icon.

## 1.2.3

### Patch Changes

- a15094e82: Fixed bug where the last link in the Breadcrumb was rendering twice

## 1.2.2

### Patch Changes

- 2c2813c0a: Make image optional in multilink card
- eb517686e: Refactor search input to be queried by tag instead of class
- bc007770d: Refactor cardgroup to use button component for cta instead of using button css classes
- Updated dependencies [2c2813c0a]
- Updated dependencies [a318aa4e6]
- Updated dependencies [b6a508863]
- Updated dependencies [e6d93b5ab]
  - @ilo-org/styles@1.2.2
  - @ilo-org/icons@1.1.0
  - @ilo-org/maestro@1.0.1

## 1.2.1

### Patch Changes

- 33e6e5661: Refactor the Navigation component to automatically focus the Search Input field when the Search button is clicked.
- Updated dependencies [72159bb1a]
  - @ilo-org/brand-assets@1.0.0
  - @ilo-org/fonts@1.0.0
  - @ilo-org/icons@1.0.0
  - @ilo-org/styles@1.2.1

## 1.2.0

### Minor Changes

- 33527f81a: We have introduced `*.component.yml` files as the new standard for pattern configuration. These files will serve as the source of truth for future releases. While `*.wingsuit.yml` files are still supported, they will be deprecated. Also this version removes [Wingsuit](https://wingsuit-designsystem.github.io/) and several other dependencies that were used to build the Twig Storybook packages. In doing so, we've rebuilt the package from the ground up and re-implemented the build workflows.

### Patch Changes

- 33527f81a: Fix breadcrumb not rendering middle links in the context area
- Updated dependencies [33527f81a]
- Updated dependencies [33527f81a]
  - @ilo-org/maestro@1.0.0
