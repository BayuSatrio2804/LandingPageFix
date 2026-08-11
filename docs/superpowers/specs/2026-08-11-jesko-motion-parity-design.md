# Jesko Jets motion parity design

Date: 2026-08-11

## Scope

This pass fixes the homepage opening sequence, hero scroll, moving logo, and the transitions that join the hero, About, fleet, specifications, benefits, and global scenes. Content, booking behavior, and existing responsive coverage stay in scope, but this pass does not add routes or backend services.

The target remains `https://jeskojets.com/`. Desktop parity uses a 1440 by 900 viewport. Tablet and mobile checks use 768 by 1024 and 390 by 844.

## Evidence

Runtime inspection and frame sampling found four structural differences:

- The target scales `.hero-w_bg` from 1 to 6.5 and `.hero-s` from 1 to 8 across the hero scroll. The clone scales individual image layers only to about 1.9 or 2.15.
- The target translates `.sky-bg_hero` from 0vh to 100vh. The clone scales the sky to 1.35 and moves it by only negative 8 percent.
- The target document is 10,896 pixels tall at 1440 by 900. The clone is 11,911 pixels tall. The clone renders aircraft specifications as a separate section and gives the About bridge too much flow height.
- The target uses one `.link-logo` element. It starts in the center of the aircraft window at `translateY(44vh) scale(1.25)` and reaches the header at `translateY(0) scale(1)` by the end of the hero scroll. The clone uses separate header and hero logos.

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

## Component changes

`TransitionLayer` becomes a target-shaped preloader with the source text and mask behavior. Its timeline coordinates with hero window refs through a small opening-sequence controller rather than animating an unrelated full-screen panel.

`SiteHeader` renders the single moving desktop logo. `HeroJourney` removes its duplicate logo and exposes the hero progress trigger used by the header logo.

`HeroJourney` groups the cabin layers so GSAP can apply the measured 6.5 scale to the full composition. It keeps the window panel, both knob assets, and front overlay as separate nodes for the opening timeline.

`FleetJourney` owns the final specifications scene and renders `AircraftSpecs` inside its sticky progression. `HomeExperience` no longer mounts `AircraftSpecs` as an independent flow section.

The About bridge uses the target overlap and parallax distances. Page-level CSS sets the measured desktop section positions without adding spacer sections.

## Testing and visual verification

Automated tests will assert:

- One desktop Jesko Jets logo exists.
- The header logo has the hero-progress motion hook.
- The opening sequence contains the target text, mask, window, knob, and overlay states.
- First and repeat visits select three-second and one-second timing.
- Aircraft specifications render inside the fleet journey.
- The desktop section order does not include a standalone specification spacer.
- Reduced-motion mode starts in the readable open-window state.

Browser verification will record the target and clone from navigation through the opening sequence, then sample the complete scroll at matching progress values. Screenshots will cover the opening sequence, hero at 0, 25, 50, 75, and 100 percent, every section boundary, and the footer. Desktop, tablet, and mobile full-page screenshots will be regenerated after the motion checks pass.

## Acceptance criteria

- First-visit and repeat-visit opening behavior match the target timing and sequence.
- The aircraft window opens before scrolling begins.
- The center Jesko Jets wordmark becomes the fixed navbar logo during hero scroll.
- Hero zoom reaches the target full-frame state, with no cabin window visible at completion.
- The sky moves through the scene at the target rate.
- About, fleet, specifications, benefits, and global scenes read as one continuous scroll journey.
- Desktop document height and section boundaries match the target within normal browser rounding.
- TypeScript, unit tests, end-to-end tests, and `npm run build` pass.
