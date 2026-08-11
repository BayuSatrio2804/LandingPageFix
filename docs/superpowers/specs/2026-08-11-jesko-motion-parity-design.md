# Jesko Jets motion parity design

Date: 2026-08-11

## Scope

This pass fixes the homepage opening sequence, hero scroll, moving logo, and the transitions that join the hero, About, fleet, specifications, benefits, and global scenes. Content, booking behavior, and existing responsive coverage stay in scope, but this pass does not add routes or backend services.

This document supersedes the related motion and section-topology descriptions in the 2026-08-10 clone design. Unchanged content and interaction requirements from that design still apply.

The target remains `https://jeskojets.com/`. Desktop parity uses a 1440 by 900 viewport. Tablet and mobile checks use 768 by 1024 and 390 by 844.

## Evidence

Runtime inspection and frame sampling found six structural differences:

- The target scales `.hero-w_bg` from 1 to 6.5 and `.hero-s` from 1 to 8 across the hero scroll. The clone scales individual image layers only to about 1.9 or 2.15.
- The target translates `.sky-bg_hero` from 0vh to 100vh. The clone scales the sky to 1.35 and moves it by only negative 8 percent.
- The target document is 10,896 pixels tall at 1440 by 900. The clone is 11,911 pixels tall. The clone renders aircraft specifications as a separate section and gives the About bridge too much flow height.
- The target uses one `.link-logo` element. It starts in the center of the aircraft window at `translateY(44vh) scale(1.25)` and reaches the header at `translateY(0) scale(1)` by the end of the hero scroll. The clone uses separate header and hero logos.
- The target turns the full-size Gulfstream image into the aircraft specification view inside one sticky fleet scene. The clone ends its plane movement, then mounts specifications as a separate page section.
- The target's globe enters at twice its wrapper size, contains a 1.58-scale WebGL globe, rotates at speed 2, and draws animated flight arcs. The clone enters below full size, rotates at speed 0.34, and has no animated routes.

## Approaches considered

### Rebuild the measured scene timeline

Use the target's section geometry, shared layers, and GSAP ranges. Keep one moving logo and place the specifications inside the fleet scroll journey. This is the approved approach because it fixes the animation and the document topology together.

### Patch the current layer transforms

Increase the existing image scales and adjust negative margins. This would improve a few screenshots, but the separate hero layers, duplicate logo, extra specification section, and incorrect page height would remain. It would also make responsive behavior harder to maintain.

### Render the target motion as video

A video could match one viewport closely, but scrolling would no longer control the scene, text would not remain interactive, and responsive layouts would diverge. This approach does not meet the clone requirements.

## Opening sequence

The first visit runs the target's full three-second preloader timing. Later visits in the same browser session use the target's one-second repeat timing. The state is stored under a session-scoped key.

The preloader contains centered text with these lines:

- Jesko Jets
- Private jet charter worldwide

Each line reveals from opacity 0 and blur 36px, then returns to the same hidden state. A dark brown gradient fills the cover. The existing globe mask image moves from mask position `50% 0%` to `50% 200%` over 1.2 seconds.

The opening of the aircraft window is part of the same timeline. The window panel moves from `translateY(0) scaleY(1)` to `translateY(-92%) scaleY(0.5)`. The knob group moves from `translateY(0)` to `translateY(-92%)`, the second knob fades from opacity 0 to 1, and the front overlay fades from opacity 1 to 0. These changes use a 1.2-second in-out ease and start after the first-visit or repeat delay.

The page remains scroll-locked until the preloader releases control. Reduced-motion mode skips the animated wait, places the window in its open state, and leaves all hero content visible.

## Hero and moving logo

`SiteHeader` owns the only desktop Jesko Jets wordmark. At the top of the page, GSAP places it over the center of the window with `translateY(44vh) scale(1.25)`. Hero scroll progress moves it into the center of the fixed navbar with `translateY(0) scale(1)`. The same element remains clickable throughout the motion.

The hero keeps a 300vh outer scroll area and one sticky 100dvh stage. The aircraft cabin layers form one background group. Desktop scroll applies these target transforms from the first to last hero frame:

- Cabin background group: scale 1 to 6.5, x percent 0 to negative 2.
- Hero content group: scale 1 to 8.
- Left heading: x 0vw to negative 50vw.
- Right heading: x 0vw to 50vw.
- Sky layer: y 0vh to 100vh.

The cabin frame must leave the viewport before the About content becomes the visual focus. No outer window edge may remain visible at the completed hero state.

Mobile keeps the 1 to 6.5 cabin zoom and 1 to 8 content zoom. It does not apply the desktop heading split or moving desktop logo when the mobile header is active.

## Connected section topology

At 1440 by 900, the assembled document follows the target coordinates:

- Hero: top 0, height 2,700.
- About content: visible within the shared sky bridge, with the main content beginning near 2,250 and measuring about 1,145.
- Fleet journey: top 3,600, height 3,600.
- Aircraft specifications: embedded in the final fleet stage instead of adding another 900-pixel flow section.
- Benefits: top 7,200, height 900.
- Flight data: top 8,100, height about 96.
- Global journey: top about 8,196, height 2,700.
- Footer: positioned inside the final global stage.

The sky layer links hero and About. The About wrapper travels through the shared transition instead of appearing as a separate blue block. Fleet and specifications share one sticky timeline. Benefits starts as the fleet scene resolves, without a blank or independent specification viewport between them.

## Fleet-to-specification transformation

The Gulfstream visual and its specifications are two states of one 3,600-pixel sticky fleet journey. The plane does not stop before an unrelated specifications page appears.

The aircraft begins large enough to enter nose-first through the viewport. During the main fleet progression, the plane scales from 1 to 0.4 and moves from y percent 0 to negative 15. This runs from the target's `25% center` trigger to `85% bottom` with scrub 1.2.

The last part of the fleet scroll performs the visual handoff:

- The aircraft image mask changes from `100% 150%` to `100% 0%`.
- The blueprint mask changes from `100% 0%` at mask y `200%` to `100% 150%` at mask y `50%`.
- Both mask timelines run from `85% bottom` to `bottom bottom` with linear scrub.
- Statistics, Gulfstream 650ER identity, and aircraft detail copy occupy the same sticky composition and become readable as the blueprint replaces the plane.

At the end of the fleet journey, the aircraft has fully yielded to the narrow vertical cabin blueprint and the three-column specification layout. Benefits begins immediately after this completed state.

## Fly Anywhere and animated globe

The global section remains a 300vh scroll journey with one sticky 100dvh stage. The top city scene, title, globe, fact card, and footer move through the same stage.

At 1440 by 900, the globe wrapper has a 528-pixel base size. It enters at `translateY(135%) scale(2)` and settles at `translateY(0) scale(1)` across the global scroll. The WebGL globe inside the wrapper uses scale 1.58. Its effective rendered diameter is about 1,669 pixels at the start and 834 pixels at the end, so the opening globe is intentionally cropped by the viewport.

The `Fly anywhere` title starts 33.333em lower and rises to its final position. The city field begins fully visible and its mask height scrubs from `100%` to `0%` while city names change through the masked list. The flight fact card passes over the globe before the footer becomes the final composition.

The WebGL globe matches the target configuration:

- No atmosphere layer.
- Ten generated flight arcs with color `#7A716E`.
- Arc stroke 0.5, dash length 0.6, dash gap 0.2, and dash animation time 8,000ms.
- A point at both ends of every route, using radius 0.5 and the same route color.
- Auto-rotation enabled at speed 2.
- Zoom and pan disabled.
- Polar angle locked while horizontal rotation remains active.
- Globe material has no shininess or specular highlight.

The existing static globe remains the mobile, reduced-motion, and WebGL failure fallback. Desktop uses the animated WebGL globe.

## Interaction parity

The benefits section is click-driven on desktop. Clicking a closed row closes the current row, opens the selected description from height 0 to auto over one second, rotates the row icon, and replaces the media with a one-second vertical reveal and scale transition. Clicking the open row closes it. The first row opens on initialization. Mobile keeps all benefit content available in document flow.

Desktop navigation items contain two copies of each label. Hover moves the first copy upward, brings the second copy from below, and moves the translucent background layer upward. Entry lasts 1.2 seconds and return lasts 0.6 seconds.

The fixed booking CTA also contains duplicate text and icon layers. Hover rolls text characters vertically with a 0.01-second stagger while the first plane icon exits toward the upper right and the second enters from the lower left. The motion lasts one second.

Footer and contact links use the target's duplicate-character rollover. The first character set exits upward and the second enters from below over 0.8 seconds with a 0.01-second stagger.

Opening the booking panel moves it from y percent 110 to 0 over one second, fades the overlay from opacity 0 to 1, replaces the fixed booking control with its close control, and locks body scrolling. Close actions reverse the same states and restore scrolling.

## Component changes

`TransitionLayer` becomes a target-shaped preloader with the source text and mask behavior. Its timeline coordinates with hero window refs through a small opening-sequence controller rather than animating an unrelated full-screen panel.

`SiteHeader` renders the single moving desktop logo. `HeroJourney` removes its duplicate logo and exposes the hero progress trigger used by the header logo.

`HeroJourney` groups the cabin layers so GSAP can apply the measured 6.5 scale to the full composition. It keeps the window panel, both knob assets, and front overlay as separate nodes for the opening timeline.

`FleetJourney` owns the final specifications scene and renders `AircraftSpecs` inside its sticky progression. `HomeExperience` no longer mounts `AircraftSpecs` as an independent flow section.

`FleetJourney` also owns the aircraft and blueprint masks. Both states stay mounted so the final scroll interval can switch through complementary mask sizes without layout movement.

`GlobalJourney` uses the measured `scale(2)` to `scale(1)` wrapper timeline and the 1.58 internal globe scale. `JetGlobe` adds target-style dashed routes and endpoint dots, raises auto-rotation speed to 2, removes atmosphere, disables zoom and pan, and locks vertical orbit.

The About bridge uses the target overlap and parallax distances. Page-level CSS sets the measured desktop section positions without adding spacer sections.

## Testing and visual verification

Automated tests will assert:

- One desktop Jesko Jets logo exists.
- The header logo has the hero-progress motion hook.
- The opening sequence contains the target text, mask, window, knob, and overlay states.
- First and repeat visits select three-second and one-second timing.
- Aircraft specifications render inside the fleet journey.
- The plane and blueprint expose complementary mask hooks for the final fleet scroll interval.
- The desktop section order does not include a standalone specification spacer.
- The global timeline uses the target globe scale and vertical travel.
- The WebGL globe config includes animated routes, endpoint dots, auto-rotation speed 2, disabled zoom and pan, and no atmosphere.
- Reduced-motion mode starts in the readable open-window state.

Browser verification will record the target and clone from navigation through the opening sequence, then sample the complete scroll at matching progress values. Screenshots will cover the opening sequence, hero at 0, 25, 50, 75, and 100 percent, every section boundary, and the footer. Desktop, tablet, and mobile full-page screenshots will be regenerated after the motion checks pass.

Final validation uses the same Chrome build, device scale factor, viewport, reduced-motion preference, and input sequence for target and clone. Test setup freezes the displayed clock and replaces browser randomness with a seeded generator before either page script runs. This removes avoidable differences in the live Dubai time and generated globe routes.

The opening sequence and full scroll journey are recorded at the browser's animation-frame cadence. Target and clone recordings are aligned to the first active animation frame. Automated image comparison runs for every captured frame, not only section screenshots. The report records pixel difference, perceptual difference, changed region, and timeline position for each mismatch.

Interaction verification covers every navigation link, contact link, booking trigger, booking field and validation state, booking close path, mobile menu control, benefit state change, hover animation, keyboard path, globe animation, viewport change, reduced-motion mode, WebGL failure fallback, and first-visit versus repeat-visit loader behavior.

Dynamic WebGL rasterization can vary by GPU even with identical scene data. Validation therefore requires exact DOM, CSS, GSAP progress, globe configuration, and route data parity, then uses perceptual image comparison for the WebGL canvas. All non-WebGL regions use the strict pixel comparison.

## Acceptance criteria

- First-visit and repeat-visit opening behavior match the target timing and sequence.
- The aircraft window opens before scrolling begins.
- The center Jesko Jets wordmark becomes the fixed navbar logo during hero scroll.
- Hero zoom reaches the target full-frame state, with no cabin window visible at completion.
- The sky moves through the scene at the target rate.
- About, fleet, specifications, benefits, and global scenes read as one continuous scroll journey.
- The Gulfstream aircraft transforms into its blueprint and specification state during the final fleet scroll interval.
- Fly Anywhere uses the target's oversized moving globe, animated routes, city mask, fact-card passage, and footer resolution.
- Frame-by-frame opening and scroll comparisons show no material visual or timing mismatch outside documented WebGL rasterization variance.
- Every interactive and responsive state matches the target behavior under the same input sequence.
- Benefits, navigation, booking CTA, booking overlay, footer links, menu, and keyboard paths use the target trigger, state order, duration, easing, and cleanup behavior.
- Any remaining discrepancy is recorded with its exact frame, region, cause, and measured difference. The work is not complete while an unexplained material discrepancy remains.
- Desktop document height and section boundaries match the target within normal browser rounding.
- TypeScript, unit tests, end-to-end tests, and `npm run build` pass.
