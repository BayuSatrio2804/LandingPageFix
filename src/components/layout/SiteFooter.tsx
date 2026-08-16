import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { businessLines, offices, siteMeta } from "@/content/dml-content";
import { externalLinks } from "@/lib/external-links";
import { Reveal } from "@/components/motion/Reveal";
import styles from "@/components/dml/dml.module.css";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <Reveal as="div" className={styles.footerGrid}>
        <div>
          <h3 className={styles.footerStatement}>
            Dua layanan. Satu standar operasi.
          </h3>
          <p style={{ color: "rgba(242,244,241,0.72)", fontSize: "0.92rem", maxWidth: "42ch", lineHeight: 1.55 }}>
            {siteMeta.companyName} — transportasi laut untuk oil &amp; fuel dan perjalanan Ro-Ro,
            beroperasi dari {siteMeta.baseCity} sejak {siteMeta.foundedYear}.
          </p>
        </div>

        <div className={styles.footerCol}>
          <h4>Bisnis Kami</h4>
          <ul>
            {businessLines.map((line) => (
              <li key={line.slug}>
                <Link href={line.href}>{line.label}</Link>
              </li>
            ))}
            <li>
              <a href={externalLinks.bookJambo} target="_blank" rel="noopener noreferrer">
                BookJambo (dutabahari.id)
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.footerCol}>
          <h4>Perusahaan</h4>
          <ul>
            <li><Link href="/tentang-kami">Tentang Kami</Link></li>
            <li><Link href="/kontak">Kontak</Link></li>
            <li><Link href="/permintaan-informasi-bisnis">Permintaan Informasi Bisnis</Link></li>
          </ul>
          <h4 style={{ marginTop: 24 }}>Kantor</h4>
          <ul>
            {offices.map((office) => (
              <li key={office.label} style={{ color: "rgba(242,244,241,0.6)", fontSize: "0.9rem" }}>
                {office.address}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <div className={styles.footerBottom}>
        <span>©{year} {siteMeta.companyName.toUpperCase()}. SELURUH HAK CIPTA DILINDUNGI.</span>
        <a
          href={externalLinks.bookJambo}
          target="_blank"
          rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 6 }}
        >
          BookJambo <ArrowRightIcon style={{ width: 10, height: 10, transform: "rotate(-45deg)" }} />
        </a>
      </div>
    </footer>
  );
}
