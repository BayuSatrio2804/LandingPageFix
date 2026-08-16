import type { Metadata } from "next";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Karir",
  robots: { index: false, follow: false },
};

export default function KarirPage() {
  return (
    <div className={styles.page}>
      <div className={styles.section} style={{ paddingTop: "clamp(120px, 18vw, 180px)" }}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Karir</p>
          <h1 className={`${styles.heading} ${styles.headingH2}`} style={{ maxWidth: "16ch", marginBottom: 32 }}>
            Bergabung dengan tim DML
          </h1>
          <div className={styles.emptyState}>
            <p className={styles.body} style={{ maxWidth: "100%" }}>
              Informasi karir akan tersedia di sini.
            </p>
            <p style={{ fontSize: "0.8rem", color: "var(--muted)", marginTop: 16 }}>
              Halaman ini adalah preview internal — belum dipromosikan di navigasi utama dan
              belum diindeks mesin pencari sampai konten karir final disetujui tim DML.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
