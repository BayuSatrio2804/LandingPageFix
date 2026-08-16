"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { DmlWordmark, MenuIcon, CloseIcon, ArrowRightIcon } from "@/components/icons";
import { primaryNav } from "@/content/dml-content";
import { externalLinks } from "@/lib/external-links";
import { JESKO_MOTION } from "@/lib/motion/jesko-motion";
import { prefersReducedMotion } from "@/lib/motion/reduced-motion";
import { useMagnetic } from "@/components/motion/useMagnetic";
import styles from "@/components/dml/dml.module.css";

const DESKTOP_QUERY = "(min-width: 992px)";

function isDarkSection(el: Element): boolean {
  return (
    el.getAttribute("data-header-theme") === "dark" ||
    el.className.includes("sectionDark") ||
    el.className.includes("innerHero")
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const bookCtaRef = useRef<HTMLAnchorElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useMagnetic(bookCtaRef);

  useEffect(() => {
    const logo = logoRef.current;
    if (!logo) return;

    const heroScrollArea = document.querySelector(".hero_scroll-area");
    if (!heroScrollArea || prefersReducedMotion() || !window.matchMedia(DESKTOP_QUERY).matches) {
      gsap.set(logo, { y: 0, scale: 1 });
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const context = gsap.context(() => {
      gsap.fromTo(
        logo,
        { y: JESKO_MOTION.logo.y[0], scale: JESKO_MOTION.logo.scale[0] },
        {
          y: JESKO_MOTION.logo.y[1],
          scale: JESKO_MOTION.logo.scale[1],
          ease: "none",
          scrollTrigger: {
            trigger: heroScrollArea,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        },
      );
    });

    return () => context.revert();
  }, [pathname]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const items = document.querySelectorAll("[data-nav-item], [data-book-cta]");
    if (items.length === 0) return;

    const context = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: "power2.out" },
      );
    });

    return () => context.revert();
  }, [pathname]);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let ticking = false;

    const updateTheme = () => {
      ticking = false;
      const line = header.offsetHeight + 2;
      const sections = document.querySelectorAll("section");
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= line && rect.bottom > line) {
          setIsDarkTheme(isDarkSection(section));
          return;
        }
      }
      setIsDarkTheme(false);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateTheme);
    };

    updateTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header ref={headerRef} className={styles.header} data-theme={isDarkTheme ? "dark" : undefined}>
        <Link ref={logoRef} href="/" className={styles.headerLogo} aria-label="PT Dutabahari Menara Line — Beranda">
          <DmlWordmark />
        </Link>
        <nav className={styles.headerNav} aria-label="Utama">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              data-active={pathname === item.href || pathname.startsWith(item.href + "/")}
              data-nav-item
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className={styles.headerRight}>
          <a
            ref={bookCtaRef}
            className={styles.bookJambo}
            href={externalLinks.bookJambo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="BookJambo — membuka situs pemesanan tiket di dutabahari.id (tab baru)"
            data-book-cta
          >
            BookJambo
            <ArrowRightIcon className={styles.bookJamboArrow} style={{ transform: "rotate(-45deg)" }} />
          </a>
          <button
            type="button"
            className={styles.menuButton}
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <MenuIcon />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className={styles.mobileMenu} role="dialog" aria-modal="true" aria-label="Navigasi">
          <div className={styles.mobileMenuTop}>
            <button
              type="button"
              className={styles.mobileMenuClose}
              aria-label="Tutup menu"
              onClick={() => setMenuOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <ul className={styles.mobileMenuList}>
            {primaryNav.map((item, index) => (
              <li className={styles.mobileMenuItem} key={item.href}>
                <span className={styles.mobileMenuNumber}>{String(index + 1).padStart(2, "0")}</span>
                <Link href={item.href} className={styles.mobileMenuLink} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={styles.mobileMenuActions}>
            <Link href="/permintaan-informasi-bisnis" className={styles.ctaSecondary} style={{ color: "var(--foam)" }} onClick={() => setMenuOpen(false)}>
              Permintaan Informasi Bisnis
            </Link>
            <a
              className={styles.bookJambo}
              href={externalLinks.bookJambo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="BookJambo — membuka situs pemesanan tiket di dutabahari.id (tab baru)"
            >
              BookJambo
              <ArrowRightIcon className={styles.bookJamboArrow} style={{ transform: "rotate(-45deg)" }} />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
