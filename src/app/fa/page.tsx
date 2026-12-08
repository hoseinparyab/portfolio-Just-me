import { HomePage } from "@/components/pages/HomePage";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  locale: "fa",
  path: "/",
  title: "حسین پاریاب — طراح UI/UX و توسعه‌دهنده فرانت‌اند",
  description:
    "پورتفولیوی شخصی حسین پاریاب: طراحی رابط کاربری محصول، توسعه فرانت‌اند با React و Next.js، رابط‌های راست‌به‌چپ فارسی و تدوین ویدیو.",
});

export default function FaHomePage() {
  return <HomePage locale="fa" />;
}
