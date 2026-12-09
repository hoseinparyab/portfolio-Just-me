import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Code2, ExternalLink, Figma } from "lucide-react";
import { bodyForLocale, getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface CaseStudyPageProps {
  locale: Locale;
  slug: string;
}

export async function CaseStudyPage({ locale, slug }: CaseStudyPageProps) {
  const cs = getCaseStudyBySlug(slug);
  if (!cs) notFound();

  const all = getAllCaseStudies();
  const idx = all.findIndex((item) => item.slug === slug);
  const prevCs = idx > 0 ? all[idx - 1] : null;
  const nextCs = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  const t = dictionary[locale];
  const title = locale === "fa" && cs.titleFa ? cs.titleFa : cs.title;
  const role = locale === "fa" && cs.roleFa ? cs.roleFa : cs.role;
  const summary = locale === "fa" && cs.summaryFa ? cs.summaryFa : cs.summary;
  const problem = locale === "fa" && cs.problemFa ? cs.problemFa : cs.problem;
  const result = locale === "fa" && cs.resultFa ? cs.resultFa : cs.result;
  const whoUsesIt =
    locale === "fa" && cs.whoUsesItFa ? cs.whoUsesItFa : cs.whoUsesIt;

  return (
    <article
      className="container section"
      style={{ maxWidth: "50rem", display: "grid", gap: "var(--space-5)" }}
    >
      <div>
        <Link
          href={localePath(locale, "/#work")}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.4rem",
            fontSize: "var(--text-sm)",
            color: "var(--ink-muted)",
            textDecoration: "none",
          }}
        >
          <ArrowLeft size={15} className="rtl-flip" aria-hidden="true" />
          <span>{locale === "fa" ? "همه مطالعات موردی" : "All case studies"}</span>
        </Link>
      </div>

      <header style={{ display: "grid", gap: "var(--space-3)" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-2)",
            alignItems: "center",
          }}
        >
          <span className="timecode">
            00:00:00 — CASE STUDY · {t.work.kinds[cs.kind].toUpperCase()}
          </span>
          {cs.draft && <span className="chip chip-sample">{t.work.sampleBadge}</span>}
        </div>
        <h1 style={{ fontSize: "var(--text-3xl)" }}>{title}</h1>
        <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-lg)" }}>
          {summary}
        </p>

        {cs.links && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)" }}>
            {cs.links.demo && (
              <a href={cs.links.demo} className="btn btn-primary">
                <ExternalLink size={14} aria-hidden="true" />
                <span>{t.work.links.demo}</span>
              </a>
            )}
            {cs.links.figma && (
              <a href={cs.links.figma} className="btn btn-secondary">
                <Figma size={14} aria-hidden="true" />
                <span>{t.work.links.figma}</span>
              </a>
            )}
            {cs.links.repo && (
              <a
                href={cs.links.repo}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.4rem",
                  paddingInline: "0.75rem",
                  fontSize: "var(--text-sm)",
                  color: "var(--ink-muted)",
                  textDecoration: "none",
                }}
              >
                <Code2 size={14} aria-hidden="true" />
                <span>{t.work.links.repo}</span>
              </a>
            )}
          </div>
        )}
      </header>

      {/* 4-column metadata grid */}
      <section
        aria-label="Project metadata"
        style={{
          display: "grid",
          gap: "var(--space-2)",
          gridTemplateColumns: "repeat(auto-fit, minmax(10rem, 1fr))",
        }}
      >
        {[
          { label: locale === "fa" ? "نقش" : "ROLE", value: role },
          { label: locale === "fa" ? "سال" : "YEAR", value: String(cs.year) },
          { label: locale === "fa" ? "نوع" : "TYPE", value: t.work.kinds[cs.kind] },
          {
            label: locale === "fa" ? "وضعیت" : "STATUS",
            value: cs.draft ? t.work.sampleBadge : t.work.published,
          },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: "var(--space-3)",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-button)",
              boxShadow: "var(--shadow-sm)",
              display: "grid",
              gap: "0.25rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.7rem",
                color: "var(--ink-muted)",
                letterSpacing: "0.05em",
              }}
            >
              {item.label}
            </span>
            <span style={{ fontWeight: 600, fontSize: "var(--text-sm)" }}>
              {item.value}
            </span>
          </div>
        ))}
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">00:01:05 — PROBLEM</span>
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.work.problem}</h2>
        <p style={{ color: "var(--ink-muted)" }}>{problem}</p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="timecode">00:02:10 — PROCESS</span>
        <MDXRemote source={bodyForLocale(cs.content, locale)} />
      </section>

      <aside
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface-elevated)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "0.4rem",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.75rem",
            color: "var(--ink-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {t.work.whoUsesIt}
        </span>
        <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-sm)" }}>
          {whoUsesIt}
        </p>
      </aside>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">00:05:15 — RESULT</span>
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.work.result}</h2>
        <p style={{ color: "var(--ink-muted)" }}>{result}</p>
      </section>

      {(prevCs || nextCs) && (
        <nav
          aria-label="Case study pagination"
          style={{
            display: "grid",
            gap: "var(--space-3)",
            gridTemplateColumns: "repeat(auto-fit, minmax(14rem, 1fr))",
            paddingBlockStart: "var(--space-4)",
            borderBlockStart: "1px solid var(--border)",
          }}
        >
          {prevCs ? (
            <Link
              href={localePath(locale, `/work/${prevCs.slug}`)}
              style={{
                padding: "var(--space-3)",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-button)",
                textDecoration: "none",
                color: "inherit",
                display: "grid",
                gap: "0.25rem",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--ink-muted)",
                }}
              >
                {locale === "fa" ? "مطالعه موردی قبلی" : "PREVIOUS CASE STUDY"}
              </span>
              <span style={{ fontWeight: 650, fontSize: "var(--text-sm)" }}>
                {locale === "fa" && prevCs.titleFa ? prevCs.titleFa : prevCs.title}
              </span>
            </Link>
          ) : (
            <div />
          )}

          {nextCs && (
            <Link
              href={localePath(locale, `/work/${nextCs.slug}`)}
              style={{
                padding: "var(--space-3)",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-button)",
                textDecoration: "none",
                color: "inherit",
                display: "grid",
                gap: "0.25rem",
                textAlign: "end",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.7rem",
                  color: "var(--ink-muted)",
                }}
              >
                {locale === "fa" ? "مطالعه موردی بعدی" : "NEXT CASE STUDY"}
              </span>
              <span style={{ fontWeight: 650, fontSize: "var(--text-sm)" }}>
                {locale === "fa" && nextCs.titleFa ? nextCs.titleFa : nextCs.title}
              </span>
            </Link>
          )}
        </nav>
      )}
    </article>
  );
}
