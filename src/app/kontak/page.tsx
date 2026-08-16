import type { Metadata } from "next";
import { ContactForm } from "@/components/dml/ContactForm";
import { contactChannels, offices } from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi tim PT Dutabahari Menara Line untuk informasi umum, Oil & Fuel, Ro-Ro Passenger, atau media/kemitraan.",
};

export default async function KontakPage({
  searchParams,
}: {
  searchParams: Promise<{ subject?: string }>;
}) {
  const { subject } = await searchParams;

  return (
    <div className={styles.page}>
      <div className={styles.section} style={{ paddingTop: "clamp(120px, 18vw, 180px)" }}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Kontak</p>
          <h1 className={`${styles.heading} ${styles.headingH2}`} style={{ maxWidth: "16ch", marginBottom: 48 }}>
            Hubungi tim DML
          </h1>

          <div className={styles.twoCol}>
            <ContactForm defaultSubject={subject} />

            <div>
              <p className={styles.eyebrow}>Kantor</p>
              {offices.map((office) => (
                <div key={office.label} style={{ marginBottom: 24 }}>
                  <p className={styles.body} style={{ fontWeight: 500, color: "var(--ink)" }}>{office.label}</p>
                  <p className={styles.body}>{office.address}</p>
                  {office.status === "placeholder" && (
                    <span className={styles.placeholder}>Menunggu konfirmasi DML</span>
                  )}
                </div>
              ))}

              <hr className={styles.rule} />

              <p className={styles.eyebrow}>Kontak Langsung</p>
              <p className={styles.body}>{contactChannels.email}</p>
              <p className={styles.body}>{contactChannels.phone}</p>

              <hr className={styles.rule} />

              <p className={styles.eyebrow}>Peta</p>
              <div
                style={{
                  border: "1px dashed var(--line-light)",
                  padding: 24,
                  fontSize: "0.85rem",
                  color: "var(--muted)",
                }}
              >
                Peta lokasi akan dimuat setelah interaksi, atau ditampilkan sebagai gambar
                statis — menunggu koordinat kantor resmi dari DML.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
