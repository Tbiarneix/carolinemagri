"use client";

import Link from "next/link";
import { useEffect, useState, useRef } from "react";
import styles from "./Navigation.module.css";
import Image from "next/image";
import { Cta } from "../CTA/Cta";
import { usePathname } from "next/navigation";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  // null = pas encore monté côté client, valeur par défaut SSR-safe utilisée dans le rendu
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [ariaLabel, setAriaLabel] = useState("Ouvrir le menu");
  const menuRef = useRef<HTMLUListElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) return;

    // Un seul écouteur, ajouté à l'ouverture et retiré à la fermeture :
    // sinon des écouteurs « fantômes » continuent de piéger la tabulation menu fermé.
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        buttonRef.current?.focus();
        return;
      }

      if (e.key !== "Tab") return;

      const firstFocusable = buttonRef.current;
      const focusableElements = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      const lastFocusable = focusableElements?.[focusableElements.length - 1] ?? null;

      if (!firstFocusable || !lastFocusable) return;

      if (!e.shiftKey && document.activeElement === lastFocusable) {
        e.preventDefault();
        firstFocusable.focus();
      } else if (e.shiftKey && document.activeElement === firstFocusable) {
        e.preventDefault();
        lastFocusable.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize(); // Appel initial pour synchroniser l'état avec la taille réelle
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    setAriaLabel(isOpen ? "Fermer le menu" : "Ouvrir le menu");
  }, [isOpen]);

  return (
    <nav
      className={styles.nav}
      role="navigation"
      aria-label="Menu principal"
      id="main-navigation"
      tabIndex={-1}
    >
      <div className={styles.logo}>
        <Link onClick={() => setIsOpen(false)} href="/" aria-label="Aller à la page d'accueil">
          <Image
            src="/images/logo-text-bicolor.webp"
            alt="Logo de Caroline Magri"
            width={136}
            height={50}
            sizes="(max-width: 1024px) 80px, 136px"
            style={{
              width: "auto",
              height: "auto",
              maxWidth: isMobile === true ? "80px" : "136px",
            }}
          />
        </Link>
      </div>

      <button
        ref={buttonRef}
        className={`${styles.menuButton} ${isOpen ? styles.menuButtonOpen : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="mainMenu"
        aria-label={ariaLabel}
      >
        <span className={styles.menuIcon}></span>
      </button>

      <ul
        id="mainMenu"
        ref={menuRef}
        className={`${styles.menuItems} ${isOpen ? styles.open : ""}`}
      >
        <li onClick={() => setIsOpen(false)}>
          <Link href="/psychologie" className={pathname === "/psychologie" ? styles.active : ""}>
            La Psychologie
          </Link>
        </li>
        <li onClick={() => setIsOpen(false)}>
          <Link href="/sophrologie" className={pathname === "/sophrologie" ? styles.active : ""}>
            La Sophrologie
          </Link>
        </li>
        <li onClick={() => setIsOpen(false)}>
          <Link
            href="/bilan-psychologique"
            className={`${styles.wrapText} ${pathname === "/bilan-psychologique" ? styles.active : ""}`}
          >
            Bilan psychologique
          </Link>
        </li>
        {/* <li onClick={() => setIsOpen(false)}>
          <Link href="/cpim" className={pathname === '/cpim' ? styles.active : ''}>CPIM</Link>
        </li> */}
        <li onClick={() => setIsOpen(false)}>
          <Link
            href="/honoraires-et-contact"
            className={`${styles.wrapText} ${pathname === "/honoraires-et-contact" ? styles.active : ""}`}
          >
            Honoraires et contact
          </Link>
        </li>
        <li className={styles.inMenuCta}>
          <Cta />
        </li>
      </ul>
      <div className={styles.outMenuCta}>
        <Cta />
      </div>
    </nav>
  );
};
