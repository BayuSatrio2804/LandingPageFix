import type { SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

function FooterLink({ href, children }: { href: string; children: string }) {
  return (
    <a className={styles.footerLink} href={href}>
      <span className={styles.footerHoverCopy}>
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
    </a>
  );
}

export function SiteFooter({ contact }: { contact: SiteContent["contact"] }) {
  return (
    <footer id="contact" className={styles.footer}>
      <div className={styles.footerGrid}>
        <h3 className={styles.footerStatement}>{contact.statement}</h3>
        <div className={styles.footerRight}>
          <div className={styles.footerContacts}>
            <FooterLink href={"mailto:" + contact.email}>{contact.email}</FooterLink>
            <FooterLink href={contact.phoneHref}>{contact.phoneLabel}</FooterLink>
          </div>
          <div className={styles.footerInquiry}>
            <span aria-hidden="true" />
            <h4>FOR<br />INQUIRIES</h4>
          </div>
        </div>
      </div>
      <div className={styles.footerBottom}>
        <span>©2026 JESKO JETS.<br className={styles.mobileBreak} /> ALL RIGHTS RESERVED</span>
        <a href={contact.privacyHref} target="_blank" rel="noreferrer">Privacy Policy</a>
        <span>MADE BY</span>
        <a href={contact.agencyHref} target="_blank" rel="noreferrer">THE FIRST THE LAST</a>
      </div>
    </footer>
  );
}
