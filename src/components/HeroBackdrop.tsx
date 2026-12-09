import type { ReactNode } from "react";
import styles from "./HeroBackdrop.module.css";

interface HeroBackdropProps {
  children: ReactNode;
}

export function HeroBackdrop({ children }: HeroBackdropProps) {
  return (
    <div className={styles.backdrop}>
      <div className={styles.decorLayer} aria-hidden="true">
        <div className={styles.orb} />
        <span
          className={styles.sparkleOne}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "20px",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {"{ }"}
        </span>
        <span
          className={styles.sparkleTwo}
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "15px",
            fontWeight: 700,
            lineHeight: 1,
          }}
        >
          {"</>"}
        </span>
      </div>

      <div className={styles.inner}>{children}</div>

      <svg
        className={styles.wave}
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          fill="currentColor"
          d="M0,32 C240,72 480,0 720,28 C960,56 1200,12 1440,36 L1440,72 L0,72 Z"
        />
      </svg>
    </div>
  );
}
