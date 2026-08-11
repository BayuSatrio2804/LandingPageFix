# Behavior inventory

Reference: `https://jeskojets.com/`. Primary desktop viewport: 1440 by 900. Responsive references: 768 by 1024 and 390 by 844. Values below were recovered from the production DOM, computed styles, and downloaded production JavaScript, then checked against captured frames in `docs/design-references/`.

## Runtime and scroll

- Lenis options: duration `1.2`, smooth wheel enabled, smooth touch disabled, touch multiplier `2`, exponential easing, overscroll enabled, native anchors enabled.
- GSAP ScrollTrigger drives pinned/sticky scene progress. The page does not use scroll snap.
- Animation breakpoint is `992px`: desktop choreography applies at `min-width: 992px`; compact/mobile choreography applies below it.
- Source desktop document height is `10,896px` at 1440 by 900.

## Opening sequence

- First visit in a session holds for `3s`; repeat visit holds for `1s` using `sessionStorage.hasVisited`.
- Body scrolling is locked for the hold. The centered preloader lockup contains small `JESKO JETS` above `Private jet charter worldwide`.
- Split lines enter from `blur(36px)` and opacity `0` to clear/opaque over `1s`, stagger `.08`, then exit over `.6s`, stagger `.02`.
- The preloader background mask changes from `--mask-size: 100% 200%; --mask-y: 0%` to `--mask-y: 200%` over `1.2s`, starting `.4s` before the visit hold ends.
- The window container moves `yPercent: 0 -> -92` and `scaleY: 1 -> .5` over `1.2s` at the hold boundary. The knob follows `yPercent: 0 -> -92`; knob 2 fades `0 -> 1`; the front-over layer fades `1 -> 0` with an extra `.4s` delay.
- The preloader itself fades to zero over `.6s` after a `.4s` delay, then is removed from layout and body scrolling resumes.
- Exact frames: `opening-early.png`, `opening-text.png`, `opening-window.png`, `opening-final.png`.

## Header and primary CTA

- Header is fixed and transparent. A single `.link-logo` begins centered over the hero at `y: 44vh`, `scale: 1.25`, then scrubs to header position `y: 0`, `scale: 1` from hero `top top` to `bottom bottom`.
- Desktop navigation items contain duplicate labels. Enter runs timeline progress to `1` over `1.2s`; leave reverses to `0` over `.6s`. First label moves `yPercent: -100` and fades; second moves `100 -> 0` and fades in; background moves `yPercent: -100`.
- Generic text links use duplicate character rows: first chars `yPercent: -100`, second chars `100 -> 0`, duration `.8`, stagger `.01`.
- Fixed booking CTA uses duplicate character rows, duration `1`, stagger `.01`. First icon moves `xPercent: 150, yPercent: -75`; second moves from `-150, 75` to zero.
- Mobile menu opens a full fixed layer. Panel/scrim fade in over `.6s`; items enter from `xPercent: -50`, opacity `0`, stagger `.1`. Menu bars become an X over `.6s`.

## Hero journey

- Hero scroll area is `300vh`; its stage is sticky for `100dvh`.
- `.hero-w_bg` scrubs `scale: 1 -> 6.5`, `xPercent: 0 -> -2`, while `.hero-s` scrubs `scale: 1 -> 8`; start `top top`, end `bottom bottom`, linear.
- Desktop left and right hero statement groups leave at `x: -50vw` and `50vw`. Compact screens retain the zoom but omit this lateral split.
- `.sky-bg_hero` moves from `y: 0vh` to `100vh` over the same desktop trigger, producing continuous moving sky through the window.
- End state is fully inside the exterior/sky composition: no cabin/window border remains visible.
- Exact progress frames: `hero-progress-00.png` through `hero-progress-100.png`.

## About transition

- About is not an isolated card after hero. Tall sky and cloud layers bridge it continuously into the fleet scene.
- `.about-s` moves `y: -50vh -> -200vh` as `.about-w` travels from `top bottom` to `bottom top`.
- Highlighted text chars scrub from opacity `.15` to `1` while their wrapper crosses the 75% viewport line.

## Fleet and aircraft specifications

- Fleet scroll area is `400vh`; the visual stage remains sticky.
- Cream `.light-bg` fades opacity `0 -> 1` from fleet `top top` to `center center`.
- `.jet` transforms from full size to `scale: .4, yPercent: -15`, trigger `25% center -> 85% bottom`, scrub smoothing `1.2`.
- `.jet-w` and `.spec-w` move `yPercent: 0 -> 100`, trigger `50% center -> 85% bottom`, scrub smoothing `1.2`.
- During the last 15%, `.img-jet` mask changes `100% 150% -> 100% 0%`; `.blueprint` changes from mask `100% 0%`, y `200%` to `100% 150%`, y `50%`. Trigger `85% bottom -> bottom bottom`.
- Specifications are the terminal fleet state, not a separate document section. Desktop and compact views use distinct blueprint assets.
- Exact frames: `fleet-progress-00.png` through `fleet-progress-100.png`.

## Benefits accordion

- Benefits are click-driven at all sizes. The first item opens during initialization.
- Opening sets description height `0 -> auto` over `1s`; media wrapper moves `yPercent: 100 -> 0`; its image moves `yPercent: -50 -> 0`, `scale: 2 -> 1`; secondary icon rotates `0 -> 90` over `.6s`.
- Closing returns description height to `0` over `1s`, rotates the secondary icon to `180`, and runs the text-out reveal.
- Clicking the active item closes it. Clicking another item closes the old item before opening the new one. Latest media is raised with an incrementing z-index.

## Global journey and globe

- Global scroll area is `300vh`; the stage is sticky.
- `.globe-s_title` moves `y: 33.333em -> 0`. `.globe-s_bot_globe-w` moves `yPercent: 135 -> 0`, `scale: 2 -> 1`, on global `top top -> bottom bottom`.
- At the desktop reference, globe wrapper is `528px`; inner globe scale `1.58`, producing an effective `1668.5px` opening globe and `834px` settled globe.
- City content moves `yPercent: -40 -> 0` as its mask trigger reaches the top, then city mask collapses `100% 100% -> 100% 0%` while the trigger exits.
- Globe.gl uses no atmosphere, 10 animated random routes, color `#7A716E`, stroke `.5`, dash length `.6`, dash gap `.2`, animation `8000ms`, and endpoint points radius `.5`, resolution `8`.
- Material shininess/specular are zero. Auto-rotation is enabled at speed `2`. Zoom and pan are disabled; polar angle is fixed. Mouse movement only shifts the globe mask horizontally over `2.4s`.
- Below `992px`, WebGL is replaced by the local static globe image.
- Exact frames: `global-progress-00.png` through `global-progress-100.png`.

## Booking overlay

- Any booking CTA opens the dialog. Main panel moves `yPercent: 110 -> 0` over `1s`; scrim fades `0 -> 1`; the fixed CTA shifts upward by the panel height and swaps its open/close controls.
- Closing moves the panel to `yPercent: 110`, success layer to `110vh` with `rotate: 25`, fades scrim out, restores the CTA, and unlocks body scrolling.
- Clone adds keyboard Escape, focus trap/return, backdrop dismissal, local validation, and simulated success without changing the visual motion contract.

## Reduced motion and resilience

- `prefers-reduced-motion` resolves every scrub scene to a readable final composition, removes looping rotation and blur, and keeps navigation/dialog behavior immediate.
- If WebGL initialization fails, the static local globe remains visible.
