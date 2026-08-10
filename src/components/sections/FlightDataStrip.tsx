"use client";

import { useEffect, useState } from "react";
import { formatDubaiTime } from "@/lib/time/dubai-time";
import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function FlightDataStrip({ content }: { content: SiteContent["flightData"] }) {
  const [time, setTime] = useState(() => formatDubaiTime(new Date()));

  useEffect(() => {
    const update = () => setTime(formatDubaiTime(new Date()));
    const interval = window.setInterval(update, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="data" aria-label="Flight data">
      <dl className={styles.dataStrip}>
        <div className={styles.dataItem}><dt>COUNTRIES SUPPORTED</dt><dd>{content.countries}</dd></div>
        <div className={styles.dataItem}><dt>BASED IN</dt><dd>{content.base}</dd></div>
        <div className={styles.dataItem}><dt>LOCAL TIME</dt><dd>{time}</dd></div>
      </dl>
    </section>
  );
}

