"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LogoWordmark, MenuIcon } from "@/components/icons";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";
import type { NavItem, SiteContent } from "@/types/site";
import styles from "@/components/experience/experience.module.css";

interface SiteHeaderProps {
  navigation: NavItem[];
  contact: SiteContent["contact"];
}

function HoverCopy({ label }: { label: string }) {
  return (
    <span className={styles.hoverCopy} data-hover-copy>
      <span>{label}</span>
      <span aria-hidden="true">{label}</span>
    </span>
  );
}

export function SiteHeader({ navigation, contact }: SiteHeaderProps) {
  const header = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useLayoutEffect(() => {
    if (!header.current) return;
    const logo = header.current.querySelector("[data-moving-logo]");
    const hero = document.querySelector(".hero_scroll-area");
    if (!logo || !hero) return;

    if (prefersReducedMotion()) {
      gsap.set(logo, { y: JESKO_MOTION.logo.y[1], scale: JESKO_MOTION.logo.scale[1] });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        logo,
        {
          y: JESKO_MOTION.logo.y[0],
          scale: JESKO_MOTION.logo.scale[0],
          translateZ: 10,
        },
        {
          y: JESKO_MOTION.logo.y[1],
          scale: JESKO_MOTION.logo.scale[1],
          translateZ: 10,
          ease: "none",
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    }, header);

    return () => context.revert();
  }, []);

  useLayoutEffect(() => {
    if (!header.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const setTheme = (theme: "light" | "dark") => {
      if (header.current) header.current.dataset.theme = theme;
    };
    const context = gsap.context(() => {
      const fleet = document.querySelector("#flight");
      const global = document.querySelector("#global");
      if (fleet) {
        ScrollTrigger.create({
          trigger: fleet,
          start: "75% top",
          onEnter: () => setTheme("dark"),
          onLeaveBack: () => setTheme("light"),
        });
      }
      if (global) {
        ScrollTrigger.create({
          trigger: global,
          start: "top top",
          onEnter: () => setTheme("light"),
          onLeaveBack: () => setTheme("dark"),
        });
      }
    }, header);
    return () => context.revert();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-lenis-prevent");
      return;
    }
    document.body.style.overflow = "hidden";
    document.body.setAttribute("data-lenis-prevent", "");
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
      document.body.removeAttribute("data-lenis-prevent");
    };
  }, [menuOpen]);

  return (
    <>
      <header ref={header} className={styles.header} data-theme="light">
        <nav className={styles.desktopNav} aria-label="Primary">
          {navigation.map((item) => (
            <a className={styles.navLink} href={item.href} key={item.href}>
              <HoverCopy label={item.label} />
            </a>
          ))}
        </nav>
        <div className={styles.desktopContact}>
          <a className={styles.navLink} href={contact.phoneHref}><HoverCopy label={contact.phoneLabel} /></a>
          <a className={styles.navLink} href={"mailto:" + contact.email}><HoverCopy label={contact.email} /></a>
        </div>
        <a
          className={styles.movingLogo}
          data-moving-logo
          href="#hero"
          aria-label="Jesko Jets home"
        >
          <LogoWordmark />
        </a>
        <div className={styles.mobileHeader}>
          <button
            className={styles.menuButton}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <MenuIcon />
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
