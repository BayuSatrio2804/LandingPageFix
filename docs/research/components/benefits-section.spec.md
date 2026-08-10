# BenefitsSection specification

## Overview
- Target file: `src/components/sections/BenefitsSection.tsx`
- Screenshot: `docs/design-references/benefits.png`
- Interaction model: scroll-driven desktop, static flow mobile

## DOM structure
Section title, four benefit cards, and corresponding portrait media layers.

## Computed styles
- Desktop: 100dvh, cream background, two-column composition.
- Card heading: 24px/24px, letter-spacing -1.536px, #312726.
- Portrait media uses object-fit cover and rounded clipping.
- Dividers use rgba(49,39,38,.28).

## States
Pets, 24/7 availability, Onboard services, Efficient. Section progress updates active card and media opacity/translation.
No substitute click-tab model.

## Text and assets
Use `siteContent.benefits` verbatim with four local WebP files.

## Responsive
Mobile renders all cards sequentially, each image following its copy.

