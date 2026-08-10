"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { BenefitItem } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function BenefitsSection({ benefits }: { benefits: BenefitItem[] }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (
      !root.current ||
      root.current.getBoundingClientRect().height === 0 ||
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) return;
    gsap.registerPlugin(ScrollTrigger);
    const cards = gsap.utils.toArray<HTMLElement>("[data-benefit-card]", root.current);
    const media = gsap.utils.toArray<HTMLElement>("[data-benefit-media]", root.current);
    const context = gsap.context(() => {
      const activate = (index: number) => {
        cards.forEach((card, cardIndex) => {
          card.dataset.active = String(cardIndex === index);
        });
        gsap.to(media, {
          opacity: (mediaIndex) => mediaIndex === index ? 1 : 0,
          duration: .5,
          overwrite: "auto",
        });
      };

      cards.forEach((card, index) => {
        ScrollTrigger.create({
          trigger: card,
          start: "top 58%",
          onEnter: () => activate(index),
          onEnterBack: () => activate(index),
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
          {benefits.map((benefit, index) => (
            <article
              data-benefit-card
              data-active={index === 0}
              className={styles.benefitCard}
              key={benefit.title}
            >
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
