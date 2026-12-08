import { ContactPage } from "@/components/pages/ContactPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/contact",
  title: "تماس — حسین پاریاب",
  description: "ارسال پیام برای پروژه‌های فریلنسری یا فرصت‌های شغلی UI/UX و فرانت‌اند.",
});

export default function FaContactPage() {
  return <ContactPage locale="fa" />;
}
