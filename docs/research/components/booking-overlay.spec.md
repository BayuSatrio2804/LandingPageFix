# BookingOverlay specification

## Contract

- Target file: `src/components/overlays/BookingOverlay.tsx`.
- Reference: `booking-overlay.png`.
- Fixed `100vw` by `100dvh`, z-index `999`; translucent scrim plus rounded bottom panel.

## Opening

- Set overlay display block, lock body scroll, and set Lenis-prevent.
- Main panel `yPercent: 110 -> 0`, duration `1`, custom `Out`.
- Success layer `y: 110vh -> 0`, rotate `0`, duration `1`, custom `Out`.
- Scrim opacity `0 -> 1`, duration `1`, custom `Out`.
- Fixed CTA container rises by `panelHeight - 1.667em`; open CTA moves `x: 0 -> 3.333em` and hides; close CTA moves `x: -3.333em -> 0` and shows, all duration `1`.

## Closing

- Panel `yPercent -> 110`, duration `1`, custom `Out`, then hide overlay.
- Success layer `y -> 110vh`, rotate `25`, duration `1`, custom `In`.
- Scrim opacity to `0`; CTA returns to `y: 0`; open/close controls swap back; restore scrolling.

## Surface and form

- Desktop panel: 60px side margins, 36px bottom offset/padding, radius 23.99px, white surface, brown `#312726` text.
- Fields: `NAME / Type...`, `EMAIL / Email...`, `PHONE / Phone...`, `ARRIVING / City, Country...`; consent `BY SUBMITTING, YOU AGREE TO OUR PRIVACY POLICY`; circular arrow submit.
- States: closed, opening, idle, invalid, submitting, success, closing. Submission is simulated locally; no network request.
- Clone accessibility additions: semantic dialog, initial focus, focus trap, Escape and scrim dismissal, return focus to the invoking CTA.

## Responsive

- Below `992px`, panel uses safe-area gutters and stacks fields while retaining the same 110% vertical motion and CTA swap.
