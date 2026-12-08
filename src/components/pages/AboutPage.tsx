import Link from "next/link";
import { HoopoeBadge } from "@/components/HoopoeBadge";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface AboutPageProps {
  locale: Locale;
}

export function AboutPage({ locale }: AboutPageProps) {
  const t = dictionary[locale];

  const skillGroups =
    locale === "fa"
      ? [
          {
            title: "طراحی رابط و تجربه کاربری",
            items: ["طراحی محصول و وایرفریم", "سیستم‌های طراحی در Figma", "معماری اطلاعات و تست کاربردپذیری"],
          },
          {
            title: "توسعه وب و بک‌اند (۶ سال تجربه)",
            items: ["React و Next.js (App Router) و TypeScript", "CSS منطقی و رابط‌های دوزبانه RTL/LTR", "PHP، Laravel، MySQL و Python (فروشگاه و CMS)"],
          },
          {
            title: "ویدیو و جامعه‌شناسی",
            items: ["تدوین ریتمیک و موشن‌گرافیک", "زیرنویس فارسی و داستان‌گویی", "مشاهده میدانی رفتار واقعی کاربران"],
          },
        ]
      : [
          {
            title: "UI/UX & Product Design",
            items: ["Product flows & wireframing", "Figma token & component systems", "Usability observation & plain-language UX"],
          },
          {
            title: "Web Engineering (6 Years)",
            items: ["React, Next.js (App Router) & TypeScript", "CSS logical properties & Persian RTL craft", "PHP, Laravel, MySQL & Python (CMS & e-commerce)"],
          },
          {
            title: "Video & Sociology",
            items: ["Video editing & motion graphics", "Persian subtitling & pacing", "Qualitative user observation"],
          },
        ];

  return (
    <div className="container section" style={{ maxWidth: "52rem", display: "grid", gap: "var(--space-5)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">ABOUT</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.about.title}</h1>
        <p style={{ fontSize: "var(--text-lg)", color: "var(--ink-muted)" }}>{t.about.intro}</p>
      </header>

      <section style={{ display: "grid", gap: "var(--space-3)" }}>
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.about.skillsTitle}</h2>
        <div
          style={{
            display: "grid",
            gap: "var(--space-3)",
            gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
          }}
        >
          {skillGroups.map((group) => (
            <div
              key={group.title}
              style={{
                padding: "var(--space-3)",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-sm)",
                display: "grid",
                gap: "var(--space-2)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-base)" }}>{group.title}</h3>
              <ul style={{ margin: 0, paddingInlineStart: "1.2rem", color: "var(--ink-muted)", fontSize: "var(--text-sm)", display: "grid", gap: "0.35rem" }}>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-1)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>
          {locale === "fa" ? "تحصیلات" : "Education"}
        </h2>
        <p style={{ color: "var(--ink-muted)" }}>
          {locale === "fa"
            ? "کارشناسی مهندسی تکنولوژی نرم‌افزار کامپیوتر — دانشکده فنی امام محمد باقر، ساری (۱۳۹۸–۱۴۰۳)"
            : "B.Sc. in Computer Software Engineering Technology — Imam Mohammad Bagher Technical College, Sari (2019–2025)"}
        </p>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--brand-soft)",
          borderRadius: "var(--radius-panel)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.about.availabilityTitle}</h2>
        <p>{t.about.availabilityBody}</p>
        <div style={{ marginBlockStart: "var(--space-2)" }}>
          <Link href={localePath(locale, "/contact")} className="btn btn-primary">
            {t.hero.ctaContact}
          </Link>
        </div>
      </section>

      <section
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-2)",
          padding: "var(--space-2) var(--space-3)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-button)",
          fontSize: "var(--text-xs)",
          color: "var(--ink-muted)",
          maxWidth: "fit-content",
        }}
      >
        <HoopoeBadge />
        <span>
          <strong>{t.home.teamLabel}:</strong> {t.home.teamNote}
        </span>
      </section>
    </div>
  );
}
