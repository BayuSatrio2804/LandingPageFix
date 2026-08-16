"use client";

import { useEffect, useState, type PropsWithChildren } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { createLenis } from "@/lib/motion/create-lenis";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

export function ExperienceShell({ children }: PropsWithChildren) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReduced(prefersReducedMotion(media));
    syncPreference();
    media.addEventListener("change", syncPreference);

    if (media.matches) {
      return () => media.removeEventListener("change", syncPreference);
    }

    gsap.registerPlugin(ScrollTrigger);
    gsap.ticker.lagSmoothing(0);

    const lenis = createLenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.05,
    });
    const parityWindow = window as typeof window & { lenis?: typeof lenis };
    parityWindow.lenis = lenis;
    const updateScroll = () => ScrollTrigger.update();
    const tick = (time: number) => lenis.raf(time * 1000);

    lenis.on("scroll", updateScroll);
    gsap.ticker.add(tick);

    let refreshTimeout: ReturnType<typeof setTimeout> | undefined;
    const scheduleRefresh = () => {
      clearTimeout(refreshTimeout);
      refreshTimeout = setTimeout(() => ScrollTrigger.refresh(), 50);
    };

    if (document.readyState === "complete") {
      scheduleRefresh();
    } else {
      window.addEventListener("load", scheduleRefresh);
    }
    void document.fonts?.ready?.then(scheduleRefresh);

    return () => {
      media.removeEventListener("change", syncPreference);
      window.removeEventListener("load", scheduleRefresh);
      clearTimeout(refreshTimeout);
      gsap.ticker.remove(tick);
      lenis.off("scroll", updateScroll);
      lenis.destroy();
      if (parityWindow.lenis === lenis) Reflect.deleteProperty(parityWindow, "lenis");
    };
  }, []);

  useEffect(() => {
    if (!document.querySelector('[data-barba="wrapper"]')) return;

    let disposed = false;
    let initialized = false;

    void import("@barba/core")
      .then(({ default: barba }) => {
        if (disposed) return;
        const transitionLayer = () =>
          document.querySelector<HTMLElement>("[data-transition-layer]");

        barba.init({
          preventRunning: true,
          prevent: ({ el }) =>
            el instanceof HTMLAnchorElement &&
            (el.hash.length > 0 || el.origin !== window.location.origin),
          transitions: [
            {
              name: "curtain",
              leave() {
                const layer = transitionLayer();
                if (!layer) return;
                return gsap.to(layer, {
                  yPercent: 0,
                  duration: 0.72,
                  ease: "expo.inOut",
                });
              },
              enter() {
                const layer = transitionLayer();
                if (!layer) return;
                return gsap.to(layer, {
                  yPercent: -100,
                  duration: 0.9,
                  ease: "expo.inOut",
                });
              },
            },
          ],
        });
        initialized = true;
      })
      .catch(() => undefined);

    return () => {
      disposed = true;
      if (!initialized) return;
      void import("@barba/core").then(({ default: barba }) => barba.destroy());
    };
  }, []);

  return (
    <div
      data-testid="experience-shell"
      data-motion={reduced ? "reduced" : "full"}
    >
      {children}
    </div>
  );
}
