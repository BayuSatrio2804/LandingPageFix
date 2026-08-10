"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { LogoWordmark } from "@/components/icons";
import styles from "@/components/experience/experience.module.css";

export function TransitionLayer() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(root.current, { yPercent: -100 });
      return;
    }
    const timeline = gsap.timeline({ delay: .18 });
    timeline.to(root.current, { yPercent: -100, duration: 1.1, ease: "expo.inOut" });
    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div ref={root} className={styles.transition} data-transition-layer aria-hidden="true">
      <LogoWordmark />
    </div>
  );
}
