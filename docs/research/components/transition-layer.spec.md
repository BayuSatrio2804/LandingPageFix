# TransitionLayer specification

## Contract

- Target file: `src/components/transitions/TransitionLayer.tsx`.
- References: `opening-early.png`, `opening-text.png`, `opening-window.png`, `opening-final.png`.
- Fixed inset layer, z-index above header and dialog, pointer events captured while active.
- First session visit duration is `3s`; repeat visit duration is `1s`, keyed by `sessionStorage.hasVisited`.

## Structure and visuals

- Dark brown `#312726` gradient cover.
- Center lockup: small uppercase `JESKO JETS` above `Private jet charter worldwide`.
- Window assembly reuses the hero cabin/window layers so the final preloader frame and first hero frame are geometrically identical.
- No independent logo remains centered after the transition; the page’s shared `.link-logo` owns that role.

## Timeline

- Lock body scroll and set the Lenis-prevent attribute while active.
- Text lines: blur `36px`, opacity `0` to clear/opaque, duration `1`, stagger `.08`, custom `Out`; exit duration `.6`, stagger `.02`, custom `In`, starting at the visit-delay boundary.
- Background mask: `--mask-size: 100% 200%`, `--mask-y: 0% -> 200%`, duration `1.2`, delay `visitDelay - .4`, custom `Out`.
- Window: `yPercent: 0 -> -92`, `scaleY: 1 -> .5`, duration `1.2`, delay `visitDelay`, custom `InOut`.
- Knob 1: `yPercent: 0 -> -92`; knob 2 opacity `0 -> 1`; both duration `1.2`, delay `visitDelay`.
- Front-over: opacity `1 -> 0`, duration `1.2`, delay `visitDelay + .4`.
- Cover autoAlpha `1 -> 0`, duration `.6`, delay `.4` after the hold, then display none and restore scrolling.

## Alternate states

- Reduced motion: show lockup without blur for no more than the repeat duration, then reveal hero immediately.
- Hydration failure: CSS timeout makes cover non-blocking and hidden.
