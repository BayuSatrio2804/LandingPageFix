export function prefersReducedMotion(media?: MediaQueryList): boolean {
  if (media) {
    return media.matches;
  }

  if (typeof window === "undefined") {
    return false;
  }

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
