"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AircraftSpecs } from "@/components/sections/AircraftSpecs";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function FleetJourney({ aircraft }: { aircraft: SiteContent["aircraft"] }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      timeline
        .fromTo("[data-fleet-title]", { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, ease: "power2.out" }, 0)
        .to("[data-fleet-title]", { yPercent: -55, opacity: 0, ease: "power2.in" }, .28)
        .fromTo("[data-jet]", { scale: 1.35, yPercent: 15 }, { scale: .88, yPercent: -2, ease: "power2.inOut" }, .18)
        .fromTo("[data-fleet-copy]", { y: 50, opacity: 0 }, { y: 0, opacity: 1, ease: "power2.out" }, .55);
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="flight" className={styles.fleet}>
      <div className={styles.fleetStage}>
        <h2 data-fleet-title className={styles.fleetTitle}>{aircraft.eyebrow}</h2>
        <div data-fleet-title className={styles.fleetLuxury}>{aircraft.title}</div>
        <img data-jet className={styles.jetImage} src="/assets/fleet/gulfstream-650er.webp" alt="Jet gulfstream 650ER" />
        <div data-fleet-copy className={styles.fleetCopy}>
          <div><h3>{aircraft.subtitle}</h3><p className={styles.model}>{aircraft.model}</p></div>
          <p>{aircraft.description}</p>
        </div>
        <AircraftSpecs aircraft={aircraft} embedded />
      </div>
    </section>
  );
}
