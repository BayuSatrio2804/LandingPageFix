"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/experience/experience.module.css";
import { PlaneIcon } from "@/components/icons";
import { LottieMark } from "@/components/lottie/LottieMark";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";
import type { SiteContent } from "@/types/site";

interface HeroJourneyProps {
  content: SiteContent["hero"];
  onBook(): void;
}

export function HeroJourney({ content, onBook }: HeroJourneyProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;

    if (prefersReducedMotion()) {
      gsap.set("[data-hero-background]", {
        scale: JESKO_MOTION.hero.backgroundScale[1],
        xPercent: -2,
      });
      gsap.set("[data-hero-content]", { scale: JESKO_MOTION.hero.contentScale[1] });
      gsap.set("[data-hero-sky]", { y: JESKO_MOTION.hero.skyY[1] });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });

      timeline
        .fromTo(
          "[data-hero-background]",
          { scale: JESKO_MOTION.hero.backgroundScale[0], xPercent: 0, translateZ: 100 },
          {
            scale: JESKO_MOTION.hero.backgroundScale[1],
            xPercent: -2,
            translateZ: 100,
            ease: "none",
          },
          0,
        )
        .fromTo(
          "[data-hero-content]",
          { scale: JESKO_MOTION.hero.contentScale[0] },
          { scale: JESKO_MOTION.hero.contentScale[1], ease: "none" },
          0,
        )
        .fromTo(
          "[data-hero-sky]",
          { y: JESKO_MOTION.hero.skyY[0], translateZ: 10 },
          { y: JESKO_MOTION.hero.skyY[1], translateZ: 10, ease: "none" },
          0,
        )
        .fromTo("[data-hero-left]", { x: "0vw" }, { x: "-50vw", ease: "none" }, 0)
        .fromTo("[data-hero-right]", { x: "0vw" }, { x: "50vw", ease: "none" }, 0)
        .to("[data-hero-support], [data-hero-scroll]", { opacity: 0, ease: "none" }, 0);
    }, root);

    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    const button = root.current?.querySelector("[data-booking-cta]");
    const global = document.querySelector("#global");
    if (
      !button ||
      !global ||
      prefersReducedMotion() ||
      window.matchMedia("(max-width: 991px)").matches
    ) return;

    gsap.registerPlugin(ScrollTrigger);
    const animation = gsap.fromTo(
      button,
      { y: 0 },
      {
        y: -239.5,
        ease: "none",
        scrollTrigger: {
          trigger: global,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      },
    );
    return () => {
      animation.revert();
    };
  }, []);

  return (
    <section ref={root} id="hero" className={styles.hero + " hero_scroll-area"}>
      <img
        data-hero-sky
        className={styles.heroSky}
        src="/assets/hero/sky-hero.webp"
        alt=""
      />
      <div className={styles.heroStage}>
        <div className={styles.heroContent} data-hero-content>
          <h1 data-hero-left className={styles.heroTitle + " " + styles.heroTitleLeft}>
            {content.leftTitle}
          </h1>
          <h2 data-hero-right className={styles.heroTitle + " " + styles.heroTitleRight}>
            {content.rightTitle}
          </h2>
          <div data-hero-support className={styles.heroSupport}>
            <h2>{content.kicker}</h2>
            <p>{content.description}</p>
          </div>
          <a data-hero-scroll className={styles.scrollCue} href="#about">
            <LottieMark src="/assets/lottie/scroll-icon.json" label="Scroll down" />
            <span>Scroll down</span><span>To start the journey</span>
          </a>
        </div>
        <div className={styles.heroShade} />
        <div className={styles.heroBackground} data-hero-background>
          <img className={styles.heroBack} src="/assets/hero/hero-back.webp" alt="" />
          <img
            data-window-panel
            className={styles.heroFront}
            src="/assets/hero/hero-front.webp"
            alt="Jet cabin window"
          />
          <img
            data-window-knob
            className={styles.heroKnob}
            src="/assets/hero/window-knob.webp"
            alt=""
          />
          <img
            data-window-knob-2
            className={styles.heroKnob + " " + styles.heroKnobSecond}
            src="/assets/hero/window-knob-2.webp"
            alt=""
          />
          <img
            data-window-front-over
            className={styles.heroFrontOver}
            src="/assets/hero/hero-front-over.webp"
            alt=""
          />
        </div>
      </div>
      <button data-booking-cta className={styles.bookingButton} type="button" onClick={onBook}>
        <span className={styles.bookingButtonLabel}>
          <span>Book the Flight</span>
          <span aria-hidden="true">Book the Flight</span>
        </span>
        <span className={styles.bookingButtonIcon}>
          <span><PlaneIcon /></span>
          <span aria-hidden="true"><PlaneIcon /></span>
        </span>
      </button>
    </section>
  );
}
