---
"@ilo-org/fonts": major
---

Overpass and Noto Sans are split by script into variable font files in `assets/subsets`, declared with `unicode-range`, so a page only downloads the scripts it uses: an English page now loads 4 files, 117 KiB, instead of 870 KiB. Symbols, such as arrows and maths, are available separately
