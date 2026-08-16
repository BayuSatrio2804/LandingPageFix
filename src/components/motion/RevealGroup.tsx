"use client";

import { useLayoutEffect, useRef, type ElementType, type ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

interface RevealGroupProps {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  itemSelector?: string;
  stagger?: number;
  y?: number;
  style?: React.CSSProperties;
  [key: `data-${string}`]: unknown;
  "aria-label"?: string;
}

export function RevealGroup({
  children,
  as: Tag = "div",
  className,
  itemSelector = ":scope > *",
  stagger = 0.1,
  y = 24,
  style,
  ...rest
}: RevealGroupProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.querySelectorAll(itemSelector);
    if (items.length === 0) return;

    if (prefersReducedMotion()) {
      gsap.set(items, { opacity: 1, y: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [itemSelector, stagger, y]);

  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
}
