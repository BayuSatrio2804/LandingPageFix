# SiteFooter specification

## Contract

- Target file: `src/components/layout/SiteFooter.tsx`.
- Reference: `footer.png` and `global-progress-100.png`.
- Footer is mounted inside `.globe-bot-w`, occupying the final about 480px of the 300vh global journey. It must not add document height after GlobalJourney.

## Visual structure

- Dark `#312726` surface with white text.
- Closing statement, inquiry contacts, privacy/copyright row, and agency credit.
- Main headings use 24px/24px with `-1.536px` tracking; compact view stacks blocks with source gutters.
- Copy: `Fly anywhere with total comfort and control`; `FOR INQUIRIES`; source email/phone; dynamic current-year copyright; `PRIVACY POLICY`; `MADE BY THE FIRST THE LAST`.

## Interactions

- Text links use duplicate character rows. On pointer enter, first chars move `yPercent: -100` and fade; second chars move `100 -> 0` and fade in, duration `.8`, stagger `.01`, custom `Out`.
- Agency credit Lottie pauses at frame 0, animates to 50% over `1s` on enter, then to 100% over `1s` on leave.
- Keyboard focus exposes the same visual end state without requiring hover.

## Responsive and CTA relationship

- Below `992px`, stack the same blocks and retain generous safe-area-aware gutters.
- Parent global choreography moves the fixed booking CTA upward by `16.632em` while `.globe-bot-w` crosses `top bottom -> bottom bottom`, preventing overlap.
