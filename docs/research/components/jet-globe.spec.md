# JetGlobe specification

## Overview
- Target file: `src/components/globe/JetGlobe.tsx`
- Screenshot: `docs/design-references/global.png`
- Interaction model: pointer-driven Three.js

## DOM structure
Canvas container and static fallback image.

## Styles
- Canvas fills its parent with transparent background.
- Globe colors derive from cream, white, and muted brown source palette.
- Mobile static image is square and centered.

## Behavior
- Client-only Globe.gl initialization.
- Pointer rotate, wheel zoom, right-click pan.
- ResizeObserver updates dimensions.
- document.hidden pauses motion.
- Dispose renderer resources and listeners on cleanup.
- WebGL error or reduced motion can select static fallback.

