import { ContactPage } from "@/components/pages/ContactPage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "en",
  path: "/contact",
  title: "Contact — Hosein Paryab",
  description:
    "Get in touch for freelance Laravel/PHP back-end work or hiring.",
});

export default function EnContactPage() {
  return <ContactPage locale="en" />;
}
