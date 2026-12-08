import { SimplePage } from "@/components/pages/SimplePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/simple",
  title: "حسین پاریاب — خلاصه متنی",
  description: "خلاصه سریع و متنی پورتفولیو برای استخدام‌کنندگان و مدیران فنی.",
});

export default function FaSimplePage() {
  return <SimplePage locale="fa" />;
}
