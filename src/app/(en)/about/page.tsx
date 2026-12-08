import { AboutPage } from "@/components/pages/AboutPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/about",
  title: "About — Hosein Paryab",
  description: "Bio, skills, and availability of Hosein Paryab.",
});

export default function EnAboutPage() {
  return <AboutPage locale="en" />;
}
