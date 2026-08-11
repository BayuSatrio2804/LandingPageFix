import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface AircraftSpecsProps {
  aircraft: SiteContent["aircraft"];
  embedded?: boolean;
}

export function AircraftSpecs({ aircraft, embedded = false }: AircraftSpecsProps) {
  const content = (
    <div className={styles.specGrid}>
      <div>
        <div className={styles.specIdentity}>Gulfstream<br />650ER</div>
        <dl className={styles.stats}>
          {aircraft.stats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <dt>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}{stat.unitPower && <sup>{stat.unitPower}</sup>}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.blueprintWrap}>
        <img className={styles.blueprint + " " + styles.blueprintDesktop} src="/assets/fleet/blueprint-desktop.avif" alt="Blueprint layout of a private jet interior showing seats, a bed, tables, and sinks." />
        <img className={styles.blueprint + " " + styles.blueprintMobile} src="/assets/fleet/blueprint-mobile.avif" alt="Blueprint layout of a private jet interior showing seats, a bed, tables, and sinks." />
      </div>
      <div className={styles.specDetail}>
        <h2>{aircraft.detailTitle}</h2>
        <h3>{aircraft.detailEyebrow}</h3>
        <p>{aircraft.detailDescription}</p>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div className={styles.specs + " " + styles.specsEmbedded} aria-label="Aircraft specifications">
        {content}
      </div>
    );
  }

  return (
    <section className={styles.specs} aria-label="Aircraft specifications">
      {content}
    </section>
  );
}
