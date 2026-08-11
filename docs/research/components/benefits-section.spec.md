# BenefitsSection specification

## Contract

- Target file: `src/components/sections/BenefitsSection.tsx`.
- Reference: `benefits.png`.
- Click-driven accordion with four rows and a stacked portrait media area. Do not bind active state to page scroll.

## States

- Keys and order: Pets, 24/7 availability, Onboard services, Efficient.
- Initialize by opening the first key through the same animation path used for clicks.
- Clicking the active row closes it. Clicking another row closes the prior key, then opens the new key.
- Every opened media item receives the next z-index so it covers the previous layer without a blank flash.

## Open animation

- Kill in-flight tweens for that row and media; reset description height `0`, overflow hidden.
- Media wrapper `yPercent: 100 -> 0`, duration `1`, custom `Out`.
- Media image `yPercent: -50 -> 0`, `scale: 2 -> 1`, duration `1`, custom `Out`.
- Description height `0 -> auto`, duration `1`, custom `Out`, followed by ScrollTrigger refresh.
- Secondary icon rotate `0 -> 90`, duration `.6`, custom `InOut`.
- Description split text uses the shared line reveal.

## Close animation

- Description height to `0`, duration `1`, custom `Out`, then refresh.
- Secondary icon rotates to `180`, duration `.6`, custom `InOut`; description text runs the shared out reveal.

## Layout and responsive

- Desktop: `100dvh`, cream background, left accordion/right portrait stack; 24px headings and source divider opacity.
- Below `992px`, retain click behavior with a compact media area associated with the active row. Preserve all source copy and local WebP media.
- Buttons expose `aria-expanded` and `aria-controls`; hidden descriptions use inert/hidden semantics after close completes.
