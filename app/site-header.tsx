"use client";

import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { HomeLink } from "./home-link";
import radar from "./icon.svg";
import styles from "./page.module.css";
import { pages, tabs } from "./site-data";

export function SiteHeader({ demoAction }: { demoAction: ReactNode }) {
  const pathname = usePathname();
  // A guide or an industry page still lights up its place in the menu.
  const current = (href: string) => {
    if (pathname === href) {
      return "page";
    }
    return pathname.startsWith(`${href}/`) ? "true" : undefined;
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const navigation = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function dismiss(event: Event) {
      if (
        event.target instanceof Node &&
        !navigation.current?.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        toggle.current?.focus();
      }
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        <HomeLink aria-label="RadarFlow home" className={styles.brand}>
          <Image alt="" height={32} src={radar} width={32} />
          <span>RadarFlow</span>
        </HomeLink>
        <div className={styles.navigation} ref={navigation}>
          <button
            aria-controls="nav-links"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className={styles.menuToggle}
            onClick={() => setMenuOpen(!menuOpen)}
            ref={toggle}
            type="button"
          >
            {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
          <div className={styles.navLinks} data-open={menuOpen} id="nav-links">
            {pages.map(([label, href]) => (
              <Link
                aria-current={current(href)}
                className={`${styles.navLink} ${tabs.includes(href) ? "" : styles.menuOnly}`}
                href={href}
                key={href}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
        <div className={styles.navActions}>{demoAction}</div>
      </nav>
    </header>
  );
}
