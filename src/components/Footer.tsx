import Link from "next/link";
import { Mark } from "./Mark";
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
          <Mark size={20} locale={locale} interactive={false} />
          <span>
            © {new Date().getFullYear()} {t.footer.copyright}
          </span>
        </div>

        <p>{t.footer.builtWith}</p>

        <div className={styles.links}>
          <Link href={localePath(locale, "/simple")}>{t.footer.simpleLink}</Link>
          <Link href="/dev/mark">/dev/mark</Link>
        </div>
      </div>
    </footer>
  );
}
