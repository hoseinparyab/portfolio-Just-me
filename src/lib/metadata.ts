import type { Metadata } from "next";
import { localePath, type Locale } from "./i18n";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://TODO-domain.example";

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
}: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
}): Metadata {
  const enUrl = `${SITE_URL}${localePath("en", path)}`;
  const faUrl = `${SITE_URL}${localePath("fa", path)}`;
  const canonical = locale === "fa" ? faUrl : enUrl;

  return {
    title,
    description,
    metadataBase: new URL(SITE_URL),
    alternates: {
      canonical,
      languages: {
        en: enUrl,
        fa: faUrl,
      },
    },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: locale === "fa" ? "حسین پاریاب" : "Hosein Paryab",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      type: "website",
    },
  };
}
