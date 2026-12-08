import Link from "next/link";
import { getAllFieldNotes } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface NotesListPageProps {
  locale: Locale;
}

export function NotesListPage({ locale }: NotesListPageProps) {
  const t = dictionary[locale];
  const notes = getAllFieldNotes(locale);

  return (
    <div className="container section" style={{ maxWidth: "52rem", display: "grid", gap: "var(--space-4)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">FIELD NOTES</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.notes.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{t.notes.subtitle}</p>
      </header>

      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        {notes.map((note) => (
          <Link
            key={note.slug}
            href={localePath(locale, `/notes/${note.slug}`)}
            style={{
              display: "grid",
              gap: "var(--space-2)",
              padding: "var(--space-4)",
              backgroundColor: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius-card)",
              textDecoration: "none",
              color: "inherit",
              boxShadow: "var(--shadow-sm)",
            }}
          >
            <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
              <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-xs)", color: "var(--ink-muted)" }}>
                {note.date}
              </span>
              {note.draft && <span className="chip chip-sample">{t.notes.sampleBadge}</span>}
            </div>
            <h2 style={{ fontSize: "var(--text-lg)" }}>{note.title}</h2>
            <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-sm)" }}>{note.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
