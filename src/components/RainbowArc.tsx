import styles from "./RainbowArc.module.css";

const COLORS = [
  "#b18cff",
  "#8aa2ff",
  "#66ccee",
  "#5eedbe",
  "#ffd56b",
  "#ffa45c",
  "#ff5757",
  "#ff2e88",
];

const CX = 320;
const CY = 332;
const BANDS = COLORS.map((color, index) => {
  const radius = 286 - index * 27;
  return {
    color,
    radius,
    d: `M ${CX - radius} ${CY} A ${radius} ${radius} 0 0 1 ${CX + radius} ${CY}`,
  };
});

interface RainbowArcProps {
  className?: string;
}

/**
 * Decorative "dotted rainbow" — the playful signature illustration from
 * Josh Comeau's homepage, drawn as animated dashed arcs.
 */
export function RainbowArc({ className = "" }: RainbowArcProps) {
  return (
    <svg
      className={`${styles.rainbow} ${className}`.trim()}
      viewBox="0 0 640 360"
      role="presentation"
      aria-hidden="true"
      focusable="false"
    >
      {BANDS.map((band, index) => (
        <path
          key={band.color}
          d={band.d}
          className={styles.band}
          style={{
            stroke: band.color,
            animationDelay: `${120 + index * 70}ms`,
          }}
        />
      ))}
    </svg>
  );
}
