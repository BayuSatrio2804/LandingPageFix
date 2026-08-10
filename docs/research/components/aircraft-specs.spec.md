# AircraftSpecs specification

## Overview
- Target file: `src/components/sections/AircraftSpecs.tsx`
- Screenshot: `docs/design-references/aircraft-specs.png`
- Interaction model: static with scroll reveal

## DOM structure
Left statistics list, center blueprint and model identity, right detail copy.

## Computed styles
- Desktop stage uses three columns inside 6.667vw gutters.
- Blueprint rendered from desktop AVIF with mask overlay.
- Body and labels use GT America Extended at source 14.4px baseline.
- Headings use 24px/24px with -1.536px letter spacing.
- Color #312726 on #fff8ed.

## States
Rows reveal in a short stagger. No click state.

## Text
All nine source stats plus Ultra-long-range Aircraft, DIRECT ACCESS TO PRIVATE TRAVEL, and source paragraph.

## Responsive
At 767px and below use mobile blueprint, stack identity, blueprint, detail, then statistics.

