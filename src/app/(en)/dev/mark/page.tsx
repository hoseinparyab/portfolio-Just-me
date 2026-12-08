import type { Metadata } from "next";
import { Mark } from "@/components/Mark";

export const metadata: Metadata = {
  title: "Mark Specimen (/dev/mark) — Hosein Paryab",
  robots: { index: false, follow: false },
};

const SIZES = [16, 32, 64, 128] as const;

export default function DevMarkPage() {
  return (
    <div className="container section" style={{ display: "grid", gap: "var(--space-5)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">DEV SPECIMEN · /dev/mark</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>
          Mirror Monogram (H | ح) — Size &amp; Contrast Check
        </h1>
        <p style={{ color: "var(--ink-muted)" }}>
          Provisional geometric draft (stroke 8 on 100×100 grid). Hover or click any mark to test squash &amp; stretch.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gap: "var(--space-4)",
          gridTemplateColumns: "repeat(auto-fit, minmax(18rem, 1fr))",
        }}
      >
        {/* Light surface */}
        <section
          style={{
            padding: "var(--space-4)",
            borderRadius: "var(--radius-panel)",
            backgroundColor: "#FBF8FF",
            color: "#1B1530",
            border: "1px solid rgba(27, 21, 48, 0.15)",
            display: "grid",
            gap: "var(--space-3)",
          }}
        >
          <h2 style={{ fontSize: "var(--text-base)", color: "#1B1530" }}>
            Light Theme (#FBF8FF / #1B1530 &amp; #6B3FD4)
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "var(--space-4)" }}>
            {SIZES.map((sz) => (
              <div key={sz} style={{ display: "grid", gap: "0.4rem", justifyItems: "center" }}>
                <Mark size={sz} locale="en" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
                  {sz}px
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", color: "#6B3FD4" }}>
            <Mark size={48} locale="en" />
            <Mark size={48} locale="fa" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
              en (H | ح) vs fa (ح | H)
            </span>
          </div>
        </section>

        {/* Dark surface */}
        <section
          style={{
            padding: "var(--space-4)",
            borderRadius: "var(--radius-panel)",
            backgroundColor: "#14101F",
            color: "#EDE8FA",
            border: "1px solid rgba(237, 232, 250, 0.18)",
            display: "grid",
            gap: "var(--space-3)",
          }}
        >
          <h2 style={{ fontSize: "var(--text-base)", color: "#EDE8FA" }}>
            Dark Theme (#14101F / #EDE8FA &amp; #A98BFF)
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-end", gap: "var(--space-4)" }}>
            {SIZES.map((sz) => (
              <div key={sz} style={{ display: "grid", gap: "0.4rem", justifyItems: "center" }}>
                <Mark size={sz} locale="en" />
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
                  {sz}px
                </span>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "var(--space-3)", color: "#A98BFF" }}>
            <Mark size={48} locale="en" />
            <Mark size={48} locale="fa" />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem" }}>
              en (H | ح) vs fa (ح | H)
            </span>
          </div>
        </section>
      </div>
    </div>
  );
}
