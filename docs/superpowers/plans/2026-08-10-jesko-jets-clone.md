# Jesko Jets homepage clone implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fullscreen Next.js clone of the Jesko Jets homepage with local assets, source-matched responsive layout, GSAP scroll scenes, Lenis scrolling, a Three.js globe, Lottie sequences, Barba transitions, and a mocked booking overlay.

**Architecture:** A server-rendered page composes focused React sections inside one client-side `ExperienceShell`. Lenis owns scrolling, GSAP owns scroll timelines, React owns component state, Globe.gl owns the Three.js canvas, and Barba owns only the outer transition lifecycle. Every visual section receives an extracted specification before component work begins.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, GSAP with ScrollTrigger, SplitText and CustomEase, Lenis, Three.js, Globe.gl, Lottie, Barba.js, Vitest, Testing Library, Playwright, Chrome DevTools browser automation

## Global constraints

- Clone only `https://jeskojets.com/`, its navigation, scroll scenes, globe, footer, and booking overlay.
- Primary viewport: 1440 by 900 pixels. Responsive viewports: 768 by 1024 and 390 by 844 pixels.
- Fullscreen scenes use `100dvh`; tall wrappers provide sticky scrub distance.
- Extract visible text and source assets. Do not invent substitute copy or media.
- Booking submission is local and simulated. No backend, authentication, analytics, CRM, or server logic.
- Lenis is the only smooth-scroll controller and GSAP consumes its animation frame loop.
- Barba may mutate only transition wrappers, never React-owned descendants.
- Reduced motion must preserve complete readable content.
- Every component needs a matching file in `docs/research/components/` before its builder starts.
- `npx tsc --noEmit`, automated tests, and `npm run build` must pass before completion.

## File structure

```text
src/app/layout.tsx                         metadata, local fonts, root markup
src/app/page.tsx                           section assembly and typed content
src/app/globals.css                        reset, tokens, global responsive rules
src/components/experience/ExperienceShell.tsx
src/components/layout/SiteHeader.tsx
src/components/layout/SiteFooter.tsx
src/components/sections/HeroJourney.tsx
src/components/sections/AboutSection.tsx
src/components/sections/FleetJourney.tsx
src/components/sections/AircraftSpecs.tsx
src/components/sections/BenefitsSection.tsx
src/components/sections/FlightDataStrip.tsx
src/components/sections/GlobalJourney.tsx
src/components/overlays/BookingOverlay.tsx
src/components/transitions/TransitionLayer.tsx
src/components/globe/JetGlobe.tsx
src/components/icons.tsx
src/content/site-content.ts
src/lib/motion/create-lenis.ts
src/lib/motion/reduced-motion.ts
src/lib/time/dubai-time.ts
src/lib/booking/validate-booking.ts
src/types/site.ts
tests/setup.ts
tests/unit/*.test.ts
tests/components/*.test.tsx
tests/e2e/home.spec.ts
scripts/download-assets.mjs
docs/research/BEHAVIORS.md
docs/research/PAGE_TOPOLOGY.md
docs/research/assets.json
docs/research/components/*.spec.md
docs/design-references/*.png
public/assets/**
public/fonts/**
public/seo/**
```

---

### Task 1: Scaffold application and test harness

**Files:**
- Create: Next.js scaffold files at repository root
- Create: `vitest.config.ts`
- Create: `tests/setup.ts`
- Create: `tests/components/page-smoke.test.tsx`
- Modify: `package.json`

**Interfaces:**
- Produces: `npm run test`, `npm run test:watch`, and `npm run test:e2e` scripts
- Produces: `@/*` alias targeting `src/*`

- [ ] **Step 1: Consult current official package guidance with ctx7**

Run no more than three ctx7 commands. Start with:

```bash
npx ctx7@latest library next.js "Build a fullscreen Next.js App Router React TypeScript site integrating GSAP ScrollTrigger, Lenis, Three.js Globe.gl, Lottie, and Barba.js with client-only boundaries and cleanup best practices"
```

Pick the official Next.js library ID, then run `npx ctx7@latest docs` with the same full question. If ctx7 reports quota exhaustion, stop and request `npx ctx7@latest login` or `CONTEXT7_API_KEY`.

- [ ] **Step 2: Generate the official scaffold without overwriting design docs**

```bash
scaffold_dir=$(mktemp -d)
npx create-next-app@latest "$scaffold_dir/app" --typescript --tailwind --eslint --app --src-dir --import-alias '@/*' --use-npm --yes
find "$scaffold_dir/app" -mindepth 1 -maxdepth 1 ! -name .git -exec cp -a {} . \;
```

Before copying, confirm the generated tree has no `docs/` directory. The filtered copy preserves this repository's `.git` and all existing documentation.

- [ ] **Step 3: Install runtime and test dependencies**

```bash
npm install gsap lenis @barba/core three globe.gl lottie-web
npm install -D vitest jsdom @vitejs/plugin-react @testing-library/react @testing-library/jest-dom @testing-library/user-event @playwright/test @types/three
npx playwright install chromium
```

- [ ] **Step 4: Write the failing page smoke test**

```tsx
import { render, screen } from "@testing-library/react";
import Home from "@/app/page";

it("renders Jesko Jets page identity", () => {
  render(<Home />);
  expect(screen.getByRole("main")).toHaveAttribute("data-barba", "container");
  expect(screen.getByText(/Jesko Jets/i)).toBeInTheDocument();
});
```

- [ ] **Step 5: Configure Vitest and verify the test fails**

Set `environment: "jsdom"`, load `tests/setup.ts`, and map `@` to `src`. Run:

```bash
npm run test -- tests/components/page-smoke.test.tsx
```

Expected: failure because the generated page has no Barba container or Jesko Jets identity.

- [ ] **Step 6: Add the minimal page shell and verify all scaffold checks**

Render `<main data-barba="container" data-barba-namespace="home">Jesko Jets</main>`. Run:

```bash
npm run test -- tests/components/page-smoke.test.tsx
npx tsc --noEmit
npm run build
```

- [ ] **Step 7: Commit**

```bash
git add package.json package-lock.json src tests vitest.config.ts playwright.config.ts
git commit -m "chore: scaffold Jesko Jets experience"
```

### Task 2: Capture source topology, behavior, and references

**Files:**
- Create: `docs/research/PAGE_TOPOLOGY.md`
- Create: `docs/research/BEHAVIORS.md`
- Create: `docs/research/assets.json`
- Create: `docs/design-references/original-desktop-full.png`
- Create: `docs/design-references/original-tablet-full.png`
- Create: `docs/design-references/original-mobile-full.png`

**Interfaces:**
- Produces: exact section boundaries, interaction triggers, state diffs, asset URLs, font list, and responsive rules used by Tasks 3 through 12

- [ ] **Step 1: Capture full-page references**

Use Chrome DevTools automation at 1440 by 900, 768 by 1024, and 390 by 844. Wait for fonts, images, Lottie, and globe rendering before saving each full-page PNG.

- [ ] **Step 2: Record page topology**

List header, hero, about, fleet, aircraft specifications, benefits, data strip, global journey, footer, booking overlay, and transition layer. For each entry record document order, measured top and height, sticky or fixed layers, z-index relationships, and interaction model.

- [ ] **Step 3: Run scroll sweep before clicking**

At each viewport, scroll slowly from top to bottom. Record exact trigger positions, pin distances, property changes, easing, duration, scrub values, and whether the target uses ScrollTrigger, CSS transitions, time, hover, or click input.

- [ ] **Step 4: Run click and hover sweeps**

Open the menu and booking overlay, exercise every visible control, and hover links, buttons, cards, and globe regions. Capture before and after computed styles plus transition values.

- [ ] **Step 5: Extract source assets and fonts**

Save a JSON array with `url`, `kind`, `width`, `height`, `alt`, `section`, `layer`, and `localPath`. Include `img`, `video`, poster, CSS background image, SVG, Lottie JSON, font, favicon, manifest, and social image requests.

- [ ] **Step 6: Verify research completeness and commit**

```bash
test -s docs/research/PAGE_TOPOLOGY.md
test -s docs/research/BEHAVIORS.md
test -s docs/research/assets.json
git add docs/research docs/design-references
git commit -m "docs: capture Jesko Jets source behavior"
```

### Task 3: Build design foundation and local asset pipeline

**Files:**
- Create: `scripts/download-assets.mjs`
- Create: `src/types/site.ts`
- Create: `src/content/site-content.ts`
- Create: `src/components/icons.tsx`
- Modify: `src/app/layout.tsx`
- Modify: `src/app/globals.css`
- Create: `public/assets/**`, `public/fonts/**`, `public/seo/**`
- Create: `tests/unit/assets.test.ts`

**Interfaces:**
- Produces: `SiteContent`, `FeatureItem`, `AircraftStat`, `BenefitItem`, `CityItem`, and `AssetRecord` types
- Produces: `siteContent` with verbatim source copy and local asset paths
- Produces: named SVG React components

Use these shared shapes:

```ts
export interface FeatureItem { title: string; description: string }
export interface AircraftStat { label: string; value: string; note?: string }
export interface BenefitItem { title: string; description: string; media: string; alt: string }
export interface CityItem { name: string; latitude?: number; longitude?: number }
export interface AssetRecord {
  url: string;
  kind: "image" | "video" | "svg" | "lottie" | "font" | "seo";
  width?: number;
  height?: number;
  alt?: string;
  section: string;
  layer: string;
  localPath: string;
}
export interface SiteContent {
  features: FeatureItem[];
  aircraftStats: AircraftStat[];
  benefits: BenefitItem[];
  cities: CityItem[];
}
```

- [ ] **Step 1: Write the asset manifest validation test**

```ts
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import assets from "../../docs/research/assets.json";

it("maps every source asset to a local path", () => {
  expect(assets.length).toBeGreaterThan(0);
  expect(assets.every((asset) => asset.url && asset.kind && asset.localPath)).toBe(true);
  expect(new Set(assets.map((asset) => asset.localPath)).size).toBe(assets.length);
  expect(assets.every((asset) => existsSync(resolve(asset.localPath)))).toBe(true);
});
```

- [ ] **Step 2: Run test and confirm missing local files fail validation**

```bash
npm run test -- tests/unit/assets.test.ts
```

- [ ] **Step 3: Implement four-at-a-time downloader**

Read `docs/research/assets.json`, create each parent directory, fetch with a descriptive User-Agent, reject non-2xx responses, write binary bodies, and report source URL plus local path for failures. Process at most four downloads concurrently and exit nonzero if any required asset fails.

- [ ] **Step 4: Download and verify assets**

```bash
node scripts/download-assets.mjs
npm run test -- tests/unit/assets.test.ts
```

- [ ] **Step 5: Implement tokens, fonts, metadata, types, content, and icons**

Map extracted colors to CSS custom properties, define exact typography and spacing tokens, register local fonts in `layout.tsx`, configure favicons and metadata, transcribe source content into typed structures, and convert deduplicated inline SVGs to components that accept `SVGProps<SVGSVGElement>`.

- [ ] **Step 6: Verify and commit**

```bash
npx tsc --noEmit
npm run build
git add scripts src public tests docs/research/assets.json
git commit -m "feat: add Jesko Jets design foundation"
```

### Task 4: Build scrolling and motion infrastructure

**Files:**
- Create: `src/lib/motion/create-lenis.ts`
- Create: `src/lib/motion/reduced-motion.ts`
- Create: `src/components/experience/ExperienceShell.tsx`
- Create: `tests/unit/reduced-motion.test.ts`
- Create: `tests/components/experience-shell.test.tsx`

**Interfaces:**
- Produces: `createLenis(options?: LenisOptions): Lenis`
- Produces: `prefersReducedMotion(media?: MediaQueryList): boolean`
- Produces: `ExperienceShell({ children }: PropsWithChildren): JSX.Element`

- [ ] **Step 1: Write failing reduced-motion and cleanup tests**

Test that a matching media query returns true. Mock Lenis and GSAP, render then unmount `ExperienceShell`, and assert Lenis `destroy`, RAF cancellation, and ScrollTrigger listener cleanup each run once.

- [ ] **Step 2: Run tests and verify failure**

```bash
npm run test -- tests/unit/reduced-motion.test.ts tests/components/experience-shell.test.tsx
```

- [ ] **Step 3: Implement one scroll loop**

Create Lenis with source-matched duration and easing. Add its `raf` call to `gsap.ticker`, call `ScrollTrigger.update` from Lenis scroll events, disable GSAP lag smoothing, and revert every listener during cleanup. Disable Lenis and scrubbed motion when reduced motion matches.

- [ ] **Step 4: Run tests and commit**

```bash
npm run test -- tests/unit/reduced-motion.test.ts tests/components/experience-shell.test.tsx
npx tsc --noEmit
git add src/lib/motion src/components/experience tests
git commit -m "feat: add shared motion runtime"
```

### Task 5: Build header, transition layer, and hero journey

**Files:**
- Create: `docs/research/components/site-header.spec.md`
- Create: `docs/research/components/transition-layer.spec.md`
- Create: `docs/research/components/hero-journey.spec.md`
- Create: `src/components/layout/SiteHeader.tsx`
- Create: `src/components/transitions/TransitionLayer.tsx`
- Create: `src/components/sections/HeroJourney.tsx`
- Create: `tests/components/site-header.test.tsx`
- Create: `tests/components/hero-journey.test.tsx`

**Interfaces:**
- Consumes: `siteContent`, local hero layers, icons, and `ExperienceShell`
- Produces: `SiteHeader`, `TransitionLayer`, and `HeroJourney`
- Produces: `onBook(): void` callback contract for booking CTA

- [ ] **Step 1: Extract and write all three component specs**

For each spec include exact desktop, tablet, and mobile computed styles, DOM structure, verbatim copy, all layered assets, scroll states, hover states, trigger positions, transitions, and screenshot path. Keep each builder brief below 150 lines by splitting subparts if needed.

- [ ] **Step 2: Write failing behavior tests**

Test header anchor links, compact menu open and Escape close, hero heading content, and booking callback invocation.

- [ ] **Step 3: Run tests and verify failure**

```bash
npm run test -- tests/components/site-header.test.tsx tests/components/hero-journey.test.tsx
```

- [ ] **Step 4: Build source-matched components**

Use exact spec values. Scope the hero timeline with `gsap.context()`, pin only the inner 100dvh stage, animate source layers rather than flattened replacements, and revert SplitText plus ScrollTrigger instances during cleanup.

- [ ] **Step 5: Verify and commit**

```bash
npm run test -- tests/components/site-header.test.tsx tests/components/hero-journey.test.tsx
npx tsc --noEmit
git add docs/research/components src/components tests
git commit -m "feat: build header and hero journey"
```

### Task 6: Build about section

**Files:**
- Create: `docs/research/components/about-section.spec.md`
- Create: `src/components/sections/AboutSection.tsx`
- Create: `tests/components/about-section.test.tsx`

**Interfaces:**
- Consumes: `FeatureItem[]`, brand icons, cloud and sky layers
- Produces: `AboutSection({ features }: { features: FeatureItem[] })`

- [ ] **Step 1: Extract the about section specification**

Capture the oversized statement, logo lockup, four feature blocks, sky transition layers, responsive reflow, scroll reveals, and hover states.

- [ ] **Step 2: Write and run failing content tests**

Assert the company statement and all four feature titles render in source order.

```bash
npm run test -- tests/components/about-section.test.tsx
```

- [ ] **Step 3: Build component and scoped reveal timeline**

Render features from typed data, preserve semantic heading levels, apply exact grid values, and use one scoped stagger timeline with reduced-motion bypass.

- [ ] **Step 4: Verify and commit**

```bash
npm run test -- tests/components/about-section.test.tsx
npx tsc --noEmit
git add docs/research/components/about-section.spec.md src/components/sections/AboutSection.tsx tests
git commit -m "feat: build about section"
```

### Task 7: Build fleet journey and aircraft specifications

**Files:**
- Create: `docs/research/components/fleet-journey.spec.md`
- Create: `docs/research/components/aircraft-specs.spec.md`
- Create: `src/components/sections/FleetJourney.tsx`
- Create: `src/components/sections/AircraftSpecs.tsx`
- Create: `tests/components/aircraft-specs.test.tsx`

**Interfaces:**
- Consumes: `AircraftStat[]` and local jet, cabin, blueprint, mask, and overlay assets
- Produces: `FleetJourney` and `AircraftSpecs({ stats }: { stats: AircraftStat[] })`

- [ ] **Step 1: Extract both specifications and all scroll states**

Record the 400vh fleet wrapper, sticky stage, jet reveal transforms, copy transitions, specification grid, responsive states, and every layered image.

- [ ] **Step 2: Write and run failing stat tests**

Assert each source label and value renders, including operating range, speed, capacity, and endurance.

```bash
npm run test -- tests/components/aircraft-specs.test.tsx
```

- [ ] **Step 3: Build both components**

Build source-matched DOM, use scoped GSAP timelines for the jet reveal, render typed stats, and stack specifications on mobile without losing labels or values.

- [ ] **Step 4: Verify and commit**

```bash
npm run test -- tests/components/aircraft-specs.test.tsx
npx tsc --noEmit
git add docs/research/components src/components/sections tests
git commit -m "feat: build fleet and aircraft sections"
```

### Task 8: Build benefits and flight data

**Files:**
- Create: `docs/research/components/benefits-section.spec.md`
- Create: `docs/research/components/flight-data-strip.spec.md`
- Create: `src/components/sections/BenefitsSection.tsx`
- Create: `src/components/sections/FlightDataStrip.tsx`
- Create: `src/lib/time/dubai-time.ts`
- Create: `tests/unit/dubai-time.test.ts`
- Create: `tests/components/benefits-section.test.tsx`

**Interfaces:**
- Consumes: `BenefitItem[]` and local benefit media
- Produces: `formatDubaiTime(date: Date): string`
- Produces: `BenefitsSection` and `FlightDataStrip`

- [ ] **Step 1: Extract both specifications**

Record every benefit state, source content, media, change trigger, card transition, data-strip styles, and responsive composition.

- [ ] **Step 2: Write failing time and benefit-state tests**

Use a fixed UTC date and assert Dubai output with `Asia/Dubai`. Assert every benefit title is reachable through the source interaction model.

- [ ] **Step 3: Run tests and verify failure**

```bash
npm run test -- tests/unit/dubai-time.test.ts tests/components/benefits-section.test.tsx
```

- [ ] **Step 4: Build typed benefits and live time**

Use `Intl.DateTimeFormat` with `timeZone: "Asia/Dubai"`, update once per minute, clear the interval on unmount, and reproduce the source benefit interaction rather than substituting click tabs for scroll-driven changes.

- [ ] **Step 5: Verify and commit**

```bash
npm run test -- tests/unit/dubai-time.test.ts tests/components/benefits-section.test.tsx
npx tsc --noEmit
git add docs/research/components src/components/sections src/lib/time tests
git commit -m "feat: build benefits and flight data"
```

### Task 9: Build Three.js global journey and footer

**Files:**
- Create: `docs/research/components/global-journey.spec.md`
- Create: `docs/research/components/site-footer.spec.md`
- Create: `src/components/globe/JetGlobe.tsx`
- Create: `src/components/sections/GlobalJourney.tsx`
- Create: `src/components/layout/SiteFooter.tsx`
- Create: `tests/components/global-journey.test.tsx`

**Interfaces:**
- Consumes: `CityItem[]`, globe texture and static fallback
- Produces: `JetGlobe({ reducedMotion, fallbackSrc }: JetGlobeProps)`
- Produces: `GlobalJourney` and `SiteFooter`

```ts
export interface JetGlobeProps {
  reducedMotion: boolean;
  fallbackSrc: string;
}
```

- [ ] **Step 1: Extract globe and footer specifications**

Capture globe camera position, colors, atmosphere, particles, rotation, scroll transforms, city layout, flight fact card, footer positioning, links, and responsive density changes.

- [ ] **Step 2: Write failing fallback and content tests**

Mock WebGL failure and assert the fallback image plus accessible label render. Assert all source cities, contact links, copyright, and privacy link exist.

- [ ] **Step 3: Run tests and verify failure**

```bash
npm run test -- tests/components/global-journey.test.tsx
```

- [ ] **Step 4: Build client-only globe**

Load Globe.gl dynamically with server rendering disabled. Configure its Three.js scene from extracted values, use ResizeObserver for dimensions, pause on `document.hidden`, lower particle count on mobile, dispose controls, renderer, geometries, materials, and listeners on unmount, and select the static fallback on any initialization error.

- [ ] **Step 5: Build global scene and footer, then verify**

```bash
npm run test -- tests/components/global-journey.test.tsx
npx tsc --noEmit
git add docs/research/components src/components tests
git commit -m "feat: build global journey and footer"
```

### Task 10: Build booking overlay

**Files:**
- Create: `docs/research/components/booking-overlay.spec.md`
- Create: `src/lib/booking/validate-booking.ts`
- Create: `src/components/overlays/BookingOverlay.tsx`
- Create: `tests/unit/validate-booking.test.ts`
- Create: `tests/components/booking-overlay.test.tsx`

**Interfaces:**
- Produces: `validateBooking(input: BookingInput): BookingErrors`
- Produces: `BookingOverlay({ open, onClose }: BookingOverlayProps)`

```ts
export interface BookingInput {
  name: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  departureDate: string;
}
export type BookingErrors = Partial<Record<keyof BookingInput, string>>;
export interface BookingOverlayProps {
  open: boolean;
  onClose(): void;
}
```

- [ ] **Step 1: Extract every overlay state**

Capture closed, opening, idle, invalid, submitting, success, and closing states, exact fields and labels, focus order, animation values, mobile layout, and dismissal behavior.

- [ ] **Step 2: Write failing validation and interaction tests**

Test required fields, invalid email, successful local submission, Escape dismissal, backdrop dismissal, focus trap, scroll lock, and focus return.

- [ ] **Step 3: Run tests and verify failure**

```bash
npm run test -- tests/unit/validate-booking.test.ts tests/components/booking-overlay.test.tsx
```

- [ ] **Step 4: Build accessible local-only overlay**

Use a dialog with `aria-modal="true"`, inline errors, disabled submitting state, deterministic simulated success, no `fetch`, scoped GSAP entry and exit timelines, and complete cleanup.

- [ ] **Step 5: Verify and commit**

```bash
npm run test -- tests/unit/validate-booking.test.ts tests/components/booking-overlay.test.tsx
npx tsc --noEmit
git add docs/research/components src/components/overlays src/lib/booking tests
git commit -m "feat: add booking overlay"
```

### Task 11: Assemble page and Barba boundary

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/components/experience/ExperienceShell.tsx`
- Modify: `src/components/transitions/TransitionLayer.tsx`
- Create: `tests/components/page-assembly.test.tsx`

**Interfaces:**
- Consumes: all section components and `siteContent`
- Produces: complete home page with one Barba container and connected booking state

- [ ] **Step 1: Write failing assembly test**

Assert sections render in source order, one Barba container exists, every booking CTA opens the same dialog, and anchor links target existing IDs.

- [ ] **Step 2: Run test and verify failure**

```bash
npm run test -- tests/components/page-assembly.test.tsx
```

- [ ] **Step 3: Assemble components**

Keep `page.tsx` declarative. Place `SiteHeader`, sections, `SiteFooter`, `BookingOverlay`, and `TransitionLayer` inside `ExperienceShell`. Initialize Barba once after hydration, use namespace `home`, run only wrapper transitions, and destroy Barba hooks on unmount or hot reload.

- [ ] **Step 4: Verify full unit suite and build**

```bash
npm run test
npx tsc --noEmit
npm run build
```

- [ ] **Step 5: Commit**

```bash
git add src/app src/components tests
git commit -m "feat: assemble fullscreen homepage"
```

### Task 12: Add end-to-end interaction and responsive checks

**Files:**
- Create: `tests/e2e/home.spec.ts`
- Modify: `playwright.config.ts`
- Modify: responsive component styles found during testing

**Interfaces:**
- Produces: Chromium coverage for desktop, tablet, mobile, and reduced motion

- [ ] **Step 1: Write failing Playwright checks**

Test initial 100dvh hero dimensions, absence of horizontal overflow, anchor navigation, compact menu, booking open and close, mocked success, footer visibility, WebGL or fallback presence, and reduced-motion content visibility.

- [ ] **Step 2: Run checks against production server**

```bash
npm run build
npm run test:e2e
```

- [ ] **Step 3: Fix only measured failures**

Use the three reference viewports. Correct exact breakpoint, overflow, focus, lifecycle, or timing causes. Do not raise timeouts to hide race conditions.

- [ ] **Step 4: Re-run and commit**

```bash
npm run test:e2e
npm run test
npx tsc --noEmit
git add tests playwright.config.ts src
git commit -m "test: cover responsive homepage behavior"
```

### Task 13: Perform visual QA and final verification

**Files:**
- Create: `docs/design-references/clone-desktop-full.png`
- Create: `docs/design-references/clone-tablet-full.png`
- Create: `docs/design-references/clone-mobile-full.png`
- Create: `docs/research/VISUAL_QA.md`
- Modify: component specs and implementation files only when a measured discrepancy requires it

**Interfaces:**
- Produces: auditable original-versus-clone comparison and final verification record

- [ ] **Step 1: Capture clone references**

Run the production build and capture full-page screenshots at 1440 by 900, 768 by 1024, and 390 by 844 after assets and animations settle.

- [ ] **Step 2: Compare section by section**

Record discrepancy, source measurement, clone measurement, affected spec, and fix. Re-extract source values if a spec is wrong. If a spec is right, change the component to match it.

- [ ] **Step 3: Recheck every interaction**

Scroll top to bottom, hover every interactive element, test navigation, menu, booking states, globe, resize, WebGL fallback, and reduced motion.

- [ ] **Step 4: Run final verification**

```bash
npm run test
npm run test:e2e
npx tsc --noEmit
npm run build
git status --short
```

Expected: all commands pass. `git status --short` lists only intentionally uncommitted visual QA fixes, if any.

- [ ] **Step 5: Commit QA artifacts and fixes**

```bash
git add docs/design-references docs/research src tests
git commit -m "fix: align clone with visual references"
```
