import { ReelCard } from "@/components/ReelCard";
import { dictionary, type Locale } from "@/lib/i18n";
import { SAMPLE_REEL_ITEMS } from "@/lib/reel-data";

interface ShowreelPageProps {
  locale: Locale;
}

export function ShowreelPage({ locale }: ShowreelPageProps) {
  const t = dictionary[locale];

  return (
    <div className="container section" style={{ display: "grid", gap: "var(--space-5)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">SHOWREEL · 24 FPS</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.showreel.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{t.showreel.subtitle}</p>
      </header>

      {/* Main Reel Player Placeholder (OPEN: swap with real video + VTT captions) */}
      <section
        aria-label={t.showreel.title}
        style={{
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-panel)",
          padding: "var(--space-4)",
          boxShadow: "var(--shadow-md)",
          display: "grid",
          gap: "var(--space-3)",
        }}
      >
        <div
          style={{
            aspectRatio: "16 / 9",
            borderRadius: "var(--radius-card)",
            background:
              "radial-gradient(28rem 18rem at 80% 0%, rgba(255,46,136,0.45), transparent 60%), radial-gradient(24rem 18rem at 0% 100%, rgba(138,162,255,0.4), transparent 60%), linear-gradient(135deg, #161b24 0%, #0f131a 60%, #241633 100%)",
            color: "#eef2f7",
            display: "grid",
            placeItems: "center",
            padding: "var(--space-4)",
            textAlign: "center",
          }}
        >
          <div style={{ display: "grid", gap: "var(--space-2)", justifyItems: "center" }}>
            <span className="chip chip-sample">Sample / Placeholder</span>
            <p style={{ fontWeight: 700, fontSize: "var(--text-lg)" }}>
              {locale === "fa"
                ? "پلیر شوریل اصلی (با پشتیبانی از زیرنویس VTT)"
                : "Main Showreel Player (with WebVTT captions)"}
            </p>
            <p style={{ fontSize: "var(--text-sm)", color: "rgba(255,255,255,0.8)" }}>
              {t.showreel.todoVideo}
            </p>
          </div>
        </div>
      </section>

      <section
        style={{
          display: "grid",
          gap: "var(--space-4)",
          gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))",
        }}
      >
        {SAMPLE_REEL_ITEMS.map((item) => (
          <ReelCard
            key={item.id}
            item={item}
            locale={locale}
            captionsLabel={t.showreel.captionsLabel}
          />
        ))}
      </section>
    </div>
  );
}
