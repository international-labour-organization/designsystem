---
"@ilo-org/styles": major
---

Video: Reworked styling for the Video component so that it matches the new implementation of the Video component using Video.js 10
Stopped processing SCSS files using `gulp-clean-css` and started processing all SCSS files using `cssnano`. The CSS files exposed by this package should now be 5 to 25% smaller than than they used to be.
