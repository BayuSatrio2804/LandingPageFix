import type { Metadata } from "next";
import Link from "next/link";
import { InnerHero } from "@/components/dml/InnerHero";
import { OperationalPrinciples } from "@/components/dml/OperationalPrinciples";
import { ArrowRightIcon } from "@/components/icons";
import { businessLines } from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Bisnis Kami",
  description: "Dua lini bisnis PT Dutabahari Menara Line: Oil & Fuel Transportation dan Ro-Ro Passenger Transportation.",
};

export default function BisnisKamiPage() {
  return (
    <div className={styles.page}>
      <InnerHero
        eyebrow="Bisnis Kami"
        heading="Dua lini bisnis, satu standar operasi"
        body="DML memisahkan layanan oil & fuel dan Ro-Ro passenger secara jelas — audiens, bahasa, dan jalur tindak lanjut yang berbeda untuk kebutuhan yang berbeda."
        media="/assets/dml/hero-bisnis-kami.webp"
        alt="Armada ferry DML berjajar di pelabuhan"
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Bisnis Kami" }]}
      />

      <section className={styles.twoChapter} aria-label="Pilih lini bisnis">
        {businessLines.map((line) => (
          <article className={styles.chapter} key={line.slug}>
            <img src={line.media} alt={line.alt} loading="lazy" />
            <div className={styles.chapterContent}>
              <p className={styles.chapterLabel}>{line.label}</p>
              <h2 className={styles.chapterHeading}>{line.tagline}</h2>
              <p className={styles.chapterBody}>{line.description}</p>
              <div className={styles.chapterActions}>
                <Link href={line.href} className={styles.ctaPrimary}>
                  {line.cta}
                </Link>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Prinsip Operasional</p>
          <OperationalPrinciples />
        </div>
      </section>

      <section className={styles.sectionTight}>
        <div className={styles.container} style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
          <Link href="/tentang-kami" className={styles.ctaSecondary}>
            Tentang Kami <ArrowRightIcon style={{ width: 14, height: 14 }} />
          </Link>
          <Link href="/kontak" className={styles.ctaSecondary}>
            Kontak <ArrowRightIcon style={{ width: 14, height: 14 }} />
          </Link>
        </div>
      </section>
    </div>
  );
}
