"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

const DESKTOP_HOVER_QUERY = "(min-width: 992px) and (hover: hover)";
const HOVER_TARGET_SELECTOR = "a, button, [data-cursor-hover]";

export function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !window.matchMedia(DESKTOP_HOVER_QUERY).matches) return;

    const ring = ringRef.current;
    if (!ring) return;

    const setX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
    const setY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });

    const onMove = (event: MouseEvent) => {
      setX(event.clientX);
      setY(event.clientY);
    };

    const onOver = (event: MouseEvent) => {
      const target = event.target;
      if (target instanceof Element && target.closest(HOVER_TARGET_SELECTOR)) {
        ring.setAttribute("data-hover", "true");
      }
    };

    const onOut = (event: MouseEvent) => {
      const related = event.relatedTarget;
      const stillInside =
        related instanceof Element && related.closest(HOVER_TARGET_SELECTOR);
      if (!stillInside) ring.removeAttribute("data-hover");
    };

    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseover", onOver);
    document.addEventListener("mouseout", onOut);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 20,
        height: 20,
        marginTop: -10,
        marginLeft: -10,
        borderRadius: "50%",
        border: "1px solid rgba(236, 106, 44, 0.9)",
        pointerEvents: "none",
        zIndex: 9999,
        transition: "width .25s ease, height .25s ease, margin .25s ease, background-color .25s ease",
        mixBlendMode: "difference",
      }}
      className="dml-custom-cursor"
    />
  );
}
