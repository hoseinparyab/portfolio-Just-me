import styles from "./Wordmark.module.css";

type Variant = "A" | "B" | "C";

interface WordmarkProps {
  variant?: Variant;
  locale?: "en" | "fa";
  className?: string;
}

/**
 * Typographic brand wordmark — the owner's logo.
 *
 * - A: light "the" + bold "paryab" (default)
 * - B: small raised italic "the" + bold "paryab"
 * - C: monospace "the paryab" with a blinking cursor
 *
 * The Persian locale always uses the heavy Persian brand name.
 */
export function Wordmark({
  variant = "A",
  locale = "en",
  className = "",
}: WordmarkProps) {
  if (locale === "fa") {
    return (
      <span
        className={`${styles.wordmark} ${styles.fa} ${className}`.trim()}
        dir="rtl"
        lang="fa"
        role="img"
        aria-label="پاریاب"
      >
        <span aria-hidden="true">پاریاب</span>
      </span>
    );
  }

  const base = `${styles.wordmark} ${className}`.trim();

  if (variant === "B") {
    return (
      <span className={`${base} ${styles.b}`.trim()} role="img" aria-label="the paryab">
        <span className={styles.the} aria-hidden="true">
          the
        </span>
        <span className={styles.name} aria-hidden="true">
          paryab
        </span>
      </span>
    );
  }

  if (variant === "C") {
    return (
      <span
        className={`${base} ${styles.c}`.trim()}
        role="img"
        aria-label="the paryab"
      >
        <span aria-hidden="true">the paryab</span>
        <span className={styles.cursor} aria-hidden="true">
          _
        </span>
      </span>
    );
  }

  return (
    <span className={base} role="img" aria-label="the paryab">
      <span className={styles.the} aria-hidden="true">
        the
      </span>
      <span className={styles.name} aria-hidden="true">
        paryab
      </span>
    </span>
  );
}
