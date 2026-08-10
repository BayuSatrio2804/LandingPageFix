"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { AmbientLight } from "three";
import styles from "@/components/experience/experience.module.css";

export interface JetGlobeProps {
  reducedMotion?: boolean;
  fallbackSrc?: string;
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function getReducedMotionSnapshot() {
  return window.matchMedia(reducedMotionQuery).matches;
}

export function JetGlobe({
  reducedMotion = false,
  fallbackSrc = "/assets/global/globe.webp",
}: JetGlobeProps) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const mediaReduced = useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const staticMode = reducedMotion || mediaReduced;

  useEffect(() => {
    if (staticMode) return;
    if (!container.current) return;
    if (!("WebGLRenderingContext" in window)) {
      queueMicrotask(() => setFailed(true));
      return;
    }

    let disposed = false;
    let observer: ResizeObserver | undefined;
    let destroy: (() => void) | undefined;

    void import("globe.gl")
      .then(({ default: Globe }) => {
        if (disposed || !container.current) return;
        const globe = new Globe(container.current)
          .backgroundColor("rgba(0,0,0,0)")
          .globeImageUrl("/assets/global/globe-map.svg")
          .showAtmosphere(true)
          .atmosphereColor("#fff8ed")
          .atmosphereAltitude(0.16);

        globe.scene().add(new AmbientLight("#fff8ed", 1.25));
        const controls = globe.controls();
        controls.autoRotate = true;
        controls.autoRotateSpeed = 0.34;
        controls.enableDamping = true;

        const resize = () => {
          if (!container.current) return;
          globe.width(container.current.clientWidth);
          globe.height(container.current.clientHeight);
        };
        resize();
        observer = new ResizeObserver(resize);
        observer.observe(container.current);

        const visibility = () => {
          controls.autoRotate = !document.hidden;
        };
        document.addEventListener("visibilitychange", visibility);

        destroy = () => {
          document.removeEventListener("visibilitychange", visibility);
          observer?.disconnect();
          controls.dispose();
          const renderer = globe.renderer();
          renderer.dispose();
          renderer.forceContextLoss();
          container.current?.replaceChildren();
        };
      })
      .catch(() => setFailed(true));

    return () => {
      disposed = true;
      destroy?.();
      observer?.disconnect();
    };
  }, [staticMode]);

  if (staticMode || failed) {
    return <img className={styles.globeFallback} src={fallbackSrc} alt="Global flight network" />;
  }

  return (
    <div
      ref={container}
      className={styles.globeCanvas}
      role="img"
      aria-label="Interactive global flight network"
    />
  );
}
