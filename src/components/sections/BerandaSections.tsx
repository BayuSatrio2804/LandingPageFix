import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { CompanyTreeList } from "@/components/dml/CompanyTree";
import { OperationalPrinciples } from "@/components/dml/OperationalPrinciples";
import { Reveal } from "@/components/motion/Reveal";
import { RevealGroup } from "@/components/motion/RevealGroup";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ParallaxImage } from "@/components/motion/ParallaxImage";
import {
  aboutPreview,
  businessLines,
  closingConversion,
  companyTree,
  positioningStatement,
} from "@/content/dml-content";
import styles from "@/components/dml/dml.module.css";

export function PositioningSection() {
  return (
    <section id="beranda-positioning" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.twoCol}>
          <Reveal as="p" className={styles.eyebrow}>{positioningStatement.label}</Reveal>
          <div>
            <SplitReveal
              as="h2"
              className={`${styles.heading} ${styles.headingH2}`}
              text={positioningStatement.statement}
            />
            <RevealGroup className={styles.factRail}>
              {positioningStatement.proofPoints.map((point) => (
                <div className={styles.factItem} key={point.label}>
                  <div className={styles.factLabel}>{point.label}</div>
                  <div className={styles.factValue}>{point.value}</div>
                </div>
              ))}
            </RevealGroup>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BusinessLinesSection() {
  return (
    <RevealGroup
      as="section"
      className={styles.twoChapter}
      aria-label="Dua lini bisnis DML"
      data-header-theme="dark"
    >
      {businessLines.map((line) => (
        <article className={styles.chapter} key={line.slug}>
          <ParallaxImage src={line.media} alt={line.alt} loading="lazy" range={6} />
          <div className={styles.chapterContent}>
            <p className={styles.chapterLabel}>{line.label}</p>
            <SplitReveal as="h3" className={styles.chapterHeading} text={line.tagline} />
            <p className={styles.chapterBody}>{line.description}</p>
            <div className={styles.chapterActions}>
              <Link href={line.href} className={styles.ctaPrimary}>
                {line.cta}
              </Link>
              {line.slug === "oil-fuel" && (
                <Link href="/permintaan-informasi-bisnis?service=oil-fuel" className={styles.ctaSecondary} style={{ color: "var(--foam)" }}>
                  Permintaan Informasi Bisnis
                </Link>
              )}
              {line.slug === "ro-ro" && (
                <a
                  href="https://dutabahari.id/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.ctaSecondary}
                  style={{ color: "var(--foam)" }}
                >
                  BookJambo
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </RevealGroup>
  );
}

export function AboutPreviewSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.twoCol}>
          <div style={{ overflow: "hidden", aspectRatio: "4 / 3" }}>
            <ParallaxImage
              src={aboutPreview.media}
              alt={aboutPreview.alt}
              loading="lazy"
              range={8}
              style={{ width: "100%", height: "116%", objectFit: "cover" }}
            />
          </div>
          <Reveal>
            <p className={styles.eyebrow}>Tentang DML</p>
            <p className={`${styles.body} ${styles.bodyLg}`}>{aboutPreview.paragraph}</p>
            <Link href={aboutPreview.href} className={styles.ctaSecondary} style={{ marginTop: 24 }}>
              {aboutPreview.cta}
              <ArrowRightIcon style={{ width: 14, height: 14 }} />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function CompanyTreePreviewSection() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <Reveal>
          <p className={styles.eyebrow}>Silsilah Perusahaan</p>
          <h2 className={`${styles.heading} ${styles.headingH3}`} style={{ marginBottom: 32 }}>
            Posisi DML di dalam grup dan dua lini bisnis
          </h2>
        </Reveal>
        <RevealGroup itemSelector="li">
          <CompanyTreeList nodes={companyTree} />
        </RevealGroup>
        <Link href="/tentang-kami#silsilah-perusahaan" className={styles.ctaSecondary} style={{ marginTop: 24 }}>
          Lihat Silsilah Perusahaan
          <ArrowRightIcon style={{ width: 14, height: 14 }} />
        </Link>
      </div>
    </section>
  );
}

export function OperationalPrinciplesSection() {
  return (
    <section className={`${styles.section} ${styles.sectionDark}`}>
      <div className={styles.container}>
        <Reveal as="p" className={styles.eyebrow}>Prinsip Operasional</Reveal>
        <Reveal delay={0.1}>
          <OperationalPrinciples />
        </Reveal>
      </div>
    </section>
  );
}

export function ClosingConversionSection() {
  return (
    <section id="beranda-closing" className={styles.section}>
      <div className={styles.container}>
        <SplitReveal
          as="h2"
          className={`${styles.heading} ${styles.headingH2}`}
          style={{ maxWidth: "18ch", marginBottom: 32 }}
          text={closingConversion.heading}
        />
        <Reveal>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
            <Link href={closingConversion.primary.href} className={styles.ctaPrimary}>
              {closingConversion.primary.label}
            </Link>
            <a
              href={closingConversion.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaSecondary}
            >
              {closingConversion.secondary.label}
              <ArrowRightIcon style={{ width: 14, height: 14, transform: "rotate(-45deg)" }} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
