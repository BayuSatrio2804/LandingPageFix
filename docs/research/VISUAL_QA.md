# Jesko Jets clone visual QA

Audit date: 2026-08-11  
Primary viewport: 1440 × 900  
Responsive viewports: 768 × 1024 and 390 × 844

## Artifacts

| Viewport | Source | Clone |
| --- | --- | --- |
| Desktop | `docs/design-references/original-desktop-full.png` | `docs/design-references/clone-desktop-full.png` |
| Tablet | `docs/design-references/original-tablet-full.png` | `docs/design-references/clone-tablet-full.png` |
| Mobile | `docs/design-references/original-mobile-full.png` | `docs/design-references/clone-mobile-full.png` |

## Measured comparison and corrections

| Area | Source measurement / behavior | Initial clone discrepancy | Correction |
| --- | --- | --- | --- |
| Hero stage | 1440 × 900 sticky viewport inside 2700px journey | Stage height was correct | Retained `100dvh` stage and 300vh scrub wrapper |
| Hero front layers | 1851 × 1157 at x −206, y −129 | Layers were clamped to 1440px by the global image max-width | Set `max-width: none` and matched 128.6% source geometry |
| Hero sky | 1632 × 1800 at x −96 | Sky was 1440 × 1157 and showed the wrong crop | Matched 113.34% width and 200% height |
| Window knob | 439 × 79 at x 505, y 120 | Wide knob asset used full-cover geometry and obscured the window | Gave knob independent measured geometry and an elliptical crop |
| Hero identity | White centered Jesko Jets mark | Center mark absent | Added scalable accessible wordmark |
| Benefits | One expanded desktop item with synchronized media | All four descriptions remained expanded | Added active-card state, collapsed inactive copy, and retained full mobile flow |
| Opening | Three-second first visit and one-second repeat visit with a masked window reveal | Reveal duration, mask, and window layers diverged | Matched visit timing, scroll lock, mask travel, knob swap, and front-overlay fade |
| Moving identity | One centered wordmark moves from the window to the fixed navigation | Hero and header used disconnected marks | Replaced both with one shared wordmark and the measured hero scrub transform |
| Fleet morph | Gulfstream image contracts into the 650ER specification drawing | Plane and specifications felt like separate sections | Joined both states in one sticky scene and matched source mask, plane, and blueprint bounds |
| Global scene | 2700px journey with large globe, route arcs, fact card, and footer | Globe was undersized and footer was independent | Matched the six-path title, 16-stop gradient, source-default camera, 1.58× masked globe geometry, animated routes, and embedded footer |
| Desktop CTA | 189.78 × 47.98 at rest, lifting 239.5px through the final global scrub | CTA stayed fixed at the bottom | Added the source-shaped scroll lift and duplicate label/icon rollover layers |
| Mobile topology | 11,889px document at 500 × 844; section boundaries 0, 1688, 2755.875, 7820.344, 9204.234, and 9357.422 | Mobile inherited desktop overlap and expanded all benefit media | Calibrated mobile journey heights, active-only benefit media, data strip, globe, and footer to subpixel source geometry |
| Reduced motion | Static readable globe alternative | WebGL still initialized when OS preference changed | Select static globe from the media query before WebGL initialization |
| Dubai time | Live client time | Static prerender produced hydration mismatch | Use a deterministic placeholder, then update after hydration |
| Globe accessibility | Labeled graphic | Labeled generic div triggered prohibited ARIA audit | Added `role="img"` |

## Browser inspection

- Chrome fullscreen scroll inspection completed for hero, about, fleet, benefits, global scene, footer, menu, and booking overlay.
- No horizontal overflow at all three viewports.
- All local images loaded at the desktop audit viewport.
- WebGL canvas rendered; reduced motion rendered the static globe fallback.
- Console was clean during the manual scroll audit.
- Component interaction suite passes for navigation, booking validation/close paths, accordion state changes, and hover-layer structure.
- Playwright passes on desktop, tablet, and mobile: 6 passed, 6 viewport-specific skips, 0 failed.
- The live parity suite captures lossless Chromium frames from source and clone concurrently for first/repeat opening and full-page scrolling. It also compares final document height and horizontal overflow at all three viewports.
- Final Lighthouse navigation audit: Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100; 52 audits passed and 0 failed.

## Frame-level parity evidence

Run `npm run test:parity` to refresh source/clone PNG streams and `npm run parity:summary` to print strict RGBA-diff metrics. Artifacts are written below `test-results/parity/` and intentionally ignored by Git because one run produces hundreds of lossless frames.

The parity suite is a diagnostic audit, not a false zero-diff assertion. It requires both frame streams, complete scroll endpoints, matching document geometry within 2px, and no horizontal overflow. The strict per-pixel report remains deliberately unfiltered outside WebGL; font rasterization, asynchronous source rendering, and animation-frame cadence therefore count as differences even where measured layout and behavior match. A non-zero report must not be described as byte-for-byte pixel perfection.

Latest strict audit:

| Capture | Compared frames | Average exact-RGBA difference | Worst frame |
| --- | ---: | ---: | ---: |
| First opening | 84 | 46.762% | 100.000% |
| Repeat opening | 41 | 79.538% | 100.000% |
| Desktop scroll | 43 | 80.644% | 100.000% |
| Tablet scroll | 54 | 91.784% | 100.000% |
| Mobile scroll | 89 | 92.331% | 100.000% |

These values are intentionally reported rather than normalized away. Geometry and interaction gates pass, but this evidence does **not** establish byte-identical every-frame rendering.

## Intentional boundaries

- Booking is local-only and simulates success; it sends no network request.
- The homepage has no internal route destination, so Barba owns the initialized transition boundary but only same-page anchors are exercised.
- Full-page screenshots flatten sticky scenes at one captured state; section-state screenshots in `docs/design-references/` are the fidelity references for scrubbed scenes.
