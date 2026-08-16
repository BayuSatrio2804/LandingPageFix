"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/experience/experience.module.css";
import { JetGlobe } from "@/components/globe/JetGlobe";
import { ShipIcon } from "@/components/icons";
import { networkOverview } from "@/content/dml-content";
import { createRoutesFromPairs, type GlobeRoute } from "@/lib/globe/flight-routes";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";
import { Counter } from "@/components/motion/Counter";

interface GlobalJourneyProps {
  reducedMotion?: boolean;
  cities?: string[];
  factTitle?: string;
  routePairs?: { from: string; to: string }[];
}

const DESKTOP_QUERY = "(min-width: 992px)";

export function GlobalJourney({ reducedMotion = false, cities, factTitle, routePairs }: GlobalJourneyProps) {
  const root = useRef<HTMLElement>(null);
  const citiesTrackRef = useRef<HTMLDivElement>(null);
  const cityList = cities && cities.length > 0 ? cities : networkOverview.cities;
  const globeRoutes: GlobeRoute[] | undefined = routePairs ? createRoutesFromPairs(routePairs) : undefined;
  const resolvedFactTitle = factTitle ?? networkOverview.factTitle;
  const factTitleMatch = resolvedFactTitle.match(/^(\d+)(.*)$/);

  useLayoutEffect(() => {
    if (!root.current) return;
    if (reducedMotion || prefersReducedMotion()) {
      gsap.set("[data-global-title], [data-global-globe]", { y: 0, yPercent: 0, scale: 1 });
      gsap.set("[data-city-mask]", { "--mask-size": "100% 0%" });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    let removePointerListener: (() => void) | undefined;
    const context = gsap.context(() => {
      if (citiesTrackRef.current && window.matchMedia(DESKTOP_QUERY).matches) {
        gsap.to(citiesTrackRef.current, {
          yPercent: -50,
          duration: cityList.length * JESKO_MOTION.global.cityTickerSecondsPerItem,
          ease: "none",
          repeat: -1,
        });
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      timeline
        .fromTo("[data-global-title]", { y: "33.333em" }, { y: "0em", ease: "none" }, 0)
        .fromTo(
          "[data-global-globe]",
          {
            yPercent: JESKO_MOTION.global.wrapperYPercent[0],
            scale: JESKO_MOTION.global.wrapperScale[0],
            translateZ: 10,
          },
          {
            yPercent: JESKO_MOTION.global.wrapperYPercent[1],
            scale: JESKO_MOTION.global.wrapperScale[1],
            translateZ: 10,
            ease: "none",
          },
          0,
        );

      gsap.fromTo(
        "[data-city-mask]",
        { "--mask-size": "100% 100%" },
        {
          "--mask-size": "100% 0%",
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "33.333% top",
            scrub: true,
          },
        },
      );

      const globe = root.current?.querySelector<HTMLElement>("[data-globe-surface]");
      if (globe) {
        const followPointer = (event: MouseEvent) => {
          const shift = 75 * (0.5 - event.clientX / window.innerWidth);
          gsap.to(globe, {
            "--mask-x": `${50 + shift}%`,
            duration: 2.4,
            ease: "power4.out",
          });
        };
        window.addEventListener("mousemove", followPointer);
        removePointerListener = () => window.removeEventListener("mousemove", followPointer);
      }
    }, root);

    return () => {
      removePointerListener?.();
      context.revert();
    };
  }, [reducedMotion]);

  return (
    <section ref={root} id="global" className={styles.global + " globe_scroll-area"} data-header-theme="dark">
      <div className={styles.globalContainer}>
        <div className={styles.globalStage}>
          <div className={styles.globalTitleMotion} data-global-title>
            <div
              className={styles.globalWord}
              style={{
                fontFamily: "var(--font-expanded)",
                fontWeight: 500,
                fontSize: "min(22vw, 320px)",
                lineHeight: 0.86,
                letterSpacing: "-0.03em",
                color: "transparent",
                background: "linear-gradient(180deg, #312726 0%, #000 100%)",
                backgroundClip: "text",
                WebkitBackgroundClip: "text",
              }}
            >
              {networkOverview.titleWord}
            </div>
          </div>
          <div className={styles.cityMask} data-city-mask>
            <div className={styles.globalPrompt}>
              <h2>{networkOverview.promptTitle}</h2>
              <span><ShipIcon /></span>
            </div>
            <div className={styles.cities}>
              <div className={styles.citiesTrack} ref={citiesTrackRef}>
                {[...cityList, ...cityList].map((name, index) => {
                  const isDuplicate = index >= cityList.length;
                  return (
                    <article
                      className={isDuplicate ? `${styles.city} ${styles.cityDuplicate}` : styles.city}
                      key={`${name}-${index}`}
                      aria-hidden={isDuplicate || undefined}
                    >
                      <h3>{name}</h3>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
          <div data-global-globe className={styles.globeWrap}>
            <div className={styles.globeSurface} data-globe-surface>
              <JetGlobe reducedMotion={reducedMotion} routes={globeRoutes} />
            </div>
          </div>
        </div>
        <div className={styles.factoidWrapper}>
          <article data-global-fact className={styles.factCard}>
            <div className={styles.factBarcode} aria-hidden="true" />
            <h3>
              {factTitleMatch ? (
                <Counter target={Number(factTitleMatch[1])} suffix={factTitleMatch[2]} />
              ) : (
                resolvedFactTitle
              )}
            </h3>
            <h4>{networkOverview.factLabel}</h4>
            <div className={styles.factMark} aria-hidden="true">DML</div>
            <p>{networkOverview.factDescription}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
