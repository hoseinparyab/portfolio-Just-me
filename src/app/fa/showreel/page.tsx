import { ShowreelPage } from "@/components/pages/ShowreelPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/showreel",
  title: "شوریل — حسین پاریاب",
  description: "تدوین ویدیو، موشن‌گرافیک و زیرنویس فارسی.",
});

export default function FaShowreelPage() {
  return <ShowreelPage locale="fa" />;
}
