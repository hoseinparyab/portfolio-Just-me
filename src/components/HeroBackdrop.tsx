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
        <svg
          className={styles.sparkleOne}
          width={22}
          height={22}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
        </svg>
        <svg
          className={styles.sparkleTwo}
          width={15}
          height={15}
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path d="M12 1L14.6 9.4L23 12L14.6 14.6L12 23L9.4 14.6L1 12L9.4 9.4L12 1Z" />
        </svg>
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
