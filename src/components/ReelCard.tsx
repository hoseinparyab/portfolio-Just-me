"use client";

import { useState } from "react";
import { Film } from "lucide-react";
import styles from "./ReelCard.module.css";

export interface ReelItem {
  id: string;
  title: string;
  titleFa: string;
  role: string;
  roleFa: string;
  duration: string;
  frames: string[];
  framesFa: string[];
  hasCaptions: boolean;
}

interface ReelCardProps {
  item: ReelItem;
  locale: "en" | "fa";
  captionsLabel: string;
}

export function ReelCard({ item, locale, captionsLabel }: ReelCardProps) {
  const [scrubPct, setScrubPct] = useState(0.2);
  const [isHovering, setIsHovering] = useState(false);

  const frames = locale === "fa" ? item.framesFa : item.frames;
  const frameIndex = Math.min(
    frames.length - 1,
    Math.max(0, Math.floor(scrubPct * frames.length))
  );

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const raw = (e.clientX - rect.left) / Math.max(1, rect.width);
    const clamped = Math.min(1, Math.max(0, raw));
    setScrubPct(clamped);
  };

  return (
    <article className={styles.card}>
      <div
        className={styles.scrubber}
        onPointerEnter={() => setIsHovering(true)}
        onPointerLeave={() => setIsHovering(false)}
        onPointerMove={handlePointerMove}
      >
        <div className={styles.frameGrid} aria-hidden="true">
          {frames.map((_, idx) => (
            <div
              key={idx}
              className={`${styles.frameSlice} ${
                idx === frameIndex ? styles.frameSliceActive : ""
              }`}
            />
          ))}
        </div>

        <div
          className={styles.playheadLine}
          style={{
            left: `${Math.round(scrubPct * 100)}%`,
            opacity: isHovering ? 1 : 0.45,
          }}
          aria-hidden="true"
        />

        <div className={styles.scrubberTop}>
          <span>{`F0${frameIndex + 1}`}</span>
          <span>{item.duration}</span>
        </div>

        <div className={styles.scrubberCenter}>
          <Film size={18} aria-hidden="true" />
          <span>{frames[frameIndex]}</span>
        </div>

        <div className={styles.scrubberBottom}>
          <span>{item.hasCaptions ? captionsLabel : ""}</span>
          <span>{locale === "fa" ? "پیش‌نمایش نمونه" : "Sample scrub"}</span>
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{locale === "fa" ? item.titleFa : item.title}</h3>
        <p className={styles.meta}>{locale === "fa" ? item.roleFa : item.role}</p>
      </div>
    </article>
  );
}
