# AboutSection specification

## Overview
- Target file: `src/components/sections/AboutSection.tsx`
- Screenshot: `docs/design-references/about.png`
- Interaction model: scroll reveal

## DOM structure
Sky background and two cloud layers sit behind statement, brand lockup, and four feature articles.

## Computed styles
- Desktop content block is 1145px high inside combined intro scenery.
- Statement: GT America Extended 500, 63.99px/63.99px, letter-spacing -5.12px, white.
- Feature titles: 24px/24px, letter-spacing -1.536px, white.
- Two-column feature grid with gutter-based alignment.
- Background sky uses object-fit cover; clouds repeat horizontally.

## Behavior
- Statement and feature rows fade upward in scoped ScrollTrigger timeline.
- Background layers move at slower rates for parallax.
- Reduced motion disables transforms.

## Text
Use verbatim statement and four features from `siteContent.about`.

## Responsive
Tablet narrows statement. Mobile stacks four articles and uses 26px side padding.

