# SiteHeader specification

## Contract

- Target file: `src/components/layout/SiteHeader.tsx`.
- Reference: `header-hero.png` and hero progress frames.
- Fixed transparent header, z-index below preloader/dialog and above scenes.
- Breakpoint: desktop at `min-width: 992px`; compact/mobile below `992px`.

## Shared moving wordmark

- Render one `.link-logo`, not a hero duplicate.
- Initial hero position: `y: 44vh`, `scale: 1.25`, `translateZ: 10`.
- Final header position: `y: 0`, `scale: 1`, `translateZ: 10`.
- Trigger `.hero_scroll-area`, start `top top`, end `bottom bottom`, scrub `true`, CSS ease equivalent to production `ease` cubic Bezier `.25,.1,.25,1`.
- The wordmark remains clickable/focusable at every progress value and links to page top.

## Desktop header

- Gutter `6.667vw`; white text over hero/global and brown text over light scenes via theme class changes.
- Links: About, Our Fleet, Advantages, Global, `info@jeskojets.com`, `+971 54 432 5050`.
- Each nav item contains two label copies plus the background layer. Enter: first label `yPercent: -100`, opacity `0`; second `100 -> 0`, opacity `0 -> 1`; background `yPercent: -100`; timeline progress to `1` over `1.2s`, custom `Out`. Leave reverses to `0` over `.6s`.
- Anchor activation uses Lenis and preserves the URL hash.

## Compact/mobile menu

- At 390px width the trigger is 38 by 34px at x `327px`, y `19px`, aligned to the right safe gutter.
- Opening locks body scroll, shows fixed menu and scrim, fades scrim over `.6s`, and enters menu rows from `xPercent: -50`, opacity `0`, duration `.6`, stagger `.1`.
- Three menu bars morph to an X: outer bars rotate `45`/`-45` with ±20% translation; middle bar scaleX `1 -> 0`, duration `.6`, custom `InOut`.
- Closing reverses opacity and bar transforms, hides layer after completion, and restores scrolling. Trigger, Escape, scrim, and link activation close it.
