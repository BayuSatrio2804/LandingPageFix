"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { JetGlobe } from "@/components/globe/JetGlobe";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface GlobalJourneyProps {
  content: SiteContent["global"];
  reducedMotion?: boolean;
}

export function GlobalJourney({ content, reducedMotion = false }: GlobalJourneyProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current || reducedMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      timeline
        .to("[data-global-top]", { yPercent: -70, opacity: .2, ease: "none" }, .1)
        .fromTo("[data-global-globe]", { yPercent: 24, scale: .72 }, { yPercent: -12, scale: 1, ease: "power2.inOut" }, 0)
        .fromTo("[data-global-fact]", { xPercent: -110, opacity: 0 }, { xPercent: 0, opacity: 1, ease: "power2.out" }, .5);
    }, root);
    return () => context.revert();
  }, [reducedMotion]);

  return (
    <section ref={root} id="global" className={styles.global}>
      <div className={styles.globalStage}>
        <div data-global-top className={styles.globalTop}>
          <h2>{content.title}</h2>
          <div className={styles.cities}>
            {content.cities.map((city) => (
              <article className={styles.city} key={city.name}><h3>{city.name}</h3></article>
            ))}
          </div>
        </div>
        <div data-global-globe className={styles.globeWrap}>
          <JetGlobe reducedMotion={reducedMotion} />
        </div>
        <article data-global-fact className={styles.factCard}>
          <h3>{content.factTitle}</h3>
          <h4>{content.factLabel}</h4>
          <p>{content.factDescription}</p>
        </article>
      </div>
    </section>
  );
}

