# HeroJourney specification

## Overview
- Target file: `src/components/sections/HeroJourney.tsx`
- Screenshot: `docs/design-references/header-hero.png`
- Interaction model: scroll-driven GSAP scrub

## DOM structure
A 300vh wrapper contains one sticky 100dvh stage. Stage layers: hero-back, sky, hero-front, two knob images, front-over, gradient, headings, supporting copy, scroll cue, and booking CTA.

## Computed styles
- Desktop wrapper: 2700px at 1440 by 900. Sticky stage: 1440 by 900.
- Display titles: GT America Expanded 500, 72px/63.36px, letter-spacing -5.76px, white.
- Left title starts near 6.667vw and 18vh. Right title aligns near right gutter and 62vh.
- Supporting heading: 24px/24px, letter-spacing -1.536px.
- Imagery: absolute inset, width/height 100%, object-fit cover.

## Behaviors
- GSAP timeline scrubs layered scale, translation, and opacity through wrapper.
- Scroll cue and support copy fade during first half.
- Headings separate while the window composition enlarges.
- Every image is a separate local asset.
- Reduced motion keeps the first frame and all copy readable.

## Text
We are movement; We are distinction; Your freedom to enjoy life; full source description; SCROLL DOWN; TO START THE JOURNEY.

## Responsive
Mobile retains 300vh wrapper, reduces title with clamp, hides desktop support/cue, preserves layered window.

