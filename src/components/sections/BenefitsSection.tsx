"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BenefitItem } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function BenefitsSection({ benefits }: { benefits: BenefitItem[] }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(max-width: 767px)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = gsap.utils.toArray<HTMLElement>("[data-benefit-card]", root.current);
    const media = gsap.utils.toArray<HTMLElement>("[data-benefit-media]", root.current);
    const context = gsap.context(() => {
      cards.forEach((card, index) => {
        gsap.to(media, {
          opacity: (mediaIndex) => mediaIndex === index ? 1 : 0,
          duration: .5,
          scrollTrigger: {
            trigger: card,
            start: "top 58%",
            toggleActions: "play none none reverse",
          },
        });
      });
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="benefits" className={styles.benefits}>
      <h2 className={styles.benefitsLabel}>A BETTER WAY TO FLY</h2>
      <div className={styles.benefitsGrid}>
        <div className={styles.benefitList}>
          {benefits.map((benefit) => (
            <article data-benefit-card className={styles.benefitCard} key={benefit.title}>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
              <img className={styles.benefitInlineImage} src={benefit.media} alt={benefit.alt} />
            </article>
          ))}
        </div>
        <div className={styles.benefitMedia} aria-hidden="true">
          {benefits.map((benefit) => (
            <img data-benefit-media src={benefit.media} alt="" key={benefit.title} />
          ))}
        </div>
      </div>
    </section>
  );
}

