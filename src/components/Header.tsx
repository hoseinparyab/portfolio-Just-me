"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Moon, Sun, Volume2, VolumeX, X } from "lucide-react";
import { Mark } from "./Mark";
import { alternateLocale, dictionary, localePath, type Locale } from "@/lib/i18n";
import { isSoundEnabled, playSound, setSoundEnabled } from "@/lib/sound";
import styles from "./Header.module.css";

interface HeaderProps {
  locale: Locale;
}

const THEME_KEY = "hp-theme";

function stripLocalePrefix(pathname: string): string {
  if (pathname === "/fa") return "/";
  if (pathname.startsWith("/fa/")) return pathname.slice(3);
  return pathname || "/";
}

export function Header({ locale }: HeaderProps) {
  const t = dictionary[locale];
  const pathname = usePathname() || "/";
  const basePath = stripLocalePrefix(pathname);
  const nextLocale = alternateLocale(locale);
  const switchHref = localePath(nextLocale, basePath);

  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [sound, setSound] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current = document.documentElement.dataset.theme;
    if (current === "dark" || current === "light") {
      setTheme(current);
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      setTheme("dark");
    }
    setSound(isSoundEnabled());
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore storage errors
    }
    playSound("toggle");
  };

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    setSoundEnabled(next);
    if (next) {
      playSound("pop", true);
    }
  };

  const navItems = [
    { href: localePath(locale, "/#work"), label: t.nav.work, match: "/work" },
    { href: localePath(locale, "/notes"), label: t.nav.notes, match: "/notes" },
    { href: localePath(locale, "/showreel"), label: t.nav.showreel, match: "/showreel" },
    { href: localePath(locale, "/about"), label: t.nav.about, match: "/about" },
    { href: localePath(locale, "/contact"), label: t.nav.contact, match: "/contact" },
  ];

  const simpleHref = localePath(locale, "/simple");

  return (
    <header
      className={`${styles.header} ${scrolled ? styles.scrolled : ""}`.trim()}
      data-scrolled={scrolled ? "true" : "false"}
    >
      <div className={`container ${styles.inner}`}>
        <Link
          href={localePath(locale, "/")}
          className={styles.brand}
          onClick={() => playSound("cut")}
        >
          <span className={styles.brandMark}>
            <Mark size={28} locale={locale} />
          </span>
          <span className={styles.brandText}>{t.siteName}</span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {navItems.map((item) => {
            const active = basePath.startsWith(item.match);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`.trim()}
                aria-current={active ? "page" : undefined}
                onClick={() => playSound("cut")}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href={simpleHref}
            className={`${styles.navLink} ${styles.simpleLink} ${
              basePath === "/simple" ? styles.navLinkActive : ""
            }`.trim()}
            onClick={() => playSound("cut")}
          >
            {t.nav.simple}
          </Link>
        </nav>

        <div className={styles.actions}>
          <Link
            href={switchHref}
            className={`${styles.iconBtn} ${styles.langBtn}`.trim()}
            aria-label={t.controls.switchLangAria}
            onClick={() => playSound("pop")}
          >
            {t.controls.switchLang}
          </Link>

          <button
            type="button"
            className={styles.iconBtn}
            onClick={toggleSound}
            aria-label={sound ? t.controls.soundOn : t.controls.soundOff}
            aria-pressed={sound}
            title={sound ? t.controls.soundOn : t.controls.soundOff}
          >
            {sound ? <Volume2 size={16} aria-hidden="true" /> : <VolumeX size={16} aria-hidden="true" />}
          </button>

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.themeBtn}`.trim()}
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? t.controls.themeToLight
                : t.controls.themeToDark
            }
            title={
              mounted && theme === "dark"
                ? t.controls.themeToLight
                : t.controls.themeToDark
            }
          >
            {mounted && theme === "dark" ? (
              <Sun size={16} aria-hidden="true" />
            ) : (
              <Moon size={16} aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            className={styles.menuBtn}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? t.controls.menuClose : t.controls.menuOpen}
          >
            {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={`container ${styles.mobileNav}`} aria-label="Mobile navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={styles.navLink}
              onClick={() => {
                setMenuOpen(false);
                playSound("cut");
              }}
            >
              {item.label}
            </Link>
          ))}
          <Link
            href={simpleHref}
            className={`${styles.navLink} ${styles.simpleLink}`.trim()}
            onClick={() => {
              setMenuOpen(false);
              playSound("cut");
            }}
          >
            {t.nav.simple}
          </Link>
        </nav>
      )}
    </header>
  );
}
