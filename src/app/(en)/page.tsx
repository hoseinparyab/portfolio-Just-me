import { HomePage } from "@/components/pages/HomePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/",
  title: "Hosein Paryab — UI/UX Designer & Front-End Developer",
  description:
    "Personal portfolio of Hosein Paryab: product interface design, React/Next.js front-end engineering, Persian RTL craft, and video editing.",
});

export default function EnHomePage() {
  return <HomePage locale="en" />;
}
