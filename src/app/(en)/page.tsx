import { HomePage } from "@/components/pages/HomePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: "Hosein Paryab — Back-End Developer (Laravel / PHP / MySQL)",
  description:
    "Portfolio of Hosein Paryab, a back-end developer with 6 years of experience building CMS platforms and online stores with Laravel, PHP and MySQL.",
});

export default function EnHomePage() {
  return <HomePage locale="en" />;
}
