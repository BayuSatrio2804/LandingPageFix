"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoWordmark, PlaneIcon } from "@/components/icons";
import { LottieMark } from "@/components/lottie/LottieMark";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface HeroJourneyProps {
  content: SiteContent["hero"];
  onBook(): void;
}

export function HeroJourney({ content, onBook }: HeroJourneyProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom bottom", scrub: 1 },
      });
      timeline
        .to("[data-hero-back]", { scale: 1.1, ease: "none" }, 0)
        .to("[data-hero-sky]", { scale: 1.35, yPercent: -8, ease: "none" }, 0)
        .to("[data-hero-front]", { scale: 1.9, ease: "power2.inOut" }, 0.08)
        .to("[data-hero-over]", { scale: 2.15, opacity: 0, ease: "power2.in" }, 0.1)
        .to("[data-hero-left]", { xPercent: -36, opacity: 0, ease: "power2.in" }, 0.18)
        .to("[data-hero-right]", { xPercent: 36, opacity: 0, ease: "power2.in" }, 0.18)
        .to("[data-hero-support]", { y: -35, opacity: 0, ease: "power1.in" }, 0.05)
        .to("[data-hero-scroll]", { y: 30, opacity: 0, ease: "power1.in" }, 0.05);
    }, root);
    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="hero" className={styles.hero}>
      <div className={styles.heroStage}>
        <img data-hero-back className={styles.heroLayer + " " + styles.heroBack} src="/assets/hero/hero-back.webp" alt="" />
        <img data-hero-sky className={styles.heroLayer + " " + styles.heroSky} src="/assets/hero/sky-hero.webp" alt="" />
        <div className={styles.heroShade} />
        <img data-hero-front className={styles.heroLayer + " " + styles.heroFront} src="/assets/hero/hero-front.webp" alt="jet window" />
        <img className={styles.heroKnob} src="/assets/hero/window-knob.webp" alt="" />
        <img data-hero-over className={styles.heroLayer + " " + styles.heroFrontOver} src="/assets/hero/hero-front-over.webp" alt="" />
        <LogoWordmark className={styles.heroWindowLogo} />
        <h1 data-hero-left className={styles.heroTitle + " " + styles.heroTitleLeft}>{content.leftTitle}</h1>
        <h2 data-hero-right className={styles.heroTitle + " " + styles.heroTitleRight}>{content.rightTitle}</h2>
        <div data-hero-support className={styles.heroSupport}>
          <h2>{content.kicker}</h2>
          <p>{content.description}</p>
        </div>
        <a data-hero-scroll className={styles.scrollCue} href="#about">
          <LottieMark src="/assets/lottie/scroll-icon.json" label="Scroll down" />
          <span>Scroll down</span><span>To start the journey</span>
        </a>
      </div>
      <button className={styles.bookingButton} type="button" onClick={onBook}>
        <span>Book the Flight</span>
        <span className={styles.bookingButtonIcon}><PlaneIcon /></span>
      </button>
    </section>
  );
}
