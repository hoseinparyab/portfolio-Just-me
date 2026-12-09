"use client";

import { useEffect, useState } from "react";
import { Monogram } from "./Monogram";
import styles from "./Preloader.module.css";

const PRELOAD_KEY = "hp-preloaded";

export function Preloader() {
  const [phase, setPhase] = useState<"visible" | "leaving" | "done">("visible");

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(PRELOAD_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      // Ignore storage errors
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPhase("done");
      return;
    }

    const leaveTimer = window.setTimeout(() => {
      setPhase("leaving");
      try {
        window.sessionStorage.setItem(PRELOAD_KEY, "1");
      } catch {
        // Ignore storage errors
      }
    }, 580);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 1120);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      className={`preloader-root ${styles.overlay} ${
        phase === "leaving" ? styles.leaving : ""
      }`.trim()}
      aria-hidden="true"
    >
      <div className={styles.center}>
        <div className={styles.markWrap}>
          <Monogram size={68} />
        </div>
        <div className={styles.track}>
          <div className={styles.bar} />
        </div>
        <span className={styles.caption}>HOSEIN PARYAB</span>
      </div>
    </div>
  );
}
