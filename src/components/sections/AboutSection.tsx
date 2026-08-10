"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DiagramLogo } from "@/components/icons";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function AboutSection({ content }: { content: SiteContent["about"] }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
        y: 52, opacity: 0, stagger: 0.09, duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 72%" },
      });
      gsap.to("[data-about-cloud]", {
        xPercent: -18, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 1 },
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="about" className={styles.about}>
      <img className={styles.aboutSky} src="/assets/about/sky-about.avif" alt="" />
      <img data-about-cloud className={styles.aboutCloud} src="/assets/about/clouds.webp" alt="" />
      <div className={styles.aboutContent}>
        <h2 data-about-reveal className={styles.aboutStatement}>{content.statement}</h2>
        <div className={styles.aboutGrid}>
          <div data-about-reveal className={styles.brandLockup}>
            <DiagramLogo />
            <span>JESKO JETS<br /><strong>GLOBAL PRIVATE AVIATION</strong></span>
          </div>
          <div className={styles.featureGrid}>
            {content.features.map((feature) => (
              <article data-about-reveal className={styles.feature} key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

