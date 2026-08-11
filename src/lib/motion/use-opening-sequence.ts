"use client";

import { useLayoutEffect, type RefObject } from "react";
import { gsap } from "gsap";

import { getOpeningDelay, JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

const VISIT_KEY = "hasVisited";

export function useOpeningSequence(
  scope: RefObject<HTMLElement | null>,
): void {
  useLayoutEffect(() => {
    const root = scope.current;
    if (!root) return;

    let hasVisited = false;
    try {
      hasVisited = sessionStorage.getItem(VISIT_KEY) === "true";
      sessionStorage.setItem(VISIT_KEY, "true");
    } catch {
      hasVisited = false;
    }

    const unlockPage = () => {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-lenis-prevent");
    };

    document.body.style.overflow = "hidden";
    document.body.setAttribute("data-lenis-prevent", "");

    if (prefersReducedMotion()) {
      gsap.set(root, { autoAlpha: 0, display: "none" });
      unlockPage();
      return unlockPage;
    }

    const delay = getOpeningDelay(hasVisited);
    const duration = JESKO_MOTION.opening.windowDuration;
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        onComplete: () => {
          gsap.set(root, { display: "none" });
          unlockPage();
        },
      });

      timeline
        .fromTo(
          "[data-preloader-line]",
          { filter: "blur(36px)", opacity: 0 },
          {
            filter: "blur(0px)",
            opacity: 1,
            duration: 1,
            stagger: 0.08,
            ease: "power4.out",
          },
          0,
        )
        .to(
          "[data-preloader-line]",
          {
            filter: "blur(36px)",
            opacity: 0,
            duration: 0.6,
            stagger: 0.02,
            ease: "power2.in",
          },
          delay,
        )
        .fromTo(
          "[data-preloader-bg]",
          { "--mask-size": "100% 200%", "--mask-y": "0%" },
          {
            "--mask-size": "100% 200%",
            "--mask-y": "200%",
            duration,
            ease: "power4.out",
          },
          delay - 0.4,
        )
        .fromTo(
          "[data-window-panel]",
          { yPercent: 0, scaleY: 1 },
          { yPercent: -92, scaleY: 0.5, duration, ease: "power4.inOut" },
          delay,
        )
        .fromTo(
          "[data-window-knob]",
          { yPercent: 0 },
          { yPercent: -92, duration, ease: "power4.inOut" },
          delay,
        )
        .fromTo(
          "[data-window-knob-2]",
          { opacity: 0 },
          { opacity: 1, duration, ease: "power4.inOut" },
          delay,
        )
        .fromTo(
          "[data-window-front-over]",
          { opacity: 1 },
          { opacity: 0, duration, ease: "power4.inOut" },
          delay + 0.4,
        )
        .to(
          root,
          { autoAlpha: 0, duration: 0.6, ease: "power4.out" },
          delay + 0.4,
        );
    }, root);

    return () => {
      context.revert();
      unlockPage();
    };
  }, [scope]);
}
