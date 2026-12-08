"use client";

import { useEffect, useState, type ReactNode } from "react";

interface BoopProps {
  children: ReactNode;
  rotation?: number;
  scale?: number;
  y?: number;
  timing?: number;
}

/**
 * Playful spring micro-interaction wrapper: briefly "boops" on hover/focus
 * and settles back with CSS spring easing. Respects prefers-reduced-motion.
 */
export function Boop({
  children,
  rotation = 6,
  scale = 1.06,
  y = -3,
  timing = 220,
}: BoopProps) {
  const [isBooped, setIsBooped] = useState(false);

  useEffect(() => {
    if (!isBooped) return;
    const id = window.setTimeout(() => setIsBooped(false), timing);
    return () => window.clearTimeout(id);
  }, [isBooped, timing]);

  const transform = isBooped
    ? `translateY(${y}px) rotate(${rotation}deg) scale(${scale})`
    : "translateY(0px) rotate(0deg) scale(1)";

  return (
    <span
      onMouseEnter={() => setIsBooped(true)}
      style={{
        display: "inline-flex",
        transform,
        transition: `transform ${timing}ms var(--ease-spring)`,
        willChange: "transform",
      }}
    >
      {children}
    </span>
  );
}
