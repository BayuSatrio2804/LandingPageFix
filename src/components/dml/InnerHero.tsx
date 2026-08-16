import Link from "next/link";
import styles from "@/components/dml/dml.module.css";

interface Crumb {
  label: string;
  href?: string;
}

interface InnerHeroProps {
  eyebrow?: string;
  heading: string;
  body?: string;
  media: string;
  alt: string;
  breadcrumbs: Crumb[];
  children?: React.ReactNode;
}

export function InnerHero({ eyebrow, heading, body, media, alt, breadcrumbs, children }: InnerHeroProps) {
  return (
    <section className={styles.innerHero}>
      <div className={styles.innerHeroMedia}>
        <img src={media} alt={alt} />
      </div>
      <div className={styles.innerHeroContent}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          {breadcrumbs.map((crumb, index) => (
            <span key={crumb.label}>
              {index > 0 && " / "}
              {crumb.href ? <Link href={crumb.href}>{crumb.label}</Link> : crumb.label}
            </span>
          ))}
        </nav>
        {eyebrow && <p className={styles.eyebrow} style={{ color: "var(--signal)" }}>{eyebrow}</p>}
        <h1 className={styles.innerHeroHeading}>{heading}</h1>
        {body && <p className={styles.innerHeroBody}>{body}</p>}
        {children}
      </div>
    </section>
  );
}
