# GlobalJourney specification

## Overview
- Target file: `src/components/sections/GlobalJourney.tsx`
- Screenshot: `docs/design-references/global.png` and `global-fact.png`
- Interaction model: scroll-driven with interactive globe

## DOM structure
A 300vh wrapper contains sticky stage, Fly anywhere heading, city field, diagram, JetGlobe, and 5K+ fact card.

## Computed styles
- Desktop wrapper: 2700px at 1440 by 900.
- Global stage uses #312726 with white type.
- Scene title: 24px/24px, letter-spacing -1.536px.
- Cities form dense multi-column field.
- Globe and overlay occupy lower center.
- Fact card uses large 5K+ title and compact body.

## Behaviors
Scroll moves heading/cities, globe, and fact card through three compositions. Globe pointer controls remain available when visible.

## Text
Fly anywhere; all 31 source cities; 5K+ flights; SUCCESSFULLY ARRANGED; source fact paragraph.

## Responsive
Mobile lists cities, uses static globe image, and stacks fact card before footer.

