"use client";

import { useState } from "react";
import type { BenefitItem } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function BenefitsSection({ benefits }: { benefits: BenefitItem[] }) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section id="benefits" className={styles.benefits} data-has-active={active !== null}>
      <h2 className={styles.benefitsLabel}>A BETTER WAY TO FLY</h2>
      <div className={styles.benefitsGrid}>
        <div className={styles.benefitList}>
          {benefits.map((benefit, index) => (
            <article
              data-benefit-card
              data-active={index === active}
              className={styles.benefitCard}
              key={benefit.title}
            >
              <button
                className={styles.benefitToggle}
                type="button"
                aria-expanded={index === active}
                aria-controls={`benefit-${index}`}
                onClick={() => setActive((current) => current === index ? null : index)}
              >
                <h3>{benefit.title}</h3>
                <span className={styles.benefitIcon} aria-hidden="true"><i /><i /></span>
              </button>
              <div className={styles.benefitDescription} id={`benefit-${index}`}>
                <p>{benefit.description}</p>
              </div>
              <img className={styles.benefitInlineImage} src={benefit.media} alt={benefit.alt} />
            </article>
          ))}
        </div>
        <div className={styles.benefitMedia} aria-hidden="true">
          {benefits.map((benefit, index) => (
            <div data-benefit-media data-active={index === active} className={styles.benefitMediaLayer} key={benefit.title}>
              <img src={benefit.media} alt="" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
