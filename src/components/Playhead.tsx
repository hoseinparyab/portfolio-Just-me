"use client";

import { useEffect, useRef } from "react";
import styles from "./Playhead.module.css";

/**
 * Slim editing-timeline playhead progress bar at the top of the viewport.
 * Uses CSS `animation-timeline: scroll()` where supported, with a passive JS fallback.
 */
export function Playhead() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof CSS !== "undefined" &&
      CSS.supports("animation-timeline", "scroll()")
    ) {
      return;
    }

    const update = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current?.style.setProperty("--scroll-progress", String(progress));
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className={styles.track} aria-hidden="true">
      <div ref={barRef} className={styles.bar} />
    </div>
  );
}
