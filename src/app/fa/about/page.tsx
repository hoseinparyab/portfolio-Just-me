import { AboutPage } from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/about",
  title: "درباره من — حسین پاریاب",
  description:
    "پروفایل برنامه‌نویس بک‌اند: PHP، Laravel، MySQL، تحصیلات، دوره‌ها و وضعیت همکاری.",
});

export default function FaAboutPage() {
  return <AboutPage locale="fa" />;
}
