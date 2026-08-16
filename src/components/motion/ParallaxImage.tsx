"use client";

import { useLayoutEffect, useRef, type ImgHTMLAttributes } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

interface ParallaxImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  range?: number;
}

export function ParallaxImage({ range = 8, style, ...rest }: ParallaxImageProps) {
  const ref = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -range },
        {
          yPercent: range,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [range]);

  return <img ref={ref} style={{ willChange: "transform", ...style }} {...rest} />;
}
