"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

interface CounterProps {
  target: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}

export function Counter({ target, prefix = "", suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(prefersReducedMotion() ? target : 0);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      setDisplay(target);
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const proxy = { value: 0 };
    const context = gsap.context(() => {
      gsap.to(proxy, {
        value: target,
        duration: 1.5,
        ease: "power2.out",
        onUpdate: () => setDisplay(Math.round(proxy.value)),
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
        },
      });
    });

    return () => context.revert();
  }, [target]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
