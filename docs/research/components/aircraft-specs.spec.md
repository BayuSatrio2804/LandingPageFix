# AircraftSpecs specification

## Contract

- Target file: `src/components/sections/AircraftSpecs.tsx`, mounted inside `FleetJourney` only.
- Reference: `aircraft-specs.png` and `fleet-progress-100.png`.
- This component is a fleet terminal layer (`.spec-w`/`.blueprint`), never an independent `<section>` and never extra document height.

## Desktop composition

- Three columns inside `6.667vw` gutters: nine statistics left; blueprint/model identity center; explanatory copy right.
- Background `#fff8ed`; foreground `#312726`.
- Labels/body use GT America Extended at the source 14.4px baseline. Section headings use 24px/24px with `-1.536px` tracking.
- Copy includes all nine source stats, `Ultra-long-range Aircraft`, `DIRECT ACCESS TO PRIVATE TRAVEL`, and the exact source paragraph.

## Reveal ownership

- Parent FleetJourney controls vertical motion and final-15% masks.
- Plane mask collapses while blueprint mask expands from below. No separate observer or scroll trigger is created inside this component.

## Responsive

- Below `992px`, use the mobile blueprint asset and order: jet/model identity, blueprint, explanatory copy, statistics.
- All nine stats remain present and readable. Reduced motion exposes the complete terminal state.
