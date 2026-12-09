import styles from "./Monogram.module.css";

interface MonogramProps {
  size?: number;
  className?: string;
}

/**
 * The lowercase "p" brand tile — used as the compact logo mark next to the
 * owner's name in the header. Matches the favicon drawing.
 */
export function Monogram({ size = 30, className = "" }: MonogramProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      className={`${styles.monogram} ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
    >
      <rect className={styles.tile} x="1" y="1" width="98" height="98" rx="24" />
      <g className={styles.p} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        <path d="M34 28V86" />
        <circle cx="56" cy="55" r="21" />
      </g>
    </svg>
  );
}
