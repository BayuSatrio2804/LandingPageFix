# FleetJourney specification

## Overview
- Target file: `src/components/sections/FleetJourney.tsx`
- Screenshot: `docs/design-references/fleet.png`
- Interaction model: scroll-driven sticky sequence

## DOM structure
A 400vh wrapper contains sticky dark-to-cream stage, legacy title, luxury title, jet image, model label, subtitle, and description.

## Computed styles
- Desktop wrapper: 3600px at 1440 by 900.
- Display title uses expanded face, white then brown as background transitions.
- Subtitle: 24px/24px, letter-spacing -1.536px, #312726.
- Jet asset remains separate, centered, object-fit contain.

## Behaviors
- Legacy words reveal first.
- Jet scales from oversized crop to centered aircraft.
- Background transitions from sky/dark to #fff8ed.
- Luxury copy fades and translates on scrub.
- Reduced motion displays final readable composition.

## Text
Fly the Legacy; Fly in Luxury; Luxury that moves with you; GULFSTREAM 650ER; source description.

## Responsive
Mobile shortens title scale, maintains 400vh scroll area, and moves copy below the jet.

