---
"@ilo-org/styles": major
---

Removed `@ilo-org/themes` package. If you used any tokens from it (SASS variables like $borders-_, $fonts-_, $opacity-_, $brand-_, $layout-_, $radius-_ or $widths-*), please remove them from your project and remove the package as a dependency. Many of those tokens are now exposed as CSS variables from the `@ilo-org/styles` package. (See https://github.com/international-labour-organization/designsystem/blob/develop/packages/styles/scss/theme/_foundation.scss)

Mixins: Removed dataurlicon(). Please use icon() instead.
