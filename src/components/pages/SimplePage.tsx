import Link from "next/link";
import { getAllCaseStudies, getAllFieldNotes } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface SimplePageProps {
  locale: Locale;
}

export function SimplePage({ locale }: SimplePageProps) {
  const t = dictionary[locale];
  const caseStudies = getAllCaseStudies();
  const notes = getAllFieldNotes(locale);

  return (
    <article
      className="container section"
      style={{ maxWidth: "46rem", display: "grid", gap: "var(--space-4)" }}
    >
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <p className="timecode">PLAIN SUMMARY</p>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.simple.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{t.simple.subtitle}</p>
        <p>
          <Link href={localePath(locale, "/")}>{t.simple.backToFull}</Link>
        </p>
      </header>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>
          {locale === "fa" ? "نقش و تخصص" : "Role & Focus"}
        </h2>
        <p>{t.hero.headline}</p>
        <p>{t.about.availabilityBody}</p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.skillsTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.4rem" }}>
          <li>UI/UX Design: Product interfaces, Figma component systems, user flows</li>
          <li>Front-End: React, Next.js (App Router), TypeScript, CSS logical properties, Persian RTL, HTML5/CSS3/Bootstrap</li>
          <li>Back-End &amp; Full-Stack Background (6 yrs): PHP, Laravel, MySQL, Python, CMS &amp; e-commerce systems</li>
          <li>Accessibility &amp; Performance: WCAG 2.2 AA, keyboard navigation, semantic HTML</li>
          <li>Video &amp; Motion: Video editing, motion graphics, Persian subtitling</li>
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>
          {locale === "fa" ? "تحصیلات" : "Education"}
        </h2>
        <p>
          {locale === "fa"
            ? "کارشناسی مهندسی تکنولوژی نرم‌افزار کامپیوتر — دانشکده فنی امام محمد باقر، ساری (۱۳۹۸–۱۴۰۳)"
            : "B.Sc. in Computer Software Engineering Technology — Imam Mohammad Bagher Technical College, Sari (2019–2025)"}
        </p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.home.featuredTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.6rem" }}>
          {caseStudies.map((cs) => {
            const title = locale === "fa" && cs.titleFa ? cs.titleFa : cs.title;
            const summary =
              locale === "fa" && cs.summaryFa ? cs.summaryFa : cs.summary;
            return (
              <li key={cs.slug}>
                <Link href={localePath(locale, `/work/${cs.slug}`)}>
                  <strong>{title}</strong>
                </Link>{" "}
                ({t.work.kinds[cs.kind]}, {cs.year}) — {summary}
              </li>
            );
          })}
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.notes.title}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.5rem" }}>
          {notes.map((n) => (
            <li key={n.slug}>
              <Link href={localePath(locale, `/notes/${n.slug}`)}>{n.title}</Link>{" "}
              <span style={{ color: "var(--ink-muted)", fontSize: "var(--text-xs)" }}>
                ({n.date})
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.contact.directTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.4rem" }}>
          <li>
            Email:{" "}
            <a href="mailto:hoseinparyab1@gmail.com">hoseinparyab1@gmail.com</a>
          </li>
          <li>
            GitHub:{" "}
            <a href="https://github.com/hoseinparyab" target="_blank" rel="noopener noreferrer">
              github.com/hoseinparyab
            </a>
          </li>
          <li>
            LinkedIn:{" "}
            <a href="https://www.linkedin.com/in/hosein-paryab" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/hosein-paryab
            </a>
          </li>
          <li>
            Resume PDF:{" "}
            <a href="/resume/Hoseinparyab.pdf" target="_blank" rel="noopener noreferrer">
              Hoseinparyab.pdf
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
