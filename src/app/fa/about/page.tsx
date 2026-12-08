import { AboutPage } from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/about",
  title: "درباره من — حسین پاریاب",
  description: "معرفی، مهارت‌ها و وضعیت همکاری حسین پاریاب.",
});

export default function FaAboutPage() {
  return <AboutPage locale="fa" />;
}
