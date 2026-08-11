# Jesko Jets motion parity implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing Jesko Jets clone match the target's opening sequence, moving logo, hero zoom, connected section topology, fleet-to-specification transformation, Fly Anywhere globe animation, and interaction behavior under frame-level visual validation.

**Architecture:** Keep the existing Next.js App Router page and focused React sections. Add typed motion contracts, let one opening controller coordinate the preloader and hero window, keep one desktop logo in the fixed header, embed specifications inside the fleet sticky scene, and reproduce the target's Globe.gl setup. A separate Playwright parity harness records target and clone with controlled randomness, time, viewport, and input.

**Tech Stack:** Next.js 16.3 App Router, React 19, TypeScript 5.9, CSS Modules, GSAP 3.15 with ScrollTrigger, Lenis 1.3, Globe.gl 2.46, Three.js 0.185, Vitest 4, Testing Library, Playwright 1.62, Chrome DevTools Protocol, PNGJS, Pixelmatch

## Global constraints

- Target URL: `https://jeskojets.com/`.
- Primary viewport: 1440 by 900. Responsive viewports: 768 by 1024 and 390 by 844.
- Use the target's source assets, text, geometry, timing, and interaction model. Do not approximate with flattened video or substitute graphics.
- First-visit opening delay is 3 seconds. Repeat-visit delay in the same session is 1 second.
- Hero cabin group scales from 1 to 6.5. Hero content scales from 1 to 8. Sky moves from 0vh to 100vh.
- One desktop Jesko Jets logo moves from `translateY(44vh) scale(1.25)` to `translateY(0) scale(1)` during hero scroll.
- Fleet remains 400vh. Plane scales from 1 to 0.4 and moves to y percent negative 15 before its mask gives way to the blueprint mask.
- Global remains 300vh. Globe wrapper moves from `translateY(135%) scale(2)` to `translateY(0) scale(1)` and the internal globe stays at scale 1.58.
- WebGL globe uses 10 animated dashed routes, endpoint dots, auto-rotation speed 2, no atmosphere, disabled zoom and pan, and a locked polar angle.
- Lenis remains the only smooth-scroll controller. GSAP owns scroll timelines and must clean them up through `gsap.context()`.
- Reduced motion skips animated waits and uses readable final states. Mobile and WebGL failure use the local static globe.
- Every builder receives the full matching component specification inline. No builder starts before its spec file is complete.
- Final validation compares every captured opening and scroll frame, plus every interaction and responsive state.
- `npm test`, `npx tsc --noEmit`, `npm run build`, `npm run test:e2e`, and `npm run test:parity` must pass before completion.

## File structure

```text
docs/research/BEHAVIORS.md                         measured interaction contract
docs/research/PAGE_TOPOLOGY.md                     measured section geometry
docs/research/components/transition-layer.spec.md  opening sequence contract
docs/research/components/site-header.spec.md       moving logo contract
docs/research/components/hero-journey.spec.md      hero layers and scrub contract
docs/research/components/fleet-journey.spec.md     plane progression contract
docs/research/components/aircraft-specs.spec.md    embedded spec-state contract
docs/research/components/global-journey.spec.md    Fly Anywhere and globe contract
src/lib/motion/jesko-motion.ts                     immutable measured motion values
src/lib/motion/use-opening-sequence.ts              preloader and window controller
src/lib/globe/flight-routes.ts                     route and endpoint generation
src/components/transitions/TransitionLayer.tsx     preloader DOM
src/components/layout/SiteHeader.tsx               fixed nav and single moving logo
src/components/sections/HeroJourney.tsx            layered hero scene
src/components/sections/AboutSection.tsx            connected sky bridge
src/components/sections/FleetJourney.tsx           fleet and spec sticky choreography
src/components/sections/AircraftSpecs.tsx          embedded specification state
src/components/sections/GlobalJourney.tsx          Fly Anywhere choreography
src/components/globe/JetGlobe.tsx                  target Globe.gl setup
src/components/experience/HomeExperience.tsx       page assembly and opening scope
src/components/experience/experience.module.css    exact scene geometry and masks
tests/unit/jesko-motion.test.ts                     motion constants and timing
tests/unit/flight-routes.test.ts                    globe route generation
tests/components/transition-layer.test.tsx         preloader markup
tests/components/site-header.test.tsx              single logo and menu behavior
tests/components/hero-journey.test.tsx             hero layers and booking behavior
tests/components/page-assembly.test.tsx             embedded fleet/spec topology
tests/components/global-journey.test.tsx           globe fallback and config hooks
tests/e2e/home.spec.ts                              interactions and geometry
tests/parity/jesko-parity.spec.ts                   target-versus-clone frame comparison
tests/parity/parity-helpers.ts                      seeded setup, capture, and image diff
playwright.parity.config.ts                         isolated parity runner
scripts/summarize-parity.mjs                        human-readable discrepancy report
```

---

### Task 1: Lock source evidence and component specifications

**Files:**
- Modify: `docs/research/BEHAVIORS.md`
- Modify: `docs/research/PAGE_TOPOLOGY.md`
- Modify: `docs/research/components/transition-layer.spec.md`
- Modify: `docs/research/components/site-header.spec.md`
- Modify: `docs/research/components/hero-journey.spec.md`
- Modify: `docs/research/components/fleet-journey.spec.md`
- Modify: `docs/research/components/aircraft-specs.spec.md`
- Modify: `docs/research/components/benefits-section.spec.md`
- Modify: `docs/research/components/global-journey.spec.md`
- Modify: `docs/research/components/booking-overlay.spec.md`
- Modify: `docs/research/components/site-footer.spec.md`
- Create: `docs/design-references/opening-*.png`
- Create: `docs/design-references/hero-*.png`
- Create: `docs/design-references/fleet-*.png`
- Create: `docs/design-references/global-*.png`

**Interfaces:**
- Produces: exact builder contracts for Tasks 3 through 6
- Produces: target screenshots at opening phases, fixed scroll progress, and all responsive viewports

- [ ] **Step 1: Capture the first-visit opening sequence**

Clear `sessionStorage.hasVisited`, navigate to the target at 1440 by 900, and record animation-frame state from preloader appearance through open-window completion. Save screenshots at text hidden, text revealed, mask midpoint, window midpoint, and final hero states.

- [ ] **Step 2: Capture fixed target scroll states**

At 1440 by 900, record hero progress 0, 0.25, 0.5, 0.75, and 1; fleet scroll positions 3,600, 4,500, 5,400, 6,300, and 7,100; global positions 8,196, 8,600, 9,000, 9,500, and 9,996. Repeat section-boundary captures at tablet and mobile widths.

- [ ] **Step 3: Write exact component specs**

Each file must include computed styles, DOM order, all local asset paths, trigger start and end expressions, scrub values, before and after states, responsive changes, and verbatim text. Add these measured contracts:

```text
loader: delay 3s first visit / 1s repeat, duration 1.2s
window: yPercent 0 -> -92, scaleY 1 -> 0.5
knob: yPercent 0 -> -92, second knob opacity 0 -> 1
hero background: scale 1 -> 6.5, xPercent 0 -> -2
hero content: scale 1 -> 8
logo: y 44vh -> 0vh, scale 1.25 -> 1
plane: scale 1 -> 0.4, yPercent 0 -> -15
plane mask: 100% 150% -> 100% 0%
blueprint mask: 100% 0% at y 200% -> 100% 150% at y 50%
globe wrapper: yPercent 135 -> 0, scale 2 -> 1
globe internal: scale 1.58
city mask: 100% 100% -> 100% 0%
benefit open: height 0 -> auto, media yPercent 100 -> 0, image yPercent -50 -> 0, scale 2 -> 1
nav hover: first label yPercent 0 -> -100, second label 100 -> 0, entry 1.2s, return 0.6s
CTA hover: characters yPercent 0 -> -100 and 100 -> 0, icon exit 150/-75, icon entry -150/75 -> 0
booking panel: yPercent 110 -> 0, overlay opacity 0 -> 1, duration 1s
```

- [ ] **Step 4: Self-audit research completeness**

Run:

```bash
rtk rg -n "TB[D]|TO[DO]|approximately|guess" docs/research docs/superpowers/specs
rtk git diff --check
```

Expected: no placeholders, guesses, or whitespace errors in changed files.

- [ ] **Step 5: Commit evidence**

```bash
rtk git add docs/research docs/design-references
rtk git commit -m "docs: lock Jesko motion source states"
```

### Task 2: Add typed motion and route contracts

**Files:**
- Create: `src/lib/motion/jesko-motion.ts`
- Create: `src/lib/globe/flight-routes.ts`
- Create: `tests/unit/jesko-motion.test.ts`
- Create: `tests/unit/flight-routes.test.ts`

**Interfaces:**
- Produces: `getOpeningDelay(hasVisited: boolean): 1 | 3`
- Produces: `JESKO_MOTION` immutable motion values
- Produces: `createFlightRoutes(count?: number, random?: () => number): GlobeRoute[]`
- Produces: `createRoutePoints(routes: GlobeRoute[]): GlobePoint[]`

```ts
export interface GlobeRoute {
  startLat: number;
  startLng: number;
  endLat: number;
  endLng: number;
  color: ["#7A716E", "#7A716E"];
}

export interface GlobePoint { lat: number; lng: number }
```

- [ ] **Step 1: Write failing motion tests**

```ts
import { getOpeningDelay, JESKO_MOTION } from "@/lib/motion/jesko-motion";

it("matches measured opening and scroll values", () => {
  expect(getOpeningDelay(false)).toBe(3);
  expect(getOpeningDelay(true)).toBe(1);
  expect(JESKO_MOTION.hero.backgroundScale).toEqual([1, 6.5]);
  expect(JESKO_MOTION.hero.contentScale).toEqual([1, 8]);
  expect(JESKO_MOTION.logo.y).toEqual(["44vh", "0vh"]);
  expect(JESKO_MOTION.fleet.planeScale).toEqual([1, 0.4]);
  expect(JESKO_MOTION.global.wrapperScale).toEqual([2, 1]);
});
```

- [ ] **Step 2: Write failing route tests**

```ts
import { createFlightRoutes, createRoutePoints } from "@/lib/globe/flight-routes";

it("creates ten routes and two endpoint dots per route", () => {
  const routes = createFlightRoutes(10, () => 0.5);
  expect(routes).toHaveLength(10);
  expect(routes[0]).toEqual({
    startLat: 0, startLng: 0, endLat: 0, endLng: 0,
    color: ["#7A716E", "#7A716E"],
  });
  expect(createRoutePoints(routes)).toHaveLength(20);
});
```

- [ ] **Step 3: Run tests and verify failure**

```bash
rtk npm test -- tests/unit/jesko-motion.test.ts tests/unit/flight-routes.test.ts
```

Expected: FAIL because both modules are missing.

- [ ] **Step 4: Implement immutable contracts**

```ts
export const JESKO_MOTION = {
  opening: { firstVisitDelay: 3, repeatVisitDelay: 1, windowDuration: 1.2 },
  hero: { backgroundScale: [1, 6.5], contentScale: [1, 8], skyY: ["0vh", "100vh"] },
  logo: { y: ["44vh", "0vh"], scale: [1.25, 1] },
  fleet: {
    planeScale: [1, 0.4], planeYPercent: [0, -15],
    planeMask: ["100% 150%", "100% 0%"],
    blueprintMask: ["100% 0%", "100% 150%"],
    blueprintMaskY: ["200%", "50%"],
  },
  global: { wrapperYPercent: [135, 0], wrapperScale: [2, 1], globeScale: 1.58 },
} as const;

export function getOpeningDelay(hasVisited: boolean): 1 | 3 {
  return hasVisited ? 1 : 3;
}
```

Implement route coordinates with `180 * (random() - 0.5)` for latitude and `360 * (random() - 0.5)` for longitude.

- [ ] **Step 5: Verify and commit**

```bash
rtk npm test -- tests/unit/jesko-motion.test.ts tests/unit/flight-routes.test.ts
rtk npx tsc --noEmit
rtk git add src/lib tests/unit
rtk git commit -m "test: lock Jesko motion contracts"
```

### Task 3: Rebuild opening sequence, moving logo, and hero zoom

**Files:**
- Create: `src/lib/motion/use-opening-sequence.ts`
- Modify: `src/components/transitions/TransitionLayer.tsx`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/components/sections/HeroJourney.tsx`
- Modify: `src/components/experience/HomeExperience.tsx`
- Modify: `src/components/experience/experience.module.css`
- Create: `tests/components/transition-layer.test.tsx`
- Modify: `tests/components/site-header.test.tsx`
- Modify: `tests/components/hero-journey.test.tsx`

**Interfaces:**
- Consumes: `JESKO_MOTION`, local hero layers, both knob assets, and globe mask
- Produces: `useOpeningSequence(scope: RefObject<HTMLElement | null>): void`
- Produces: data hooks `data-window-panel`, `data-window-knob`, `data-window-knob-2`, `data-window-front-over`, `data-moving-logo`, `data-hero-background`, and `data-hero-content`

- [ ] **Step 1: Write failing markup and identity tests**

```tsx
it("renders the target preloader content", () => {
  const { container } = render(<TransitionLayer />);
  expect(screen.getByText("Jesko Jets")).toBeInTheDocument();
  expect(screen.getByText("Private jet charter worldwide")).toBeInTheDocument();
  expect(container.querySelector("[data-preloader-bg]")).not.toBeNull();
});

it("uses one moving desktop logo", () => {
  const { container } = render(<Home />);
  expect(container.querySelectorAll("[data-moving-logo]")).toHaveLength(1);
  expect(container.querySelector(".heroWindowLogo")).toBeNull();
});
```

Add hero assertions for every opening and scroll data hook.

- [ ] **Step 2: Run focused tests and verify failure**

```bash
rtk npm test -- tests/components/transition-layer.test.tsx tests/components/site-header.test.tsx tests/components/hero-journey.test.tsx
```

Expected: FAIL because the current preloader has no subtitle or mask and the hero owns a duplicate logo.

- [ ] **Step 3: Implement opening controller**

Use one scoped GSAP timeline. Read `sessionStorage.hasVisited`, set it to `true`, lock body scrolling, and animate these selectors:

```ts
timeline
  .to("[data-preloader-line]", { opacity: 1, filter: "blur(0px)", stagger: 0.1 })
  .to("[data-preloader-line]", { opacity: 0, filter: "blur(36px)", stagger: 0.1 }, delay)
  .fromTo("[data-preloader-bg]", { "--mask-y": "0%" }, {
    "--mask-y": "200%", duration: 1.2, ease: "power4.out",
  }, delay - 0.4)
  .fromTo("[data-window-panel]", { yPercent: 0, scaleY: 1 }, {
    yPercent: -92, scaleY: 0.5, duration: 1.2, ease: "power4.inOut",
  }, delay)
  .fromTo("[data-window-knob]", { yPercent: 0 }, {
    yPercent: -92, duration: 1.2, ease: "power4.inOut",
  }, delay)
  .fromTo("[data-window-knob-2]", { opacity: 0 }, {
    opacity: 1, duration: 1.2, ease: "power4.inOut",
  }, delay)
  .fromTo("[data-window-front-over]", { opacity: 1 }, {
    opacity: 0, duration: 1.2, ease: "power4.inOut",
  }, delay + 0.4);
```

On completion, hide the preloader and restore body scrolling. On reduced motion, set final values immediately. Revert the GSAP context and body attributes during cleanup.

- [ ] **Step 4: Implement target-shaped preloader and window DOM**

Render separate text lines, masked gradient background, window panel, both knob images, and front overlay. Use `/assets/global/globe-mask.webp`, `/assets/hero/window-knob.webp`, and `/assets/hero/window-knob-2.webp`.

- [ ] **Step 5: Move the only desktop logo into the header**

Add a centered fixed link in `SiteHeader`. Its ScrollTrigger uses `#hero`, `start: "top top"`, `end: "bottom bottom"`, and `scrub: true`:

```ts
gsap.fromTo("[data-moving-logo]",
  { y: "44vh", scale: 1.25, translateZ: 10 },
  { y: "0vh", scale: 1, translateZ: 10, ease: "none", scrollTrigger: { /* measured trigger */ } },
);
```

Remove `LogoWordmark` from `HeroJourney`. Keep the separate mobile logo only inside the mobile header layout.

- [ ] **Step 6: Rebuild hero groups and measured timeline**

Make background and content siblings inside the sticky stage. Animate:

```ts
timeline
  .fromTo("[data-hero-background]", { scale: 1, xPercent: 0 }, { scale: 6.5, xPercent: -2, ease: "none" }, 0)
  .fromTo("[data-hero-content]", { scale: 1 }, { scale: 8, ease: "none" }, 0)
  .fromTo("[data-hero-left]", { x: "0vw" }, { x: "-50vw", ease: "none" }, 0)
  .fromTo("[data-hero-right]", { x: "0vw" }, { x: "50vw", ease: "none" }, 0)
  .fromTo("[data-hero-sky]", { y: "0vh" }, { y: "100vh", ease: "none" }, 0);
```

Use `ScrollTrigger.matchMedia()` to omit heading split on mobile while retaining the 6.5 and 8 scales.

- [ ] **Step 7: Verify and commit**

```bash
rtk npm test -- tests/components/transition-layer.test.tsx tests/components/site-header.test.tsx tests/components/hero-journey.test.tsx
rtk npx tsc --noEmit
rtk git add src/lib/motion src/components tests/components
rtk git commit -m "feat: match Jesko opening and hero motion"
```

### Task 4: Connect hero, About, fleet, and page topology

**Files:**
- Modify: `src/components/sections/AboutSection.tsx`
- Modify: `src/components/sections/FleetJourney.tsx`
- Modify: `src/components/experience/HomeExperience.tsx`
- Modify: `src/components/experience/experience.module.css`
- Modify: `tests/components/page-assembly.test.tsx`
- Modify: `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: hero, About, and fleet refs from Tasks 2 and 3
- Produces: desktop section tops 0, 3,600, 7,200, 8,100, and about 8,196 for hero, fleet, benefits, data, and global
- Produces: 10,896-pixel desktop document height at 1440 by 900, subject to browser subpixel rounding

- [ ] **Step 1: Add failing topology assertions**

Keep semantic order:

```ts
expect(sectionIds).toEqual(["hero", "about", "flight", "benefits", "data", "global", "contact"]);
expect(container.querySelectorAll('section[aria-label="Aircraft specifications"]')).toHaveLength(0);
expect(container.querySelector('#flight [aria-label="Aircraft specifications"]')).not.toBeNull();
```

In Playwright, assert measured desktop boundaries with a 2-pixel tolerance.

- [ ] **Step 2: Run tests and verify failure**

```bash
rtk npm test -- tests/components/page-assembly.test.tsx
rtk npm run build
rtk npx playwright test tests/e2e/home.spec.ts --project=desktop
```

Expected: topology test fails because specifications are still a standalone sibling and desktop height is 11,911 pixels.

- [ ] **Step 3: Remove standalone specification flow**

Delete the independent `<AircraftSpecs />` mount from `HomeExperience`. Pass aircraft data into the embedded specification state owned by `FleetJourney`.

- [ ] **Step 4: Match overlap and section geometry**

Set the desktop flow so the 2,700-pixel hero and connected About bridge resolve at fleet top 3,600. Fleet occupies exactly 3,600 pixels. Benefits starts at 7,200, data at 8,100, and global near 8,196. Do not introduce spacer elements; use measured overlap and sticky-stage composition.

- [ ] **Step 5: Verify and commit**

```bash
rtk npm test -- tests/components/page-assembly.test.tsx
rtk npm run build
rtk npx playwright test tests/e2e/home.spec.ts --project=desktop
rtk git add src/components tests
rtk git commit -m "fix: connect Jesko section topology"
```

### Task 5: Transform Gulfstream aircraft into specifications

**Files:**
- Modify: `src/components/sections/FleetJourney.tsx`
- Modify: `src/components/sections/AircraftSpecs.tsx`
- Modify: `src/components/experience/experience.module.css`
- Modify: `tests/components/aircraft-specs.test.tsx`
- Create: `tests/components/fleet-journey.test.tsx`
- Modify: `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `JESKO_MOTION.fleet` and `AircraftSpecs`
- Produces: `AircraftSpecs({ aircraft, embedded?: boolean })`
- Produces: `data-plane-mask`, `data-blueprint-mask`, and `data-spec-scene`

- [ ] **Step 1: Write failing fleet morph tests**

```tsx
it("keeps plane and specifications in one fleet stage", () => {
  const { container } = render(<FleetJourney aircraft={siteContent.aircraft} />);
  expect(container.querySelector("[data-plane-mask]")).not.toBeNull();
  expect(container.querySelector("[data-blueprint-mask]")).not.toBeNull();
  expect(container.querySelector("[data-spec-scene]")).not.toBeNull();
});
```

Keep the existing assertions for every source statistic and description.

- [ ] **Step 2: Run tests and verify failure**

```bash
rtk npm test -- tests/components/fleet-journey.test.tsx tests/components/aircraft-specs.test.tsx
```

Expected: FAIL because the current fleet has no blueprint or embedded specification state.

- [ ] **Step 3: Build one sticky fleet composition**

Mount jet copy, full aircraft image, statistics, blueprint, and detail copy inside the same 100dvh stage. The 400vh fleet wrapper remains the only source of scroll distance.

- [ ] **Step 4: Implement measured aircraft and mask timelines**

```ts
gsap.fromTo("[data-jet]",
  { scale: 1, yPercent: 0, translateZ: 10 },
  { scale: 0.4, yPercent: -15, translateZ: 10, ease: "power4.in",
    scrollTrigger: { trigger: root.current, start: "25% center", end: "85% bottom", scrub: 1.2 } },
);
gsap.fromTo("[data-plane-mask]", { "--mask-size": "100% 150%" }, {
  "--mask-size": "100% 0%", ease: "none",
  scrollTrigger: { trigger: root.current, start: "85% bottom", end: "bottom bottom", scrub: true },
});
gsap.fromTo("[data-blueprint-mask]", { "--mask-size": "100% 0%", "--mask-y": "200%" }, {
  "--mask-size": "100% 150%", "--mask-y": "50%", ease: "none",
  scrollTrigger: { trigger: root.current, start: "85% bottom", end: "bottom bottom", scrub: true },
});
```

Use the local desktop and mobile blueprint assets and the extracted mask image. Reduced motion displays the completed specification state without hiding text.

- [ ] **Step 5: Verify intermediate browser states**

At desktop scroll positions 4,500, 5,400, 6,300, and 7,100, assert the plane bounding box, scale, mask size, blueprint mask size, and visible specification columns against the target spec.

- [ ] **Step 6: Verify and commit**

```bash
rtk npm test -- tests/components/fleet-journey.test.tsx tests/components/aircraft-specs.test.tsx
rtk npx tsc --noEmit
rtk npm run build
rtk git add src/components tests
rtk git commit -m "feat: morph Gulfstream into specifications"
```

### Task 6: Rebuild Fly Anywhere and the animated globe

**Files:**
- Modify: `src/components/globe/JetGlobe.tsx`
- Modify: `src/components/sections/GlobalJourney.tsx`
- Modify: `src/components/layout/SiteFooter.tsx`
- Modify: `src/components/experience/experience.module.css`
- Modify: `tests/components/global-journey.test.tsx`
- Modify: `tests/e2e/home.spec.ts`

**Interfaces:**
- Consumes: `createFlightRoutes`, `createRoutePoints`, and `JESKO_MOTION.global`
- Produces: `JetGlobe({ reducedMotion, fallbackSrc }: JetGlobeProps)` with target Globe.gl configuration
- Produces: data hooks `data-global-title`, `data-city-mask`, `data-global-globe`, `data-global-fact`, and `data-global-footer`

- [ ] **Step 1: Write failing globe configuration tests**

Mock Globe.gl and assert these chained calls:

```ts
expect(globe.showAtmosphere).toHaveBeenCalledWith(false);
expect(globe.arcsData).toHaveBeenCalledWith(expect.arrayContaining([expect.any(Object)]));
expect(globe.arcDashAnimateTime).toHaveBeenCalledWith(8000);
expect(globe.pointsData).toHaveBeenCalledWith(expect.any(Array));
expect(controls.autoRotate).toBe(true);
expect(controls.autoRotateSpeed).toBe(2);
expect(controls.enableZoom).toBe(false);
expect(controls.enablePan).toBe(false);
```

- [ ] **Step 2: Run tests and verify failure**

```bash
rtk npm test -- tests/components/global-journey.test.tsx tests/unit/flight-routes.test.ts
```

Expected: FAIL because current globe shows atmosphere, has no routes, and uses rotation speed 0.34.

- [ ] **Step 3: Implement target Globe.gl scene**

Configure local map SVG, no atmosphere, transparent background, 10 routes, animated dash settings, endpoint dots, flat material, locked polar angle, and disabled zoom and pan. Keep visibility pause, resize observer, renderer disposal, context loss, and fallback behavior.

- [ ] **Step 4: Implement measured global scroll choreography**

```ts
const timeline = gsap.timeline({
  scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: true },
});
timeline
  .fromTo("[data-global-title]", { y: "33.333em" }, { y: "0em", ease: "none" }, 0)
  .fromTo("[data-global-globe]", { yPercent: 135, scale: 2, translateZ: 10 },
    { yPercent: 0, scale: 1, translateZ: 10, ease: "none" }, 0)
  .fromTo("[data-city-mask]", { "--mask-size": "100% 100%" },
    { "--mask-size": "100% 0%", ease: "none" }, 0);
```

Set wrapper base size to 528 pixels at 1440 by 900 and internal globe scale to 1.58. Position fact card and footer inside the same sticky journey so they cross the globe at the captured target frames.

- [ ] **Step 5: Verify global browser states**

At scroll positions 8,196, 8,600, 9,000, 9,500, and 9,996, compare wrapper bounds, internal globe bounds, city mask, title translation, fact card top, and footer top with 2-pixel geometry tolerance.

- [ ] **Step 6: Verify and commit**

```bash
rtk npm test -- tests/components/global-journey.test.tsx tests/unit/flight-routes.test.ts
rtk npx tsc --noEmit
rtk npm run build
rtk git add src/components src/lib/globe tests
rtk git commit -m "feat: match Fly Anywhere globe journey"
```

### Task 7: Verify all interactions and responsive states

**Files:**
- Modify: `tests/e2e/home.spec.ts`
- Modify: `src/components/layout/SiteHeader.tsx`
- Modify: `src/components/layout/SiteFooter.tsx`
- Modify: `src/components/sections/HeroJourney.tsx`
- Modify: `src/components/sections/BenefitsSection.tsx`
- Modify: `src/components/overlays/BookingOverlay.tsx`
- Modify: `src/components/experience/experience.module.css`
- Modify: `tests/components/site-header.test.tsx`
- Modify: `tests/components/benefits-section.test.tsx`
- Modify: `tests/components/booking-overlay.test.tsx`
- Modify: `docs/research/VISUAL_QA.md`

**Interfaces:**
- Consumes: completed Tasks 3 through 6
- Produces: repeatable desktop, tablet, mobile, reduced-motion, and interaction coverage

- [ ] **Step 1: Add exact E2E interaction coverage**

Add separate tests for:

```text
first-visit opening and scroll lock
repeat-visit one-second opening
moving logo from window to navbar
every desktop nav anchor
every contact link
mobile menu open, close, Escape, and anchor selection
all booking triggers
booking empty, invalid, and success states
booking backdrop, close button, and Escape paths
benefit state transitions
hover states for nav, CTA, footer, and accordion rows
globe auto-rotation and disabled zoom/pan
reduced-motion open-window and static-globe states
WebGL failure fallback
desktop, tablet, and mobile overflow and section geometry
```

- [ ] **Step 2: Run E2E and capture failures**

```bash
rtk npm run build
rtk npm run test:e2e
```

Expected before final CSS calibration: failures identify exact mismatched geometry or interaction states.

- [ ] **Step 3: Calibrate responsive CSS against target captures**

Change only values supported by the component specs. After each correction, rerun the smallest failing Playwright project and preserve all desktop topology measurements.

- [ ] **Step 4: Implement exact desktop interaction timelines**

Use scoped GSAP timelines and duplicate visual layers while keeping one accessible label per control:

```text
navigation enter: first label yPercent -100 and opacity 0; second label 100 to 0; background yPercent -100; duration 1.2s
navigation leave: timeline progress returns to 0 over 0.6s
CTA hover: first characters yPercent -100, second characters 100 to 0, stagger 0.01s, duration 1s
CTA first icon: xPercent 150 and yPercent -75; second icon: xPercent -150 and yPercent 75 to 0
footer/contact links: duplicate character rollover, duration 0.8s, stagger 0.01s
benefit open: description height 0 to auto, media wrapper yPercent 100 to 0, image yPercent -50 to 0 and scale 2 to 1, duration 1s
benefit close: description height to 0, secondary icon rotate to 180, duration 1s
booking open: panel yPercent 110 to 0, scrim opacity 0 to 1, duration 1s, body locked
booking close: reverse panel, scrim, CTA, close control, and body-lock states
```

Clicking the active benefit closes it. Clicking another benefit closes the active row before opening the requested row. Initialize the first row as open. Remove the clone's desktop ScrollTrigger-based benefit activation.

- [ ] **Step 5: Run focused component and interaction tests**

```bash
rtk npm test -- tests/components/site-header.test.tsx tests/components/benefits-section.test.tsx tests/components/booking-overlay.test.tsx
rtk npx playwright test tests/e2e/home.spec.ts
```

- [ ] **Step 6: Run full E2E and commit**

```bash
rtk npm run test:e2e
rtk git add src/components tests docs/research/VISUAL_QA.md
rtk git commit -m "test: cover exact Jesko interactions"
```

### Task 8: Build frame-level target-versus-clone parity validation

**Files:**
- Create: `tests/parity/parity-helpers.ts`
- Create: `tests/parity/jesko-parity.spec.ts`
- Create: `tests/unit/parity-helpers.test.ts`
- Create: `playwright.parity.config.ts`
- Create: `scripts/summarize-parity.mjs`
- Modify: `package.json`
- Modify: `package-lock.json`
- Modify: `.gitignore`
- Modify: `docs/research/VISUAL_QA.md`

**Interfaces:**
- Produces: `installDeterminism(page: Page): Promise<void>`
- Produces: `captureOpening(page: Page, url: string): Promise<CapturedFrame[]>`
- Produces: `captureScroll(page: Page): Promise<CapturedFrame[]>`
- Produces: `compareFrame(target: Buffer, clone: Buffer): FrameDiff`
- Produces: `npm run test:parity`

```ts
export interface CapturedFrame {
  image: Buffer;
  timestamp: number;
  scrollY: number;
}

export interface FrameDiff {
  changedPixels: number;
  ratio: number;
  bounds: { left: number; top: number; right: number; bottom: number } | null;
  intersectsWebGL: boolean;
  diffImage: Buffer;
}
```

- [ ] **Step 1: Install declared image-diff dependencies**

```bash
rtk npm install -D pixelmatch pngjs @types/pngjs
```

- [ ] **Step 2: Add parity helper tests before implementation**

Create a small in-memory PNG test that changes one pixel and asserts `compareFrame` returns `changedPixels: 1`. Add a seeded generator test that returns the same sequence for target and clone contexts.

- [ ] **Step 3: Run helper tests and verify failure**

```bash
rtk npm test -- tests/unit/parity-helpers.test.ts
```

Expected: FAIL because parity helpers do not exist.

- [ ] **Step 4: Implement deterministic browser setup**

Before page scripts run, install a seeded `Math.random`, freeze the clock used by the data strip, set device scale factor 1, clear session state when capturing first visit, and use the same Chrome build, viewport, color scheme, and reduced-motion preference for both pages.

```ts
const now = Date.UTC(2026, 7, 11, 7, 0, 0);
await page.addInitScript({
  content: `
    let parityState = 650 >>> 0;
    Math.random = () => ((parityState = (1664525 * parityState + 1013904223) >>> 0) / 4294967296);
    const ParityNativeDate = Date;
    const ParityDate = new Proxy(ParityNativeDate, {
      construct(Target, args) { return new Target(...(args.length ? args : [${now}])); },
      apply(Target, receiver, args) { return Reflect.apply(Target, receiver, args.length ? args : [${now}]); }
    });
    Object.defineProperty(ParityDate, "now", { value: () => ${now} });
    window.Date = ParityDate;
  `,
});
```

- [ ] **Step 5: Capture every available browser frame**

Use a Chrome DevTools Protocol screencast with PNG frames and `everyNthFrame: 1`. Acknowledge each `Page.screencastFrame`, store its timestamp, and align target and clone sequences to the first preloader or scroll animation frame. Drive full scroll with the same requestAnimationFrame function and duration on both pages.

```ts
await cdp.send("Page.startScreencast", {
  format: "png", quality: 100, maxWidth: 1440, maxHeight: 900, everyNthFrame: 1,
});
```

- [ ] **Step 6: Implement strict and perceptual diffing**

Use exact RGBA pixel comparison outside the detected WebGL rectangle. Use Pixelmatch with threshold 0.05 inside WebGL. Store a diff PNG and JSON record whenever changed pixels exceed the configured region threshold. Record frame index, timestamp, scroll position, changed pixels, ratio, bounding region, and whether the mismatch intersects WebGL.

- [ ] **Step 7: Add parity tests**

Cover:

```text
opening first visit at 1440 by 900
opening repeat visit at 1440 by 900
full desktop scroll
full tablet scroll
full mobile scroll
moving logo geometry
fleet aircraft-to-blueprint geometry
global globe wrapper and city mask geometry
all click, hover, keyboard, reduced-motion, and fallback states
```

- [ ] **Step 8: Run parity suite and fix discrepancies at their source**

```bash
rtk npm run build
rtk npm run test:parity
rtk node scripts/summarize-parity.mjs test-results/parity
```

For every material mismatch, recheck the corresponding component spec, re-extract the target value when necessary, and correct the component. Do not raise thresholds to hide a visible discrepancy.

- [ ] **Step 9: Run final verification gate**

```bash
rtk npm test
rtk npx tsc --noEmit
rtk npm run build
rtk npm run test:e2e
rtk npm run test:parity
rtk git diff --check
rtk git status --short
```

Expected: all commands pass. `git status --short` contains only intentionally generated, ignored parity artifacts or is empty.

- [ ] **Step 10: Update QA report and commit**

Record total compared frames, strict pixel mismatch totals, perceptual WebGL mismatch totals, interaction results, responsive results, and every remaining documented variance. If any unexplained material discrepancy remains, return to the owning task instead of committing completion.

```bash
rtk git add package.json package-lock.json playwright.parity.config.ts tests/parity tests/unit/parity-helpers.test.ts scripts/summarize-parity.mjs .gitignore docs/research/VISUAL_QA.md
rtk git commit -m "test: add frame-level Jesko parity gate"
```
