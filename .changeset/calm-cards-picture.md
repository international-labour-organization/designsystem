---
"@ilo-org/react": major
"@ilo-org/styles": patch
---

**DataCard, DetailCard, FeatureCard, MultiLinkCard:** `image` now takes `PictureProps` instead of a string. Replace `image="/image.jpg"` with `image={{ url: "/image.jpg", alt: "Description" }}`. Use an array in `url` for responsive sources. The alt text now comes only from `image.alt`, the title or eyebrow of the card is no longer used
