# TransitionLayer specification

## Overview
- Target file: `src/components/transitions/TransitionLayer.tsx`
- Screenshot: `docs/design-references/header-hero.png`
- Interaction model: time-driven and Barba lifecycle

## DOM structure
A fixed pointer-inert cover sits outside the React page container. It contains a centered Jesko Jets wordmark.

## Styles
- Fixed inset 0, z-index 1000, background #312726, color #fff.
- Initial transform translateY(0); settled transform translateY(-100%).
- Transition uses GSAP with source-like expo easing.

## Behavior
- Runs once after hydration.
- Barba may animate only this wrapper.
- Reduced motion hides it immediately.

