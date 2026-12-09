import type { ReactNode } from "react";
import { Figtree, Red_Hat_Mono, Vazirmatn } from "next/font/google";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { Playhead } from "./Playhead";
import { Preloader } from "./Preloader";
import { dictionary, type Locale } from "@/lib/i18n";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const redHatMono = Red_Hat_Mono({
  subsets: ["latin"],
  variable: "--font-red-hat-mono",
  display: "swap",
});

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem("hp-theme");
    var system = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
    var theme = (saved === "light" || saved === "dark") ? saved : system;
    document.documentElement.dataset.theme = theme;
  } catch (e) {}
})();
`;

interface RootShellProps {
  locale: Locale;
  children: ReactNode;
}

export function RootShell({ locale, children }: RootShellProps) {
  const dir = locale === "fa" ? "rtl" : "ltr";
  const t = dictionary[locale];
  const fontVars = `${figtree.variable} ${vazirmatn.variable} ${redHatMono.variable}`;

  return (
    <html lang={locale} dir={dir} className={fontVars} suppressHydrationWarning>
      <head>
        <meta name="darkreader-lock" />
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <noscript
          dangerouslySetInnerHTML={{
            __html:
              "<style>.reveal{opacity:1!important;transform:none!important}.preloader-root{display:none!important}</style>",
          }}
        />
      </head>
      <body suppressHydrationWarning>
        <Preloader />
        <a href="#main-content" className="skip-link">
          {t.skipToContent}
        </a>
        <Playhead />
        <Header locale={locale} />
        <main id="main-content">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
