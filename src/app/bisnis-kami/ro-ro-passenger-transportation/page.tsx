import type { Metadata } from "next";
import Link from "next/link";
import { InnerHero } from "@/components/dml/InnerHero";
import { ArrowRightIcon } from "@/components/icons";
import { bookingSteps, passengerVehicleTypes, roRoFaqs, roRoFleetNames } from "@/content/dml-content";
import { externalLinks } from "@/lib/external-links";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Ro-Ro Passenger Transportation",
  description: "Layanan transportasi penumpang dan kendaraan Ro-Ro PT Dutabahari Menara Line — armada KMP Jambo.",
};

export default function RoRoPage() {
  return (
    <div className={styles.page}>
      <InnerHero
        eyebrow="Bisnis Kami / Ro-Ro Passenger Transportation"
        heading="Konektivitas antarpelabuhan yang aman dan terhubung"
        body="Armada Ro-Ro KMP Jambo melayani perjalanan penumpang dan kendaraan antarpelabuhan dengan jadwal yang terjaga."
        media="/assets/dml/hero-ro-ro.webp"
        alt="KMP Jambo VIII, armada Ro-Ro PT Dutabahari Menara Line"
        breadcrumbs={[
          { label: "Beranda", href: "/" },
          { label: "Bisnis Kami", href: "/bisnis-kami" },
          { label: "Ro-Ro Passenger Transportation" },
        ]}
      >
        <a
          href={externalLinks.bookJambo}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.ctaPrimary}
          style={{ marginTop: 20 }}
          aria-label="Pesan Tiket di BookJambo — membuka dutabahari.id di tab baru"
        >
          Pesan Tiket di BookJambo
          <ArrowRightIcon style={{ width: 14, height: 14, transform: "rotate(-45deg)" }} />
        </a>
      </InnerHero>

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Armada</p>
          <p className={`${styles.body} ${styles.bodyLg}`}>
            Layanan Ro-Ro DML dijalankan oleh armada KMP Jambo, melayani rute antarpelabuhan
            untuk penumpang dan kendaraan.
          </p>
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", marginTop: 20, padding: 0, listStyle: "none" }}>
            {roRoFleetNames.map((name) => (
              <li key={name} style={{ fontFamily: "var(--font-extended)", fontWeight: 500, fontSize: "0.95rem", color: "var(--blue-700)" }}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Tipe Penumpang &amp; Kendaraan</p>
          <ul style={{ display: "flex", flexWrap: "wrap", gap: "10px 24px", padding: 0, listStyle: "none", color: "var(--muted)" }}>
            {passengerVehicleTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Cara Pemesanan</p>
          <div className={styles.processList}>
            {bookingSteps.map((step, index) => (
              <div className={styles.processItem} key={step}>
                <div className={styles.processStepNum}>{String(index + 1).padStart(2, "0")}</div>
                <div>
                  <h3 className={styles.processTitle}>{step}</h3>
                </div>
              </div>
            ))}
          </div>
          <p className={styles.body} style={{ marginTop: 16 }}>
            Seluruh proses pemesanan — pencarian jadwal, pembayaran, dan penerbitan tiket —
            dilakukan di BookJambo (dutabahari.id). Situs korporat ini tidak memproses transaksi
            tiket.
          </p>
        </div>
      </section>

      <hr className={styles.rule} style={{ maxWidth: 1600, marginInline: "auto" }} />

      <section className={styles.section}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>FAQ Ringkas</p>
          <div className={styles.accordion}>
            {roRoFaqs.map((faq) => (
              <details key={faq.question} className={styles.accordionItem}>
                <summary className={styles.accordionButton} style={{ cursor: "pointer" }}>
                  {faq.question}
                </summary>
                <div className={styles.accordionPanel}>{faq.answer}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.sectionDark}`}>
        <div className={styles.container}>
          <h2 className={`${styles.heading} ${styles.headingH3}`} style={{ marginBottom: 24 }}>
            Siap untuk perjalanan Anda?
          </h2>
          <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            <a
              href={externalLinks.bookJambo}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaPrimary}
            >
              Pesan Tiket di BookJambo
            </a>
            <a
              href={externalLinks.passengerSchedule}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
              style={{ color: "var(--foam)" }}
            >
              Lihat Jadwal
            </a>
            <Link href="/kontak?subject=ro-ro" className={styles.ctaSecondary} style={{ color: "var(--foam)" }}>
              Hubungi Layanan Penumpang
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
