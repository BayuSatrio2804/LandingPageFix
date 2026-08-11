"use client";

import { useRef } from "react";

import styles from "@/components/experience/experience.module.css";
import { useOpeningSequence } from "@/lib/motion/use-opening-sequence";

export function TransitionLayer() {
  const root = useRef<HTMLDivElement>(null);
  useOpeningSequence(root);

  return (
    <div
      ref={root}
      className={styles.transition}
      data-transition-layer
      aria-hidden="true"
    >
      <div className={styles.preloaderScene}>
        <img className={styles.preloaderSky} src="/assets/hero/sky-hero.webp" alt="" />
        <div className={styles.preloaderShade} />
        <img
          className={styles.preloaderWindow}
          data-window-panel
          src="/assets/hero/hero-front.webp"
          alt=""
        />
        <img
          className={styles.preloaderKnob}
          data-window-knob
          src="/assets/hero/window-knob.webp"
          alt=""
        />
        <img
          className={styles.preloaderKnob + " " + styles.preloaderKnobSecond}
          data-window-knob-2
          src="/assets/hero/window-knob-2.webp"
          alt=""
        />
        <img
          className={styles.preloaderWindowOver}
          data-window-front-over
          src="/assets/hero/hero-front-over.webp"
          alt=""
        />
      </div>
      <div className={styles.preloaderBackground} data-preloader-bg />
      <div className={styles.preloaderLockup}>
        <p data-preloader-line>Jesko Jets</p>
        <p data-preloader-line>Private jet charter worldwide</p>
      </div>
    </div>
  );
}
