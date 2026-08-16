import { fleetOverview } from "@/content/dml-content";
import styles from "@/components/experience/experience.module.css";

interface FleetSpecsProps {
  embedded?: boolean;
  fleetCount?: number;
  fleetNames?: string[];
}

export function AircraftSpecs({ embedded = false, fleetCount, fleetNames }: FleetSpecsProps) {
  const mainStats = fleetCount
    ? fleetOverview.mainStats.map((stat) =>
        stat.label === "JUMLAH ARMADA" ? { ...stat, value: `${fleetCount} KAPAL` } : stat,
      )
    : fleetOverview.mainStats;
  const fleetList = fleetNames && fleetNames.length > 0 ? fleetNames : fleetOverview.fleetList;

  const content = (
    <div className={styles.specGrid}>
      <div className={styles.specStatsColumn}>
        <div className={styles.specIdentity}>
          <span>{fleetOverview.modelLabel}</span>
          <strong>{fleetOverview.modelLine}</strong>
        </div>
        <dl className={styles.stats}>
          {mainStats.map((stat) => (
            <div className={styles.stat} key={stat.label}>
              <dt>{stat.label}</dt>
              <dd className={styles.statValue}>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <dl className={styles.dimensions}>
          <div className={styles.dimensionHeading}>ARMADA AKTIF</div>
          {fleetList.map((name) => (
            <div className={styles.dimension} key={name}>
              <dt>{name}</dt>
              <dd>AKTIF</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className={styles.blueprintWrap} data-blueprint-mask>
        <img
          className={styles.blueprint + " " + styles.blueprintDesktop}
          src={fleetOverview.secondaryImage}
          alt={fleetOverview.secondaryAlt}
        />
        <img
          className={styles.blueprint + " " + styles.blueprintMobile}
          src={fleetOverview.secondaryImage}
          alt={fleetOverview.secondaryAlt}
        />
      </div>
      <div className={styles.specDetail}>
        <h2>{fleetOverview.detailTitle}</h2>
        <h3>{fleetOverview.detailEyebrow}</h3>
        <p>{fleetOverview.detailDescription}</p>
      </div>
    </div>
  );

  if (embedded) {
    return (
      <div
        className={styles.specs + " " + styles.specsEmbedded}
        data-spec-scene
        aria-label="Spesifikasi armada"
      >
        {content}
      </div>
    );
  }

  return (
    <section className={styles.specs} aria-label="Spesifikasi armada">
      {content}
    </section>
  );
}
