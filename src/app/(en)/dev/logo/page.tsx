import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Wordmark } from "@/components/Wordmark";

export const metadata: Metadata = {
  title: "Wordmark Specimen (/dev/logo) — Hosein Paryab",
  robots: { index: false, follow: false },
};

const SIZES = ["1rem", "1.5rem", "2.5rem"] as const;
const VARIANTS = ["A", "B", "C"] as const;

const lightVars = {
  "--ink": "#1b1530",
  "--ink-muted": "#5b5475",
  "--brand": "#d70015",
} as CSSProperties;

const darkVars = {
  "--ink": "#ede8fa",
  "--ink-muted": "#a79fc4",
  "--brand": "#ff3b30",
} as CSSProperties;

export default function DevLogoPage() {
  return (
    <div
      className="container section"
      style={{ display: "grid", gap: "var(--space-5)" }}
    >
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">DEV SPECIMEN · /dev/logo</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>“the paryab” Wordmark</h1>
        <p style={{ color: "var(--ink-muted)" }}>
          Treatment A is the default. B and C are available through the{" "}
          <code>variant</code> prop. The Persian locale always uses the heavy
          Persian brand name.
        </p>
      </header>

      <div
        style={{
          display: "grid",
          gap: "var(--space-4)",
          gridTemplateColumns: "repeat(auto-fit, minmax(20rem, 1fr))",
        }}
      >
        <section
          style={{
            ...lightVars,
            padding: "var(--space-4)",
            borderRadius: "var(--radius-panel)",
            backgroundColor: "#fbf8ff",
            border: "1px solid rgba(27, 21, 48, 0.15)",
            display: "grid",
            gap: "var(--space-4)",
          }}
        >
          <h2 style={{ fontSize: "var(--text-base)", color: "#1b1530" }}>
            Light background
          </h2>

          {VARIANTS.map((variant) => (
            <div
              key={variant}
              style={{ display: "grid", gap: "0.6rem", justifyItems: "start" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "#5b5475",
                }}
              >
                VARIANT {variant}
              </span>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  gap: "var(--space-4)",
                }}
              >
                {SIZES.map((size) => (
                  <span key={size} style={{ fontSize: size }}>
                    <Wordmark variant={variant} locale="en" />
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div style={{ display: "grid", gap: "0.6rem", justifyItems: "start" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "#5b5475",
              }}
            >
              PERSIAN (FA)
            </span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                gap: "var(--space-4)",
              }}
            >
              {SIZES.map((size) => (
                <span key={size} style={{ fontSize: size }}>
                  <Wordmark locale="fa" />
                </span>
              ))}
            </div>
          </div>
        </section>

        <section
          style={{
            ...darkVars,
            padding: "var(--space-4)",
            borderRadius: "var(--radius-panel)",
            backgroundColor: "#14101f",
            border: "1px solid rgba(237, 232, 250, 0.18)",
            display: "grid",
            gap: "var(--space-4)",
          }}
        >
          <h2 style={{ fontSize: "var(--text-base)", color: "#ede8fa" }}>
            Dark background
          </h2>

          {VARIANTS.map((variant) => (
            <div
              key={variant}
              style={{ display: "grid", gap: "0.6rem", justifyItems: "start" }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "#a79fc4",
                }}
              >
                VARIANT {variant}
              </span>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "baseline",
                  gap: "var(--space-4)",
                }}
              >
                {SIZES.map((size) => (
                  <span key={size} style={{ fontSize: size }}>
                    <Wordmark variant={variant} locale="en" />
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div style={{ display: "grid", gap: "0.6rem", justifyItems: "start" }}>
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.72rem",
                color: "#a79fc4",
              }}
            >
              PERSIAN (FA)
            </span>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "baseline",
                gap: "var(--space-4)",
              }}
            >
              {SIZES.map((size) => (
                <span key={size} style={{ fontSize: size }}>
                  <Wordmark locale="fa" />
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>

      <section
        style={{
          padding: "var(--space-4)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-3)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>Favicon — lowercase “p”</h2>
        <p style={{ color: "var(--ink-muted)" }}>
          The wordmark is not legible at 16px, so the favicon is the lowercase
          “p” set in the wordmark style.
        </p>
        <div style={{ display: "flex", alignItems: "flex-end", gap: "var(--space-4)" }}>
          {[16, 32, 48].map((size) => (
            <div key={size} style={{ display: "grid", gap: "0.4rem", justifyItems: "center" }}>
              {/* Plain img is intentional: this is a static SVG favicon preview. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt={`Favicon at ${size}px`} width={size} height={size} />
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>
                {size}px
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
