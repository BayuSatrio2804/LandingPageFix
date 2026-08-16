"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/experience/experience.module.css";
import { AircraftSpecs } from "@/components/sections/AircraftSpecs";
import { fleetOverview } from "@/content/dml-content";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";

interface FleetJourneyProps {
  fleetCount?: number;
  fleetNames?: string[];
}

export function FleetJourney({ fleetCount, fleetNames }: FleetJourneyProps) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (!root.current) return;

    if (prefersReducedMotion()) {
      gsap.set("[data-fleet-intro], [data-plane-mask], [data-jet]", { autoAlpha: 0 });
      gsap.set("[data-spec-scene]", { autoAlpha: 1, yPercent: 0 });
      gsap.set("[data-blueprint-mask]", {
        "--mask-size": JESKO_MOTION.fleet.blueprintMask[1],
        "--mask-y": JESKO_MOTION.fleet.blueprintMaskY[1],
      });
      return;
    }

    gsap.registerPlugin(ScrollTrigger, CustomEase);
    CustomEase.create("jesko-fleet-in", "0.5,0,0.75,0");
    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-light-bg]",
        { opacity: 0 },
        {
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "center center",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        "[data-jet]",
        {
          scale: JESKO_MOTION.fleet.planeScale[0],
          yPercent: JESKO_MOTION.fleet.planeYPercent[0],
          translateZ: 10,
        },
        {
          scale: JESKO_MOTION.fleet.planeScale[1],
          yPercent: JESKO_MOTION.fleet.planeYPercent[1],
          translateZ: 10,
          ease: "jesko-fleet-in",
          scrollTrigger: {
            trigger: root.current,
            start: "25% center",
            end: "85% bottom",
            scrub: 1.2,
          },
        },
      );

      gsap.utils.toArray<HTMLElement>("[data-jet-wrapper], [data-spec-scene]").forEach((element) => {
        gsap.fromTo(
          element,
          { yPercent: 0, translateZ: 10 },
          {
            yPercent: 100,
            translateZ: 10,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "50% center",
              end: "85% bottom",
              scrub: 1.2,
            },
          },
        );
      });

      gsap.fromTo(
        "[data-plane-mask]",
        { "--mask-size": JESKO_MOTION.fleet.planeMask[0] },
        {
          "--mask-size": JESKO_MOTION.fleet.planeMask[1],
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "85% bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        "[data-jet]",
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "80% bottom",
            end: "92% bottom",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        "[data-blueprint-mask]",
        {
          "--mask-size": JESKO_MOTION.fleet.blueprintMask[0],
          "--mask-y": JESKO_MOTION.fleet.blueprintMaskY[0],
        },
        {
          "--mask-size": JESKO_MOTION.fleet.blueprintMask[1],
          "--mask-y": JESKO_MOTION.fleet.blueprintMaskY[1],
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "88% bottom",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );

      const scene = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      scene
        .fromTo(
          "[data-plane-mask]",
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.12, ease: "none" },
          0.13,
        )
        .to("[data-luxury-title]", { autoAlpha: 0, duration: 0.15, ease: "none" }, 0.35)
        .to("[data-fleet-intro]", { autoAlpha: 0, duration: 0.12, ease: "none" }, 0.43);
    }, root);

    return () => context.revert();
  }, []);

  return (
    <section ref={root} id="flight" className={styles.fleet + " jet_scroll-area"}>
      <div className={styles.jetPlaneTrack}>
        <div className={styles.jetPlane} data-jet>
          <img
            data-plane-mask
            className={styles.jetImage}
            src={fleetOverview.heroImage}
            alt={fleetOverview.heroAlt}
          />
        </div>
      </div>
      <div className={styles.fleetStage}>
        <div className={styles.fleetLightBackground} data-light-bg />
        <h2 className={styles.fleetLegacy} data-legacy-title>{fleetOverview.eyebrow}</h2>
        <div className={styles.fleetIntro} data-fleet-intro data-jet-wrapper>
          <div className={styles.fleetLuxuryTitle} data-luxury-title>
            <span>Armada</span>
            <span>Ro-Ro</span>
          </div>
          <h3 className={styles.fleetSubtitle}>
            {fleetOverview.subtitle.split("\n").map((line) => (
              <span key={line}>{line}<br /></span>
            ))}
          </h3>
          <div className={styles.fleetCopy}>
            <div><p className={styles.model}>{fleetOverview.modelLabel}</p></div>
            <div><p className={styles.model}>{fleetOverview.modelLine}</p><p>{fleetOverview.description}</p></div>
          </div>
        </div>
        <AircraftSpecs embedded fleetCount={fleetCount} fleetNames={fleetNames} />
      </div>
    </section>
  );
}
