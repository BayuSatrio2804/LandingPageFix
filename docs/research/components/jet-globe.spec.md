# JetGlobe specification

## Contract

- Target file: `src/components/globe/JetGlobe.tsx`.
- Desktop only at `min-width: 992px`; static local fallback below that breakpoint or after any WebGL/init failure.
- Container follows its parent size continuously on resize.

## Globe.gl configuration

- Local extracted globe map SVG; transparent background; `showAtmosphere(false)`.
- Ten stable route records with start/end latitude and longitude. Visual parity uses target ranges: latitude `[-90,90]`, longitude `[-180,180]` and color pair `#7A716E`.
- Arcs: color field, stroke `.5`, dash length `.6`, dash gap `.2`, dash animate time `8000`, transition duration `0`.
- Endpoint points: both route ends, color `#7A716E`, altitude `0`, radius `.5`, resolution `8`, transition duration `0`.
- Globe material shininess `0`, specular black, needsUpdate true.
- Controls: `enableZoom = false`, `enablePan = false`, fixed current polar angle, `autoRotate = true`, `autoRotateSpeed = 2`.
- Mask tracks desktop pointer x only: `--mask-x = 50 + 75 * (.5 - clientX / innerWidth)%`, tween duration `2.4`, custom `Out`.

## Determinism and motion preferences

- Clone route generation is seeded and exported so captures are deterministic while preserving the target's distribution and count.
- Reduced motion keeps the globe static, disables route dash animation and auto-rotation, and presents the settled parent composition.
