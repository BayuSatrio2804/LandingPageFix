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
        <video
          className={styles.preloaderSky}
          src="/assets/hero/sky-hero.mp4"
          poster="/assets/hero/sky-hero.webp"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
        />
        <div className={styles.preloaderShade} />
        <img
          className={styles.preloaderWindow}
          data-window-panel
          src="/assets/hero/hero-front.webp"
          alt=""
        />
        <img
          className={styles.preloaderWindowOver}
          data-window-front-over
          src="/assets/hero/hero-front-over.svg"
          alt=""
        />
      </div>
      <div className={styles.preloaderBackground} data-preloader-bg />
      <div className={styles.preloaderLockup}>
        <p data-preloader-line>Dutabahari Menara Line</p>
        <p data-preloader-line>Transportasi laut oil, fuel &amp; Ro-Ro</p>
      </div>
    </div>
  );
}
