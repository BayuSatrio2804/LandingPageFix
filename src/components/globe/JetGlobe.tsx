"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Color } from "three";

import styles from "@/components/experience/experience.module.css";
import { createFlightRoutes, createRoutePoints, type GlobeRoute } from "@/lib/globe/flight-routes";

export interface JetGlobeProps {
  reducedMotion?: boolean;
  fallbackSrc?: string;
  routes?: GlobeRoute[];
}

const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const desktopQuery = "(min-width: 992px)";

function subscribe(query: string, onStoreChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

function seededRandom(seed = 650): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function JetGlobe({
  reducedMotion = false,
  fallbackSrc = "/assets/global/globe.webp",
  routes: customRoutes,
}: JetGlobeProps) {
  const container = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const mediaReduced = useSyncExternalStore(
    (change) => subscribe(reducedMotionQuery, change),
    () => window.matchMedia(reducedMotionQuery).matches,
    () => false,
  );
  const desktop = useSyncExternalStore(
    (change) => subscribe(desktopQuery, change),
    () => window.matchMedia(desktopQuery).matches,
    () => true,
  );
  const staticMode = reducedMotion || mediaReduced || !desktop;

  useEffect(() => {
    if (staticMode || !container.current) return;
    if (!("WebGLRenderingContext" in window)) {
      queueMicrotask(() => setFailed(true));
      return;
    }

    let disposed = false;
    let observer: ResizeObserver | undefined;
    let destroy: (() => void) | undefined;
    const routes = customRoutes && customRoutes.length > 0 ? customRoutes : createFlightRoutes(10, seededRandom());
    const points = createRoutePoints(routes);

    void import("globe.gl")
      .then(({ default: Globe }) => {
        if (disposed || !container.current) return;

        const globe = new Globe(container.current)
          .backgroundColor("rgba(0,0,0,0)")
          .globeImageUrl("/assets/global/globe-map.svg")
          .showAtmosphere(false)
          .arcsData(routes)
          .arcColor("color")
          .arcStroke(2)
          .arcDashLength(0.6)
          .arcDashGap(0.2)
          .arcDashAnimateTime(8000)
          .arcsTransitionDuration(0)
          .pointsData(points)
          .pointColor(() => "#EC6A2C")
          .pointAltitude(0)
          .pointRadius(1)
          .pointResolution(8)
          .pointsTransitionDuration(0);

        const material = globe.globeMaterial() as unknown as {
          shininess: number;
          specular: Color;
          needsUpdate: boolean;
        };
        material.shininess = 0;
        material.specular = new Color(0);
        material.needsUpdate = true;

        const controls = globe.controls();
        controls.enableZoom = false;
        controls.enablePan = false;
        const polarAngle = controls.getPolarAngle();
        controls.minPolarAngle = polarAngle;
        controls.maxPolarAngle = polarAngle;
        controls.autoRotate = true;
        controls.autoRotateSpeed = 2;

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
  }, [staticMode, customRoutes]);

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
