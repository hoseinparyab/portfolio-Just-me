"use client";

import Link from "next/link";
import { useState } from "react";
import { Film, Play } from "lucide-react";
import { localePath, type Locale } from "@/lib/i18n";
import styles from "./WideReelCard.module.css";

interface WideReelCardProps {
  locale: Locale;
}

export function WideReelCard({ locale }: WideReelCardProps) {
  const [pct, setPct] = useState(0.32);

  const totalSeconds = 45;
  const currentSec = Math.round(pct * totalSeconds);
  const mm = String(Math.floor(currentSec / 60)).padStart(2, "0");
  const ss = String(currentSec % 60).padStart(2, "0");
  const ff = String(Math.floor((pct * 100) % 24)).padStart(2, "0");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const raw = (e.clientX - rect.left) / Math.max(1, rect.width);
    setPct(Math.min(1, Math.max(0, raw)));
  };

  return (
    <div className={styles.card} onPointerMove={handlePointerMove}>
      <div className={styles.top}>
        <div>
          <div className={styles.metaRow}>
            <span className={styles.timeBadge}>
              <Film size={14} aria-hidden="true" />
              <span>{`00:${mm}:${ss}:${ff}`}</span>
            </span>
            <span className="chip chip-sample">
              {locale === "fa" ? "شوریل نمونه" : "Sample Reel"}
            </span>
          </div>
          <h3 className={styles.title}>
            {locale === "fa"
              ? "سکانس ۰۱ — تایپوگرافی پویا و کات‌های ریتمیک فارسی"
              : "Scene 01 — Persian kinetic typography & rhythm cuts"}
          </h3>
          <p className={styles.desc}>
            {locale === "fa"
              ? "ریتم مستند، زیرنویس دوزبانه و موشن رابط کاربری. پلیر کامل با زیرنویس در صفحه شوریل."
              : "Documentary pacing, bilingual captions, and UI motion breakdowns. Full captioned player on /showreel."}
          </p>
        </div>

        <Link href={localePath(locale, "/showreel")} className="btn btn-primary">
          <Play size={14} aria-hidden="true" />
          <span>{locale === "fa" ? "مشاهده شوریل" : "Open showreel"}</span>
        </Link>
      </div>

      <div className={styles.timeline} aria-hidden="true">
        <div className={styles.track}>
          <div className={styles.fill} style={{ width: `${Math.round(pct * 100)}%` }} />
        </div>
        <div className={styles.ticks}>
          <span>00:00</span>
          <span>00:15</span>
          <span>00:30</span>
          <span>00:45</span>
        </div>
      </div>
    </div>
  );
}
