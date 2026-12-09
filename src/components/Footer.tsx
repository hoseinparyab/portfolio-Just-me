import Link from "next/link";
import { Wordmark } from "./Wordmark";
import { dictionary, localePath, type Locale } from "@/lib/i18n";
import styles from "./Footer.module.css";

interface FooterProps {
  locale: Locale;
}

export function Footer({ locale }: FooterProps) {
  const t = dictionary[locale];

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.logo}>
            <Wordmark locale={locale} />
          </span>
          <span>
            © {new Date().getFullYear()} {t.footer.copyright}
          </span>
        </div>

        <p>{t.footer.builtWith}</p>

        <div className={styles.links}>
          <Link href={localePath(locale, "/simple")}>{t.footer.simpleLink}</Link>
          <Link href="/dev/logo">/dev/logo</Link>
        </div>
      </div>
    </footer>
  );
}
