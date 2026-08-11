"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import styles from "@/components/experience/experience.module.css";
import { JetGlobe } from "@/components/globe/JetGlobe";
import { PlaneIcon } from "@/components/icons";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";
import type { SiteContent } from "@/types/site";

interface GlobalJourneyProps {
  content: SiteContent["global"];
  contact: SiteContent["contact"];
  reducedMotion?: boolean;
}

function GlobalTitle() {
  const paths = [
    "M175.326 331.192C74.2138 331.192 10.6357 272.21 10.6357 187.567C10.6357 101.392 79.9587 40.8779 189.497 40.8779C274.523 40.8779 336.186 75.3479 353.038 129.734L291.758 140.458C280.651 107.52 242.734 84.5399 187.199 84.5399C114.812 84.5399 70.0007 125.138 70.0007 187.184C70.0007 247.698 115.195 288.296 187.582 288.296C256.522 288.296 299.418 256.124 300.567 216.292V214.76H185.284V174.928H353.421V322H309.376L305.929 273.742C284.864 306.68 241.202 331.192 175.326 331.192Z",
    "M438.928 44.3249V322H385.308V44.3249H438.928Z",
    "M599.435 329.277C514.409 329.277 456.959 288.296 456.959 226.25C456.959 164.204 514.409 123.223 599.435 123.223C684.461 123.223 741.911 164.204 741.911 226.25C741.911 288.296 684.461 329.277 599.435 329.277ZM512.877 226.25C512.877 266.082 547.347 291.36 599.435 291.36C651.523 291.36 685.61 266.082 685.61 226.25C685.61 186.418 651.523 161.14 599.435 161.14C547.347 161.14 512.877 186.418 512.877 226.25Z",
    "M917.562 329.277C867.006 329.277 831.387 312.042 812.237 286.764L807.641 322H759.766V44.3249H813.386V166.119C834.451 138.926 873.9 123.223 921.009 123.223C994.545 123.223 1043.95 164.204 1043.95 225.101C1043.95 286.381 991.864 329.277 917.562 329.277ZM811.471 228.548C811.471 265.699 847.473 290.977 900.327 290.977C953.564 290.977 987.651 265.316 987.651 225.484C987.651 185.652 955.096 161.14 902.625 161.14C849.771 161.14 811.471 186.418 811.471 222.037V228.548Z",
    "M1143.15 329.277C1083.78 329.277 1047.78 307.829 1047.78 270.295C1047.78 252.677 1055.44 237.74 1069.61 228.165C1083.78 218.59 1102.93 212.079 1147.36 209.398L1258.05 203.27V199.057C1258.05 172.63 1232 158.076 1188.73 158.076C1144.3 158.076 1117.1 171.098 1111.74 195.227H1053.91C1060.8 151.948 1112.13 123.223 1188.73 123.223C1271.84 123.223 1312.43 151.948 1312.43 206.717V257.273C1312.43 289.062 1313.2 303.999 1316.26 322H1261.88C1259.96 311.276 1259.2 297.488 1259.2 284.083C1240.05 313.957 1202.13 329.277 1143.15 329.277ZM1103.7 267.997C1103.7 286.381 1124.76 295.573 1162.68 295.573C1218.98 295.573 1258.81 274.125 1258.81 238.889V231.229L1162.68 237.357C1117.49 240.421 1103.7 248.847 1103.7 267.997Z",
    "M1402.91 44.3249V322H1349.29V44.3249H1402.91Z",
  ];
  const stops = [
    ["0", "#312726"], [".117896", "#2d2423"], [".213837", "#292120"],
    [".2912", "#251e1d"], [".353363", "#211a1a"], [".403704", "#1d1716"],
    [".4456", "#181313"], [".48243", "#141010"], [".51757", "#100d0c"],
    [".5544", "#0c0a0a"], [".596296", "#090707"], [".646637", "#060505"],
    [".7088", "#030303"], [".786163", "#020101"], [".882104", "#000"], ["1", "#000"],
  ];

  return (
    <svg aria-hidden="true" viewBox="0 0 1440 360" preserveAspectRatio="none">
      <defs>
        <linearGradient id="global-title-gradient" x1="720" y1="40" x2="720" y2="332" gradientUnits="userSpaceOnUse">
          {stops.map(([offset, color]) => <stop key={offset} offset={offset} stopColor={color} />)}
        </linearGradient>
      </defs>
      {paths.map((path) => <path key={path.slice(0, 20)} d={path} fill="url(#global-title-gradient)" />)}
    </svg>
  );
}

export function GlobalJourney({ content, contact, reducedMotion = false }: GlobalJourneyProps) {
  const root = useRef<HTMLElement>(null);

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
    <section ref={root} id="global" className={styles.global + " globe_scroll-area"}>
      <div className={styles.globalContainer}>
        <div className={styles.globalStage}>
          <div className={styles.globalTitleMotion} data-global-title>
            <div className={styles.globalWord}><GlobalTitle /></div>
          </div>
          <div className={styles.cityMask} data-city-mask>
            <div className={styles.globalPrompt}>
              <h2>{content.title}</h2>
              <span><PlaneIcon /></span>
            </div>
            <div className={styles.cities}>
              {content.cities.map((city) => (
                <article className={styles.city} key={city.name}><h3>{city.name}</h3></article>
              ))}
            </div>
          </div>
          <div data-global-globe className={styles.globeWrap}>
            <div className={styles.globeSurface} data-globe-surface>
              <JetGlobe reducedMotion={reducedMotion} />
            </div>
          </div>
        </div>
        <div className={styles.factoidWrapper}>
          <article data-global-fact className={styles.factCard}>
            <div className={styles.factBarcode} aria-hidden="true" />
            <h3>{content.factTitle}</h3>
            <h4>{content.factLabel}</h4>
            <div className={styles.factMark} aria-hidden="true">Jʃ</div>
            <p>{content.factDescription}</p>
          </article>
        </div>
        <div className={styles.globalFooter} data-global-footer>
          <SiteFooter contact={contact} />
        </div>
      </div>
    </section>
  );
}
