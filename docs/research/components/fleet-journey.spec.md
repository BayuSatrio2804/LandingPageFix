# FleetJourney specification

## Contract

- Target file: `src/components/sections/FleetJourney.tsx`.
- References: `fleet-progress-00.png` through `fleet-progress-100.png`.
- `.jet_scroll-area`: `400vh`; one sticky `100dvh` stage owns every legacy, luxury, jet, and blueprint/spec state.

## Scene progression

- Opening retains the overlapping sky bridge and reveals `Fly the Legacy`.
- `.light-bg` opacity `0 -> 1`, trigger fleet `top top -> center center`, scrub `true`, making the background cream without a section seam.
- `Fly in Luxury`, `Luxury that moves with you`, `GULFSTREAM 650ER`, and source description appear with the target typography and spatial offsets.
- Plane is the Gulfstream 650ER asset and remains a separate transparent layer.

## Plane-to-blueprint transformation

- `.jet`: `scale: 1, yPercent: 0 -> scale: .4, yPercent: -15`; trigger `25% center -> 85% bottom`; scrub `1.2`; custom `In`.
- `.jet-w, .spec-w`: `yPercent: 0 -> 100`; trigger `50% center -> 85% bottom`; scrub `1.2`; linear.
- `.img-jet`: mask `--mask-size: 100% 150% -> 100% 0%`; trigger `85% bottom -> bottom bottom`; scrub `true`.
- `.blueprint`: mask size `100% 0% -> 100% 150%` and mask y `200% -> 50%` across the same last-15% trigger.
- The terminal frame is the aircraft specification composition; no standalone section follows.

## Responsive and resilience

- Desktop blueprint asset is used at `min-width: 992px`; compact/mobile blueprint below it.
- Compact layout preserves the transform order while stacking identity, blueprint, description, then stats inside the same 400vh scene.
- Reduced motion displays the terminal cream specification composition with all content visible.
