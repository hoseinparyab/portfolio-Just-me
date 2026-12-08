import { NoteDetailPage } from "@/components/pages/NoteDetailPage";
import { getAllFieldNotes, getFieldNoteBySlug } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllFieldNotes("en").map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getFieldNoteBySlug(slug, "en");
  return buildPageMetadata({
    locale: "en",
    path: `/notes/${slug}`,
    title: note ? `${note.title} — Hosein Paryab` : "Field Note — Hosein Paryab",
    description: note?.summary ?? "Field Note",
  });
}

export default async function EnNoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NoteDetailPage locale="en" slug={slug} />;
}
