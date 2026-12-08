import { SimplePage } from "@/components/pages/SimplePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/simple",
  title: "Hosein Paryab — Plain Summary",
  description: "Fast, text-first portfolio summary for recruiters and hiring managers.",
});

export default function EnSimplePage() {
  return <SimplePage locale="en" />;
}
