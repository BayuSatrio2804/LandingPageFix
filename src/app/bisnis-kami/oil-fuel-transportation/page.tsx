import type { Metadata } from "next";
import Link from "next/link";
import { InnerHero } from "@/components/dml/InnerHero";
import { ArrowRightIcon } from "@/components/icons";
import { oilFuelFleetCategories, oilFuelProcess } from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Oil & Fuel Transportation",
  description: "Layanan distribusi oil dan fuel PT Dutabahari Menara Line.",
};

export default function OilFuelPage() {
  return (
    <div className={styles.page}>
      <InnerHero
        eyebrow="Bisnis Kami / Oil & Fuel Transportation"
        heading="Distribusi oil & fuel dengan pengawasan ketat"
        body="Kebutuhan distribusi yang berbeda memerlukan armada, rute, dan pengawasan yang berbeda. Tim DML menyusun layanan berdasarkan karakter muatan dan tujuan operasi."
        media="/assets/dml/hero-oil-fuel.webp"
        alt="Aktivitas pelabuhan operasional DML — foto armada oil/fuel akan menyusul"
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Bisnis Kami", href: "/bisnis-kami" },
          { label: "Oil & Fuel Transportation" },
        ]}
      >
        <span className={styles.placeholder} style={{ marginTop: 16 }}>
          Foto armada oil/fuel akan menyusul — gambar saat ini adalah operasi pelabuhan umum
        </span>
      </InnerHero>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Apa yang Diangkut</p>
          <p className={`${styles.body} ${styles.bodyLg}`}>
            Layanan Oil &amp; Fuel Transportation DML melayani distribusi muatan oil dan fuel
            untuk kebutuhan industri, dengan proses yang disesuaikan terhadap karakter muatan,
            volume, dan tujuan operasi klien.
          </p>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Fleet Categories</p>
          <div className={styles.factRail} style={{ paddingTop: 0 }}>
            {oilFuelFleetCategories.map((cat) => (
              <div className={styles.factItem} key={cat.name}>
                <div className={styles.factLabel}>{cat.name}</div>
                <div className={styles.factValue} style={{ fontSize: "1rem" }}>{cat.capacity}</div>
                {cat.status === "placeholder" && (
                  <span className={styles.placeholder}>Menunggu data DML</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Alur Layanan</p>
          <div className={styles.processList}>
            {oilFuelProcess.map((step) => (
              <div className={styles.processItem} key={step.step}>
                <div className={styles.processStepNum}>{step.step}</div>
                <div>
                  <h3 className={styles.processTitle}>{step.title}</h3>
                  <p className={styles.processDesc}>{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Keselamatan &amp; Pengawasan</p>
          <p className={styles.body}>
            Dokumentasi sertifikasi dan bukti keselamatan operasional akan ditampilkan setelah
            disediakan dan disetujui tim DML.
          </p>
          <span className={styles.placeholder} style={{ marginTop: 12 }}>Menunggu dokumen resmi DML</span>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <h2 className={`${styles.heading} ${styles.headingH3}`} style={{ marginBottom: 24 }}>
            Ajukan kebutuhan distribusi oil &amp; fuel Anda
          </h2>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <Link href="/permintaan-informasi-bisnis?service=oil-fuel" className={styles.ctaPrimary}>
              Ajukan Permintaan Informasi
            </Link>
            <Link href="/kontak?subject=oil-fuel" className={styles.ctaSecondary} style={{ color: "var(--foam)" }}>
              Hubungi Tim DML <ArrowRightIcon style={{ width: 14, height: 14 }} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
