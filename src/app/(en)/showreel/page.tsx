import { ShowreelPage } from "@/components/pages/ShowreelPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/showreel",
  title: "Showreel — Hosein Paryab",
  description: "Video editing, motion graphics, and Persian subtitling reel.",
});

export default function EnShowreelPage() {
  return <ShowreelPage locale="en" />;
}
