import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

export function SiteFooter({ contact }: { contact: SiteContent["contact"] }) {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.footerGrid}>
        <h3 className={styles.footerStatement}>{contact.statement}</h3>
        <div className={styles.footerRight}>
          <h4>FOR INQUIRIES</h4>
          <a className={styles.footerLink} href={"mailto:" + contact.email}>{contact.email}</a>
          <a className={styles.footerLink} href={contact.phoneHref}>{contact.phoneLabel}</a>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>©2026 JESKO JETS. ALL RIGHTS RESERVED</span>
        <a href={contact.privacyHref} target="_blank" rel="noreferrer">Privacy Policy</a>
        <span>MADE BY <a href={contact.agencyHref} target="_blank" rel="noreferrer">THE FIRST THE LAST</a></span>
      </div>
    </footer>
  );
}

