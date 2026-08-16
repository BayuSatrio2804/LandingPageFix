"use client";

import { useLayoutEffect, useRef, type ElementType } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

interface SplitRevealProps {
  text: string;
  as?: ElementType;
  className?: string;
  style?: React.CSSProperties;
}

export function SplitReveal({ text, as: Tag = "h2", className, style }: SplitRevealProps) {
  const ref = useRef<HTMLElement>(null);
  const words = text.split(" ");

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    const spans = el.querySelectorAll("[data-split-word]");
    if (spans.length === 0) return;

    if (prefersReducedMotion()) {
      gsap.set(spans, { opacity: 1, y: 0 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        spans,
        { opacity: 0, yPercent: 100 },
        {
          opacity: 1,
          yPercent: 0,
          duration: 0.6,
          stagger: 0.04,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [text]);

  return (
    <Tag ref={ref} className={className} style={{ overflow: "hidden", ...style }}>
      {words.map((word, index) => (
        <span key={`${word}-${index}`} style={{ display: "inline-block", overflow: "hidden" }}>
          <span data-split-word style={{ display: "inline-block", opacity: 0 }}>
            {word}
            {index < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
