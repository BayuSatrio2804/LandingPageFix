import type { Metadata } from "next";
import Link from "next/link";
import { InnerHero } from "@/components/dml/InnerHero";
import { CompanyTreeList } from "@/components/dml/CompanyTree";
import { ArrowRightIcon } from "@/components/icons";
import {
  companyFacts,
  companyTree,
  milestones,
  siteMeta,
  visionMissionValues,
} from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Gambaran perusahaan, visi & misi, perjalanan, silsilah, dan company profile PT Dutabahari Menara Line.",
};

export default function TentangKamiPage() {
  return (
    <div className={styles.page}>
      <InnerHero
        eyebrow={siteMeta.companyName}
        heading="Beroperasi di laut, dibangun di atas kepercayaan"
        body="Sejak 1985, DML mengangkut energi dan mengantar perjalanan penumpang antarpelabuhan dari basis operasional di Banjarmasin."
        media="/assets/dml/hero-tentang-kami.webp"
        alt="KMP Jambo di dermaga"
        breadcrumbs={[{ label: "Beranda", href: "/" }, { label: "Tentang Kami" }]}
      />

      {/* Gambaran perusahaan */}
      <section className={styles.section} id="gambaran-perusahaan">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Gambaran Perusahaan</p>
          <div className={styles.twoCol}>
            <div>
              <p className={`${styles.body} ${styles.bodyLg}`}>
                {siteMeta.companyName} adalah operator transportasi laut yang beroperasi dari{" "}
                {siteMeta.baseCity} sejak {siteMeta.foundedYear}, sebagai bagian dari grup{" "}
                {siteMeta.groupAffiliation}.
              </p>
              <p className={styles.body} style={{ marginTop: 16 }}>
                DML menjalankan dua lini bisnis: distribusi oil &amp; fuel untuk kebutuhan
                industri, dan transportasi Ro-Ro untuk penumpang serta kendaraan antarpelabuhan.
                Pendekatan operasi disusun berdasarkan karakter muatan dan tujuan perjalanan,
                bukan satu format layanan untuk semua kebutuhan.
              </p>
            </div>
            <div className={styles.factRail} style={{ paddingTop: 0 }}>
              {companyFacts.map((fact) => (
                <div className={styles.factItem} key={fact.label}>
                  <div className={styles.factLabel}>{fact.label}</div>
                  <div className={styles.factValue}>{fact.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      {/* Visi misi nilai */}
      <section className={styles.section} id="visi-misi">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Visi &amp; Misi</p>
          <h2 className={`${styles.heading} ${styles.headingH2}`} style={{ maxWidth: "20ch" }}>
            {visionMissionValues.vision}
          </h2>
          <span className={styles.needsApproval}>Menunggu approval DML</span>

          <div className={styles.twoCol} style={{ marginTop: 48 }}>
            <div>
              <h3 className={`${styles.heading} ${styles.headingH3}`} style={{ fontSize: "1.3rem", marginBottom: 16 }}>
                Misi
              </h3>
              <ol style={{ margin: 0, paddingLeft: "1.2em", color: "var(--muted)", lineHeight: 1.7 }}>
                {visionMissionValues.mission.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className={`${styles.heading} ${styles.headingH3}`} style={{ fontSize: "1.3rem", marginBottom: 16 }}>
                Nilai Perusahaan
              </h3>
              <ul style={{ margin: 0, paddingLeft: "1.2em", color: "var(--muted)", lineHeight: 1.7 }}>
                {visionMissionValues.values.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      {/* Perjalanan DML */}
      <section className={styles.section} id="perjalanan-dml">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Perjalanan DML</p>
          <ol className={styles.timelineList}>
            {milestones.map((milestone) => (
              <li className={styles.timelineItem} key={milestone.title}>
                <div className={styles.timelineYear}>{milestone.year}</div>
                <div>
                  <h3 className={styles.timelineTitle}>{milestone.title}</h3>
                  <p className={styles.timelineDesc}>{milestone.description}</p>
                  {milestone.status === "needs-approval" && (
                    <span className={styles.needsApproval}>Menunggu approval DML</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      {/* Silsilah perusahaan */}
      <section className={styles.section} id="silsilah-perusahaan">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Silsilah Perusahaan</p>
          <p className={styles.body} style={{ marginBottom: 32 }}>
            Hubungan grup dan lini bisnis DML — bukan daftar jabatan atau struktur organisasi
            internal.
          </p>
          <CompanyTreeList nodes={companyTree} />
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      {/* Company profile */}
      <section className={styles.section} id="company-profile">
        <div className={styles.container}>
          <p className={styles.eyebrow}>Company Profile</p>
          <div className={styles.twoCol}>
            <p className={`${styles.body} ${styles.bodyLg}`}>
              {siteMeta.companyName} mengoperasikan transportasi laut oil &amp; fuel dan Ro-Ro
              passenger dari {siteMeta.baseCity}, dengan armada Ro-Ro KMP Jambo yang melayani rute
              antarpelabuhan sebagai bagian dari grup {siteMeta.groupAffiliation}.
            </p>
            <div>
              <p className={styles.body} style={{ marginBottom: 16 }}>
                PDF company profile akan tersedia untuk diunduh setelah dokumen resmi disediakan
                oleh tim DML.
              </p>
              <span className={styles.placeholder}>PDF belum tersedia</span>
              <div style={{ display: "flex", gap: 20, marginTop: 24, flexWrap: "wrap" }}>
                <Link href="/kontak" className={styles.ctaPrimary}>
                  Hubungi Tim Kami
                </Link>
                <Link href="/bisnis-kami" className={styles.ctaSecondary}>
                  Lihat Bisnis Kami
                  <ArrowRightIcon style={{ width: 14, height: 14 }} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
