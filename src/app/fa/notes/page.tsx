import { NotesListPage } from "@/components/pages/NotesListPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/notes",
  title: "یادداشت‌های میدانی — حسین پاریاب",
  description:
    "مشاهدات کوتاه جامعه‌شناختی درباره نحوه اسکن کردن و استفاده واقعی آدم‌ها از رابط‌های کاربری.",
});

export default function FaNotesPage() {
  return <NotesListPage locale="fa" />;
}
