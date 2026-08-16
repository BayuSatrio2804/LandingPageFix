import type { Metadata } from "next";
import { BusinessInquiryForm } from "@/components/dml/BusinessInquiryForm";
import styles from "@/components/dml/dml.module.css";

export const metadata: Metadata = {
  title: "Permintaan Informasi Bisnis",
  description: "Ajukan kebutuhan transportasi oil & fuel kepada tim PT Dutabahari Menara Line.",
};

export default async function PermintaanInformasiBisnisPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <div className={styles.page}>
      <div className={styles.section} style={{ paddingTop: "clamp(120px, 18vw, 180px)" }}>
        <div className={styles.container}>
          <p className={styles.eyebrow}>Permintaan Informasi Bisnis</p>
          <h1 className={`${styles.heading} ${styles.headingH2}`} style={{ maxWidth: "18ch", marginBottom: 16 }}>
            Ajukan kebutuhan distribusi oil &amp; fuel Anda
          </h1>
          <p className={`${styles.body} ${styles.bodyLg}`} style={{ marginBottom: 40 }}>
            Lengkapi tiga langkah berikut agar tim DML dapat memahami kebutuhan transportasi Anda
            dengan tepat.
          </p>
          <BusinessInquiryForm defaultService={service} />
        </div>
      </div>
    </div>
  );
}
