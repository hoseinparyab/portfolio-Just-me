import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft } from "lucide-react";
import { getFieldNoteBySlug } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface NoteDetailPageProps {
  locale: Locale;
  slug: string;
}

export async function NoteDetailPage({ locale, slug }: NoteDetailPageProps) {
  const note = getFieldNoteBySlug(slug, locale);
  if (!note) notFound();

  const t = dictionary[locale];

  return (
    <article
      className="container section"
      style={{ maxWidth: "46rem", display: "grid", gap: "var(--space-4)" }}
    >
      <div>
        <Link href={localePath(locale, "/notes")} className="btn btn-secondary">
          <ArrowLeft size={16} className="rtl-flip" aria-hidden="true" />
          <span>{t.notes.backToNotes}</span>
        </Link>
      </div>

      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <div style={{ display: "flex", gap: "var(--space-2)", alignItems: "center" }}>
          <span className="timecode">{note.date}</span>
          {note.draft && <span className="chip chip-sample">{t.notes.sampleBadge}</span>}
        </div>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{note.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{note.summary}</p>
      </header>

      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <MDXRemote source={note.content} />
      </div>
    </article>
  );
}
