import { SimplePage } from "@/components/pages/SimplePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/simple",
  title: "Hosein Paryab — Back-End Developer Summary",
  description:
    "Text-first back-end developer summary: PHP, Laravel, MySQL, projects, education and contact details.",
});

export default function EnSimplePage() {
  return <SimplePage locale="en" />;
}
