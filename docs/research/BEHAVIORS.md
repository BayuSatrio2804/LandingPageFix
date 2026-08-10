# Behavior inventory

Reference viewports: 1440 by 900, 768 by 1024, 390 by 844.

## Global scroll

- Source sets the `lenis` class on `html`.
- Lenis provides smooth wheel and touch interpolation.
- GSAP ScrollTrigger drives sticky scene transforms.
- Direct URL hashes target About, Our Fleet, Advantages, and Global.
- Page does not use scroll snap.

## Header

- Desktop header remains fixed and transparent over fullscreen scenes.
- Desktop links contain two label copies. Hover moves the white 15% opacity background layer upward by about 24px while text remains white.
- Mobile replaces desktop navigation with logo and menu trigger.
- Menu trigger opens a fixed fullscreen overlay.
- Mobile menu panel occupies the upper portion of the viewport, uses a light background, and right-aligns large navigation rows.
- Menu closes through the same trigger or after choosing an anchor.

## Hero journey

- The wrapper measures 300vh at 1440 by 900.
- Inner stage remains sticky for the full viewport.
- Initial state shows cabin frame around a bright sky window.
- Headings sit left and right: "We are movement" and "We are distinction".
- Scroll progress transforms separate back, window, knob, front, and front-over assets. The target is layered; it is not one flattened image.
- Supporting copy and scroll cue fade or translate as the journey advances.
- Reduced motion must present the initial composition without scrub transforms.

## About transition

- Company statement and feature grid reveal after the hero stage.
- Tall sky image and repeated cloud layers bridge hero and fleet.
- Desktop uses a two-column feature grid. Mobile stacks content.
- Text content stays fully present at every viewport.

## Fleet journey

- Wrapper measures 400vh at 1440 by 900.
- Sticky sequence introduces "Fly the Legacy", then "Fly in Luxury".
- Jet image scales and translates into view while copy changes opacity and position.
- Final stage reveals the blueprint/specification composition.
- Desktop and mobile use different blueprint assets.

## Benefits

- Desktop presents one fullscreen composition with four content states and matching media.
- Source behavior changes state through section progression; clone must not replace it with unrelated click tabs.
- Mobile lists all four benefit cards with their images in document flow.
- Media uses portrait source images and cover cropping.

## Data strip

- Three equal desktop groups show countries, base, and Dubai time.
- Time updates while page is open.
- Mobile keeps all values visible in a compact grid.

## Global journey

- Desktop initializes Globe.gl/Three.js with mouse rotate, wheel zoom, and right-click pan.
- Scroll progress changes globe/city/fact-card placement.
- City names fill a dense text field.
- Mobile hides WebGL and shows the extracted 1056px static globe image.
- Any WebGL failure must select that static image.

## Booking overlay

- Trigger: click any "Book the Flight" CTA.
- Overlay covers the viewport with a 40% black scrim.
- Desktop content panel is white, bottom-aligned, 60px from both sides, with about 36px padding and 24px radius.
- Fields: NAME, EMAIL, PHONE, ARRIVING.
- Consent checkbox text: "BY SUBMITTING, YOU AGREE TO OUR PRIVACY POLICY".
- Submit is a circular arrow control.
- Close, backdrop click, and Escape should dismiss the clone.
- Clone performs local validation and simulated success only.

## Responsive changes

- Desktop 1440 by 900: source height 10,896px.
- Tablet 768 by 1024: source height 15,978px; grids tighten and sticky distances grow with viewport height.
- Mobile 390 by 844: source height 10,251px; desktop-only scroll cues and WebGL hide, card/spec layouts stack, menu changes to overlay.
- Use `100dvh` and safe-area padding on mobile.

