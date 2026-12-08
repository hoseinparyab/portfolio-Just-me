"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, RefreshCw, Truck } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { playSound } from "@/lib/sound";
import styles from "./RtlDemo.module.css";

interface RtlDemoProps {
  locale: Locale;
  timecode: string;
  title: string;
  subtitle: string;
}

export function RtlDemo({ locale, timecode, title, subtitle }: RtlDemoProps) {
  const [demoDir, setDemoDir] = useState<"ltr" | "rtl">(
    locale === "fa" ? "rtl" : "ltr"
  );

  const isRtl = demoDir === "rtl";

  const toggleDir = () => {
    setDemoDir((prev) => (prev === "ltr" ? "rtl" : "ltr"));
    playSound("toggle");
  };

  return (
    <div className={styles.split}>
      <div className={styles.copy}>
        <span className="timecode">{timecode}</span>
        <h2 className={styles.title}>{title}</h2>
        <p className={styles.subtitle}>{subtitle}</p>
        <button type="button" className="btn btn-secondary" onClick={toggleDir}>
          <RefreshCw size={15} aria-hidden="true" />
          <span>
            {isRtl
              ? locale === "fa"
                ? "تغییر دمو به LTR (en)"
                : "Flip demo to LTR (en)"
              : locale === "fa"
              ? "تغییر دمو به RTL (fa)"
              : "Flip demo to RTL (fa)"}
          </span>
        </button>
      </div>

      <div className={styles.stage} dir={demoDir} lang={isRtl ? "fa" : "en"}>
        <div className={styles.stageHeader}>
          <span className={styles.stepLabel}>
            <span className={styles.stepDot} aria-hidden="true" />
            <span>{isRtl ? "پرداخت · مرحله ۲ از ۳" : "Checkout Step 2 of 3"}</span>
          </span>
          <span className={styles.dirBadge}>dir=&quot;{demoDir}&quot;</span>
        </div>

        <div className={styles.optionRow}>
          <div className={styles.optionLeft}>
            <span className={styles.optionIcon}>
              <Truck size={18} className={styles.flipIcon} aria-hidden="true" />
            </span>
            <div>
              <div className={styles.optionTitle}>
                {isRtl ? "پست پیشتاز" : "Express Courier"}
              </div>
              <div className={styles.optionSub}>
                {isRtl
                  ? "تحویل فردا · رهگیری زنده"
                  : "Arrives tomorrow · Tracked"}
              </div>
            </div>
          </div>
          <ArrowRight size={16} className={styles.flipIcon} aria-hidden="true" />
        </div>

        <div className={styles.stageFooter}>
          <button
            type="button"
            className={styles.backLink}
            onClick={() => playSound("cut")}
          >
            <ArrowLeft size={14} className={styles.flipIcon} aria-hidden="true" />
            <span>{isRtl ? "بازگشت به سبد" : "Back to cart"}</span>
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => playSound("pop")}
          >
            <span>{isRtl ? "ادامه" : "Continue"}</span>
            <ArrowRight size={15} className={styles.flipIcon} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
