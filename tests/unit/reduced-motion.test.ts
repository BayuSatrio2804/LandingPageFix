import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

it("returns true when reduced motion media query matches", () => {
  const media = { matches: true } as MediaQueryList;

  expect(prefersReducedMotion(media)).toBe(true);
});

it("returns false when reduced motion media query does not match", () => {
  const media = { matches: false } as MediaQueryList;

  expect(prefersReducedMotion(media)).toBe(false);
});

