"use client";

import type { CSSProperties } from "react";
import styles from "./Mark.module.css";

/**
 * Isolated glyph paths on a 100x100 monoline grid (strokeWidth = 8).
 * OPEN: The Persian ح path is a provisional geometric draft and can be swapped here.
 */
export const MARK_GLYPHS = {
  H: "M16 24 V76 M40 24 V76 M16 50 H40",
  ha: "M60 36 C65 28 78 28 84 36 C70 46 58 58 64 70 C70 80 86 78 88 68",
} as const;

export interface MarkProps {
  size?: number;
  locale?: "en" | "fa";
  interactive?: boolean;
  className?: string;
  style?: CSSProperties;
  label?: string;
}

export function Mark({
  size = 32,
  locale = "en",
  interactive = true,
  className = "",
  style,
  label = "Hosein Paryab monogram",
}: MarkProps) {
  const classes = [
    styles.mark,
    interactive ? styles.interactive : "",
    locale === "fa" ? styles.fa : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={classes}
      style={style}
      role="img"
      aria-label={label}
    >
      <path d={MARK_GLYPHS.H} className={`${styles.glyph} ${styles.glyphH}`} />
      <line x1="50" y1="28" x2="50" y2="72" strokeWidth={4} opacity={0.35} />
      <path d={MARK_GLYPHS.ha} className={`${styles.glyph} ${styles.glyphHa}`} />
    </svg>
  );
}
