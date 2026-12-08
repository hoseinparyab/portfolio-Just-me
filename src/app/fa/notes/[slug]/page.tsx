import { NoteDetailPage } from "@/components/pages/NoteDetailPage";
import { getAllFieldNotes, getFieldNoteBySlug } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllFieldNotes("fa").map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getFieldNoteBySlug(slug, "fa");
  return buildPageMetadata({
    locale: "fa",
    path: `/notes/${slug}`,
    title: note ? `${note.title} — حسین پاریاب` : "یادداشت میدانی — حسین پاریاب",
    description: note?.summary ?? "یادداشت میدانی",
  });
}

export default async function FaNoteDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <NoteDetailPage locale="fa" slug={slug} />;
}
