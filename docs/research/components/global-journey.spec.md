# GlobalJourney specification

## Contract

- Target file: `src/components/sections/GlobalJourney.tsx`.
- References: `global-progress-00.png` through `global-progress-100.png`, plus `global-fact.png`.
- `.globe_scroll-area`: `300vh`; one sticky `100dvh` dark stage contains title, cities, globe, fact card, and terminal footer.

## Scroll timeline

- Trigger `.globe_scroll-area`, start `top top`, end `bottom bottom`, scrub `true`, linear.
- `.globe-s_title`: `y: 33.333em -> 0em`.
- `.globe-s_bot_globe-w`: `yPercent: 135 -> 0`, `scale: 2 -> 1`, `translateZ: 10`.
- Desktop reference wrapper is 528px. Inner `.globe` scale is `1.58`, yielding effective 1668.5px at entrance and 834px at settled scale.
- `.globe-s_city_c`: `yPercent: -40 -> 0`, trigger `.city-mask-trigger top bottom -> top top`.
- `.globe-s_city` mask collapses `100% 100% -> 100% 0%`, trigger `.city-mask-trigger top top -> bottom top`.
- The 5K+ fact and footer enter as the globe settles; `.btn-cta_c` rises `0 -> -16.632em` over `.globe-bot-w top bottom -> bottom bottom`.

## Content

- `Fly anywhere`; the complete source city list; `5K+`; `SUCCESSFULLY ARRANGED`; source fact paragraph.
- Footer is a child of the terminal global composition, not a section after it.

## Responsive

- Desktop Globe.gl only at `min-width: 992px`.
- Below `992px`, use the local 1056px static globe image, keep title/city/fact progression, then stacked footer.
- Reduced motion shows the settled globe/fact/footer composition without auto-rotation.
