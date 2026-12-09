import { AboutPage } from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: "About — Hosein Paryab",
  description:
    "Back-end developer profile: PHP, Laravel, MySQL, education, courses, and availability.",
});

export default function EnAboutPage() {
  return <AboutPage locale="en" />;
}
