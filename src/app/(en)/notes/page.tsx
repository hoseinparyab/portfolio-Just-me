import { NotesListPage } from "@/components/pages/NotesListPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/notes",
  title: "Field Notes — Hosein Paryab",
  description:
    "Short sociological observations about how people scan, hesitate, and remember interfaces.",
});

export default function EnNotesPage() {
  return <NotesListPage locale="en" />;
}
