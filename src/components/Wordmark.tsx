import styles from "./Wordmark.module.css";

interface WordmarkProps {
  locale?: "en" | "fa";
  className?: string;
}

/**
 * Typographic brand wordmark — light "the" plus a bold "paryab".
 * Persian locales use the short Persian brand name instead.
 */
export function Wordmark({ locale = "en", className = "" }: WordmarkProps) {
  if (locale === "fa") {
    return (
      <span
        className={`${styles.wordmark} ${styles.fa} ${className}`.trim()}
        dir="rtl"
        lang="fa"
        role="img"
        aria-label="پاریاب"
      >
        پاریاب
      </span>
    );
  }

  return (
    <span
      className={`${styles.wordmark} ${className}`.trim()}
      role="img"
      aria-label="the paryab"
    >
      <span className={styles.the} aria-hidden="true">
        the
      </span>
      <span className={styles.name} aria-hidden="true">
        paryab
      </span>
    </span>
  );
}
