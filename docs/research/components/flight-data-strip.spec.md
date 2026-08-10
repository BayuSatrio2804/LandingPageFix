# FlightDataStrip specification

## Overview
- Target file: `src/components/sections/FlightDataStrip.tsx`
- Screenshot: `docs/design-references/flight-data.png`
- Interaction model: time-driven

## DOM structure
Three data groups for countries, base, and local time.

## Styles
- Desktop height 96px with three equal columns.
- Cream background, brown text, thin top/bottom dividers.
- Uppercase labels and compact values.
- Dubai time uses tabular numerals.

## Behavior
Update Dubai time once per minute and clear interval on unmount.

## Text
COUNTRIES SUPPORTED / 174; BASED IN / DUBAI, UAE; LOCAL TIME / HH:MM.

## Responsive
Mobile retains three groups in a compact grid.

