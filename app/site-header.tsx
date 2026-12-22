"use client";

import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import radar from "./icon.svg";
import styles from "./page.module.css";

interface HeaderProps {
  demoAction: ReactNode;
  services: { title: string; href: string; items: string[][] }[];
}

const sectionLinks = [
  ["How it works", "/#how-it-works"],
  ["Solutions", "/#solutions"],
  ["Why Radarflow", "/#why-radarflow"],
  ["Pricing", "/pricing"],
  ["Resources", "/#resources"],
];

export function SiteHeader({ demoAction, services }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const navigation = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const activeTrigger = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setActive(null);
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!(active || menuOpen)) {
      return;
    }

    function dismiss(event: Event) {
      if (
        event.target instanceof Node &&
        !navigation.current?.contains(event.target)
      ) {
        setActive(null);
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key !== "Escape") {
        return;
      }
      if (active) {
        activeTrigger.current?.focus();
        setActive(null);
      } else {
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
  }, [active, menuOpen]);

  return (
    <header className={styles.header}>
      <nav aria-label="Main" className={styles.nav}>
        <a aria-label="Radarflow" className={styles.brand} href="/">
          <Image alt="" height={32} src={radar} width={32} />
          <span>Radarflow</span>
        </a>
        <div className={styles.navigation} ref={navigation}>
          <button
            aria-controls="nav-links"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            className={styles.menuToggle}
            onClick={() => {
              setActive(null);
              setMenuOpen(!menuOpen);
            }}
            ref={toggle}
            type="button"
          >
            {menuOpen ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
          <div className={styles.navLinks} data-open={menuOpen} id="nav-links">
            {services.map(({ title, items, href }, index) => {
              const open = active === title;
              const id = `service-${index}`;
              return (
                <div className={styles.service} key={title}>
                  <button
                    aria-controls={id}
                    aria-expanded={open}
                    className={styles.navLink}
                    onClick={() => setActive(open ? null : title)}
                    ref={open ? activeTrigger : null}
                    type="button"
                  >
                    {title}
                    <ChevronDown aria-hidden size={16} />
                  </button>
                  <div className={styles.serviceDetails} hidden={!open} id={id}>
                    <dl>
                      {items.map(([name, description]) => (
                        <div key={name}>
                          <dt>{name}</dt>
                          <dd>{description}</dd>
                        </div>
                      ))}
                    </dl>
                    <a href={href} onClick={closeMenu}>
                      Explore {title.toLowerCase()}{" "}
                      <ArrowRight aria-hidden size={15} />
                    </a>
                  </div>
                </div>
              );
            })}
            {sectionLinks.map(([label, href]) => (
              <a
                className={
                  href === "/#resources"
                    ? `${styles.navLink} ${styles.resourceMenu}`
                    : styles.navLink
                }
                href={href}
                key={href}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
        <div className={styles.navActions}>
          <a className={styles.resourceLink} href="/#resources">
            Resources
          </a>
          {demoAction}
          <a className={styles.navTrial} href="/#trial">
            Try it for free
          </a>
        </div>
      </nav>
    </header>
  );
}
