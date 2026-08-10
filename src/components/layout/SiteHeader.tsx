"use client";

import { useEffect, useState } from "react";
import { CloseIcon, LogoWordmark, MenuIcon } from "@/components/icons";
import type { NavItem, SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface SiteHeaderProps {
  navigation: NavItem[];
  contact: SiteContent["contact"];
}

export function SiteHeader({ navigation, contact }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [menuOpen]);

  return (
    <>
      <header className={styles.header}>
        <nav className={styles.desktopNav} aria-label="Primary">
          {navigation.map((item) => (
            <a className={styles.navLink} href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>
        <div className={styles.desktopContact}>
          <a className={styles.navLink} href={contact.phoneHref}>{contact.phoneLabel}</a>
          <a className={styles.navLink} href={"mailto:" + contact.email}>{contact.email}</a>
        </div>
        <div className={styles.mobileHeader}>
          <a href="#hero" aria-label="Jesko Jets home"><LogoWordmark /></a>
          <button
            className={styles.menuButton}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      {menuOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-modal="true" aria-label="Navigation">
          <nav aria-label="Mobile">
            {navigation.map((item) => (
              <a href={item.href} onClick={() => setMenuOpen(false)} key={item.href}>{item.label}</a>
            ))}
            <a href={"mailto:" + contact.email}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phoneLabel}</a>
          </nav>
        </div>
      )}
    </>
  );
}

