# Jesko Jets clone visual QA

Audit date: 2026-08-10  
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
| Reduced motion | Static readable globe alternative | WebGL still initialized when OS preference changed | Select static globe from the media query before WebGL initialization |
| Dubai time | Live client time | Static prerender produced hydration mismatch | Use a deterministic placeholder, then update after hydration |
| Globe accessibility | Labeled graphic | Labeled generic div triggered prohibited ARIA audit | Added `role="img"` |

## Browser inspection

- Chrome fullscreen scroll inspection completed for hero, about, fleet, benefits, global scene, footer, menu, and booking overlay.
- No horizontal overflow at all three viewports.
- All local images loaded at the desktop audit viewport.
- WebGL canvas rendered; reduced motion rendered the static globe fallback.
- Console was clean during the manual scroll audit.
- Final Lighthouse navigation audit: Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100; 52 audits passed and 0 failed.

## Intentional boundaries

- Booking is local-only and simulates success; it sends no network request.
- The homepage has no internal route destination, so Barba owns the initialized transition boundary but only same-page anchors are exercised.
- Full-page screenshots flatten sticky scenes at one captured state; section-state screenshots in `docs/design-references/` are the fidelity references for scrubbed scenes.
