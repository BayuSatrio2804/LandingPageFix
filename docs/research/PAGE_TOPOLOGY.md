# Page topology

Reference: `https://jeskojets.com/` at 1440 by 900. Measured document height: `10,896px`.

## Persistent layers

- `.transition-wrapper`: first/repeat-visit preloader above all page content.
- Fixed header: desktop anchors/contact plus the moving `.link-logo`; compact header plus fullscreen menu below `992px`.
- Fixed `.btn-cta`: booking control near viewport bottom. It lifts above the dialog while booking is open and above the footer at journey end.
- Fixed booking and mobile-menu overlays.
- Runtime: GSAP, ScrollTrigger, CustomEase, SplitText, Lenis, Barba, Lottie, Globe.gl/Three.js.

## Ordered journey

1. Hero — `#hero.section.clip > .hero_scroll-area > .hero-w`
   - Top `0px`; height `2,700px` (`300vh`); sticky stage `900px`.
   - Separate cabin back, moving sky, window/front, two knobs, front-over, statements, support copy, scroll cue, and shared moving header logo.
   - Ends at scale `6.5`/`8`, fully past the window border.

2. About and sky bridge — `#about` inside the intro-to-flight topology
   - Main content enters around `2,250px`; flow boundary at `2,700px`; measured content about `1,145px`.
   - Tall sky, clouds, and gradients overlap hero and fleet. No detached card or blank seam is allowed.

3. Fleet plus specifications — `#flight.section.clip > .jet_scroll-area`
   - Top `3,600px`; height `3,600px` (`400vh`); sticky stage `900px`.
   - States: Fly the Legacy; Fly in Luxury; centered Gulfstream 650ER; terminal blueprint/spec grid.
   - Aircraft specifications remain inside the final 15% of this scroll area. They do not add a standalone section.

4. Benefits — `#benefits.section`
   - Top `7,200px`; height `900px` (`100vh`) on desktop.
   - Four-row click accordion with one media stack. First row opens on initialization; active row may be closed.

5. Flight data — `#data.section`
   - Top `8,100px`; height about `96px`.
   - Three desktop groups: 174 countries, Dubai base, live Dubai time.

6. Global plus footer — `#global.section.clip > .globe_scroll-area`
   - Top `8,195.94px`; height `2,700px` (`300vh`); sticky stage `900px`.
   - Fly Anywhere title/city mask, oversized animated globe, 5K+ fact composition, then footer.
   - `.globe-bot-w` integrates the footer into the terminal global state at about `10,415.95px`, height `480px`. Footer is not a detached post-scene section.

7. Booking overlay — `.pop-up_cta`
   - Fixed `100vw` by `100dvh`, z-index `999`; scrim plus bottom panel.
   - Desktop panel uses 60px side margins and source-matched rounded white surface.

8. Mobile menu — `.pop-up_menu`
   - Fixed `100vw` by `100dvh`, z-index `98`; visible below `992px`.

## Reference sets

- Full pages: `original-desktop-full.png`, `original-tablet-full.png`, `original-mobile-full.png`.
- Opening: `opening-early.png`, `opening-text.png`, `opening-window.png`, `opening-final.png`.
- Hero: `hero-progress-00.png`, `hero-progress-25.png`, `hero-progress-50.png`, `hero-progress-75.png`, `hero-progress-100.png`.
- Fleet: `fleet-progress-00.png`, `fleet-progress-25.png`, `fleet-progress-50.png`, `fleet-progress-75.png`, `fleet-progress-100.png`.
- Global: `global-progress-00.png`, `global-progress-20.png`, `global-progress-40.png`, `global-progress-65.png`, `global-progress-100.png`.
