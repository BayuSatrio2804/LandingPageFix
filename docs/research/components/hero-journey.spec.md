# HeroJourney specification

## Contract

- Target file: `src/components/sections/HeroJourney.tsx`.
- References: `hero-progress-00.png` through `hero-progress-100.png`.
- Wrapper `.hero_scroll-area`: `300vh`; child stage `.hero-w`: sticky, top `0`, height `100dvh`, overflow clipped.

## Layers

- Separate local assets for cabin back, sky, front/window, knob 1, knob 2, front-over, gradients and readable copy.
- `.hero-w_bg` owns the window/cabin composition; `.hero-s` owns the exterior sky scene; `.sky-bg_hero` is the vertically moving sky surface.
- The shared header `.link-logo` supplies the centered opening wordmark. Hero must not render a second wordmark.

## Desktop scroll timeline

- Trigger `.hero_scroll-area`, start `top top`, end `bottom bottom`, scrub `true`, linear.
- `.hero-w_bg`: `scale: 1 -> 6.5`, `xPercent: 0 -> -2`, `translateZ: 100`.
- `.hero-s`: `scale: 1 -> 8`.
- `[hero-s_left]`: `x: 0 -> -50vw`; `[hero-s_right]`: `x: 0 -> 50vw`.
- `.sky-bg_hero`: `y: 0vh -> 100vh`, `translateZ: 10`.
- Copy and scroll cue exit before they can overlap the scaled frame. At progress `1`, the viewport contains only the enlarged exterior/sky field; no window/cabin edge remains.

## Type and content

- Display face: expanded family, weight `500`, desktop `72px/63.36px`, tracking `-5.76px`, white.
- Statements: `We are movement`; `We are distinction`.
- Support: `Your freedom to enjoy life`, source body copy, `SCROLL DOWN`, `TO START THE JOURNEY`.

## Compact/mobile and reduced motion

- Below `992px`, keep `scale 1 -> 6.5` and `.hero-s 1 -> 8`; omit the desktop ±50vw title split.
- Use `100dvh`, safe-area gutters, and clamped type. Hide only the source-hidden support/cue; do not remove the moving window/sky choreography.
- Reduced motion resolves to the fully zoomed readable final scene and keeps the wordmark in header position.
