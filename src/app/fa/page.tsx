import { HomePage } from "@/components/pages/HomePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/",
  title: "حسین پاریاب — برنامه‌نویس بک‌اند (Laravel / PHP / MySQL)",
  description:
    "پورتفولیوی حسین پاریاب، برنامه‌نویس بک‌اند با ۶ سال تجربه در ساخت سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با Laravel، PHP و MySQL.",
});

export default function FaHomePage() {
  return <HomePage locale="fa" />;
}
