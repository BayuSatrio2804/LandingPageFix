# Jesko Jets homepage clone design

Date: 2026-08-10

## Goal

Build a close visual and behavioral clone of `https://jeskojets.com/` as a fullscreen, single-page experience. The clone covers the homepage, navigation, scroll scenes, interactive globe, footer, and booking overlay. It does not include a backend, authentication, analytics, or real booking submissions.

The primary reference viewport is 1440 by 900 pixels. Tablet and mobile references are 768 by 1024 and 390 by 844 pixels.

## Approved technical direction

Use Next.js App Router with React and TypeScript. Tailwind CSS handles layout utilities and reusable design tokens, while component CSS covers exact values that are awkward to express as utilities.

The animation stack mirrors the target:

- GSAP, ScrollTrigger, SplitText, and CustomEase control section timelines and text animation.
- Lenis is the only smooth-scroll controller.
- Three.js, through Globe.gl, renders the interactive globe.
- Lottie renders extracted vector sequences where the source uses Lottie JSON.
- Barba.js is limited to the transition container and transition lifecycle. It must not mutate DOM owned by React.

This hybrid keeps the source site's behavior while preserving clear React ownership.

## Page architecture

The route renders semantic sections inside an `ExperienceShell`. The shell owns Lenis setup, the animation frame bridge, ScrollTrigger refreshes, viewport resize handling, reduced-motion behavior, and global cleanup.

Each section owns its DOM references and GSAP context. Section timelines are isolated so a resize or unmount can rebuild one scene without resetting the rest of the page. Scroll progress updates GSAP directly and does not write to React state on every frame.

Fullscreen scenes use `100dvh`. Their outer wrappers provide the extra scroll distance required by sticky content. Mobile layouts use safe-area padding and shorter scroll distances.

## Components

### `SiteHeader`

A fixed transparent header contains anchor navigation and contact links. Compact widths use a fullscreen menu. Header links scroll through Lenis, preserve keyboard navigation, and update the URL hash.

### `HeroJourney`

The opening section uses a 300vh scroll wrapper with a sticky 100dvh stage. Layered aircraft-window assets recreate the cabin frame, exterior sky, foreground frame, and overlays. Split headings, supporting copy, scroll cue, and booking CTA follow the source timeline.

### `AboutSection`

The section contains the large company statement, brand lockup, and four feature blocks. Sky and cloud layers bridge the hero and fleet sections so the page reads as one continuous scene.

### `FleetJourney`

A long sticky sequence presents the "Fly the Legacy" heading, Gulfstream aircraft reveal, and luxury copy. GSAP scrubs image scale, position, opacity, and text transitions from the extracted source states.

### `AircraftSpecs`

Desktop uses three columns: performance data, aircraft blueprint, and aircraft description. Tablet tightens column widths. Mobile stacks the same content without dropping data.

### `BenefitsSection`

Benefit copy and media follow the target's fullscreen card behavior. Desktop and mobile markup may differ when the source uses different compositions, but both render from the same typed content.

### `FlightDataStrip`

The strip shows countries supported, Dubai as the base, and current Dubai time. Time formatting is isolated and tested.

### `GlobalJourney`

The global section uses a 300vh wrapper and sticky stage. Globe.gl renders the Three.js globe, while a city field and flight-count fact card animate around it. A static image fallback appears when WebGL is unavailable. Mobile uses fewer particles and simpler effects.

### `SiteFooter`

The footer contains the source contact details, legal link, credit, copyright, and closing statement.

### `BookingOverlay`

The fullscreen overlay opens from each booking CTA. It includes local field validation, Escape and backdrop dismissal, focus trapping, scroll locking, and focus restoration. Submission is simulated and no data leaves the browser.

### `TransitionLayer`

This layer contains the source-style loader and Barba transition container. Barba coordinates entry and exit only at the wrapper boundary.

## Assets and content

Extract the visible text verbatim. Download referenced images, videos, SVG files, Lottie JSON, fonts, icons, favicons, and social metadata into local public folders. Keep a manifest that records each source URL, local path, media type, dimensions where available, and the section that consumes it.

Inline SVG elements become named React components. Layered compositions must retain every background, foreground, mask, and overlay asset.

## Motion lifecycle

The shell creates one Lenis instance. Its animation frame callback updates GSAP, and ScrollTrigger reads the same scroll source. No second scroll loop is allowed.

Every animated component creates timelines inside `gsap.context()` and reverts the context during cleanup. `ResizeObserver` updates canvas and section measurements. Browser visibility changes pause the globe renderer. Dynamic imports keep WebGL and other browser-only libraries out of server rendering.

When `prefers-reduced-motion` is active, the page disables smooth scrolling, scrubbed movement, text splitting, and heavy globe effects. Content remains complete and readable.

## Responsive behavior

Desktop at 1440 by 900 is the first fidelity target. Tablet at 768 by 1024 retains sticky scenes with smaller type, narrower gaps, and simplified grids. Mobile at 390 by 844 uses `100dvh`, compact navigation, stacked specifications, reduced globe density, shorter scrub distances, and touch-sized controls.

Viewport changes must preserve current content, rebuild affected ScrollTrigger measurements, and avoid horizontal overflow. The implementation uses CSS `clamp()` only where extracted responsive behavior supports fluid sizing.

## Failure handling

Readable text and neutral backgrounds remain visible if an image or video fails. WebGL failure selects the static globe fallback. Lottie failure keeps its surrounding layout intact. The booking overlay shows inline validation and a local failure state if simulated submission is intentionally rejected during testing.

## Verification

Automated tests cover booking behavior, anchor navigation, reduced-motion selection, timeline cleanup, Dubai time formatting, and static globe fallback. TypeScript checks and the production build must pass.

Visual QA compares original and clone at 1440 by 900, 768 by 1024, and 390 by 844. Each comparison covers the full page and section-level screenshots. Interaction QA covers the complete scroll journey, navigation, hover states, menu, booking overlay, globe input, viewport resizing, and reduced motion.

## Boundaries

The clone includes only the homepage experience and its overlays. External legal and agency links may remain external. Contact links retain `mailto:` and `tel:` behavior. Booking submission, authentication, analytics, CRM integration, and copied server logic are outside scope.

## Acceptance criteria

- The clone matches the target's visible structure, content, assets, typography, spacing, colors, and major animations at the three reference viewports.
- Fullscreen scenes occupy the visual viewport without browser chrome assumptions.
- Scroll animation stays synchronized under Lenis without duplicate frame loops.
- React, Barba, and Three.js ownership boundaries do not produce hydration errors or orphaned listeners.
- All interactive controls work with pointer and keyboard input.
- Reduced-motion and WebGL fallbacks preserve all content.
- TypeScript checks, automated tests, and `npm run build` pass.
