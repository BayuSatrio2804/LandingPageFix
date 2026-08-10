# BookingOverlay specification

## Overview
- Target file: `src/components/overlays/BookingOverlay.tsx`
- Screenshot: `docs/design-references/booking-overlay.png`
- Interaction model: click-driven dialog

## DOM structure
Fixed scrim, bottom panel, Contact title, close button, name/email/phone/arriving fields, consent, circular submit, and success state.

## Computed styles
- Overlay fixed inset 0, z-index 999.
- Scrim rgba(0,0,0,.4).
- Desktop panel: left/right 60px, bottom 36px, white, padding 36px, radius 23.99px.
- Panel measured 1320px by 170px in idle source state.
- Text #312726.

## States and behaviors
Closed, opening, idle, invalid, submitting, success, closing.
Escape, backdrop, and close dismiss. Focus stays in dialog and returns to trigger. Body scroll locks.
No fetch. Simulated submit resolves locally.

## Fields
NAME / Type...; EMAIL / Email...; PHONE / Phone...; ARRIVING / City, Country...; consent text.

## Responsive
Mobile panel fills most of viewport width and stacks fields.

