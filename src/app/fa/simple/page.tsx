import { SimplePage } from "@/components/pages/SimplePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/simple",
  title: "حسین پاریاب — خلاصه برنامه‌نویس بک‌اند",
  description:
    "خلاصه متنی برنامه‌نویس بک‌اند: PHP، Laravel، MySQL، پروژه‌ها، تحصیلات و راه‌های تماس.",
});

export default function FaSimplePage() {
  return <SimplePage locale="fa" />;
}
