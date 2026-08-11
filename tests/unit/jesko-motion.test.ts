import { describe, expect, it } from "vitest";

import { getOpeningDelay, JESKO_MOTION } from "@/lib/motion/jesko-motion";

describe("Jesko motion contract", () => {
  it("matches measured opening and scroll values", () => {
    expect(getOpeningDelay(false)).toBe(3);
    expect(getOpeningDelay(true)).toBe(1);
    expect(JESKO_MOTION.opening.windowDuration).toBe(1.2);
    expect(JESKO_MOTION.hero.backgroundScale).toEqual([1, 6.5]);
    expect(JESKO_MOTION.hero.contentScale).toEqual([1, 8]);
    expect(JESKO_MOTION.hero.skyY).toEqual(["0vh", "100vh"]);
    expect(JESKO_MOTION.logo.y).toEqual(["44vh", "0vh"]);
    expect(JESKO_MOTION.logo.scale).toEqual([1.25, 1]);
    expect(JESKO_MOTION.fleet.planeScale).toEqual([1, 0.4]);
    expect(JESKO_MOTION.fleet.planeYPercent).toEqual([0, -15]);
    expect(JESKO_MOTION.global.wrapperScale).toEqual([2, 1]);
    expect(JESKO_MOTION.global.globeScale).toBe(1.58);
  });

  it("is deeply immutable at the type boundary", () => {
    expect(Object.isFrozen(JESKO_MOTION)).toBe(true);
    expect(Object.isFrozen(JESKO_MOTION.hero)).toBe(true);
    expect(Object.isFrozen(JESKO_MOTION.hero.backgroundScale)).toBe(true);
  });
});
