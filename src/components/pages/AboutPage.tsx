import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { TechIcon, type TechKey } from "@/components/TechIcon";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface AboutPageProps {
  locale: Locale;
}

export function AboutPage({ locale }: AboutPageProps) {
  const t = dictionary[locale];

  const skillGroups: {
    title: string;
    items: { tech: TechKey; label: string }[];
  }[] =
    locale === "fa"
      ? [
          {
            title: "بک‌اند",
            items: [
              { tech: "php", label: "PHP · شیءگرا و MVC" },
              { tech: "laravel", label: "Laravel" },
              { tech: "mysql", label: "MySQL" },
              { tech: "python", label: "Python" },
            ],
          },
          {
            title: "فرانت‌اند",
            items: [
              { tech: "html", label: "HTML5" },
              { tech: "css", label: "CSS3" },
              { tech: "js", label: "JavaScript" },
              { tech: "jquery", label: "jQuery" },
              { tech: "bootstrap", label: "Bootstrap" },
              { tech: "responsive", label: "چیدمان واکنش‌گرا" },
            ],
          },
          {
            title: "مهندسی",
            items: [
              { tech: "clean", label: "کدنویسی تمیز و قابل نگهداری" },
              { tech: "security", label: "توسعه امن" },
              { tech: "performance", label: "بهینه‌سازی عملکرد" },
              { tech: "scalability", label: "مقیاس‌پذیری" },
            ],
          },
        ]
      : [
          {
            title: "Back-End",
            items: [
              { tech: "php", label: "PHP (OOP & MVC)" },
              { tech: "laravel", label: "Laravel" },
              { tech: "mysql", label: "MySQL" },
              { tech: "python", label: "Python" },
            ],
          },
          {
            title: "Front-End",
            items: [
              { tech: "html", label: "HTML5" },
              { tech: "css", label: "CSS3" },
              { tech: "js", label: "JavaScript" },
              { tech: "jquery", label: "jQuery" },
              { tech: "bootstrap", label: "Bootstrap" },
              { tech: "responsive", label: "Responsive layouts" },
            ],
          },
          {
            title: "Engineering",
            items: [
              { tech: "clean", label: "Clean, maintainable code" },
              { tech: "security", label: "Security-focused development" },
              { tech: "performance", label: "Performance optimization" },
              { tech: "scalability", label: "Scalability" },
            ],
          },
        ];

  const experience =
    locale === "fa"
      ? {
          title: "برنامه‌نویس بک‌اند فریلنس",
          period: "بیش از ۶ سال",
          body:
            "ساخت و تحویل سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با Laravel، PHP و MySQL؛ همراه با پیاده‌سازی رابط‌های فرانت‌اند با HTML، CSS، JavaScript و Bootstrap. همچنین توسعه و انتشار دو محصول زنده: دسترسا و پرفکت آیکون.",
        }
      : {
          title: "Freelance Back-End Developer",
          period: "6+ years",
          body:
            "Built and delivered CMS platforms and online stores with Laravel, PHP and MySQL, plus the front-end layer in HTML, CSS, JavaScript and Bootstrap. Also independently built and shipped two live products: Dastresa and Perfect Icon.",
        };

  const courses =
    locale === "fa"
      ? [
          "مسترکلاس توسعه وب — آکادمی یادیفای",
          "دوره متخصص Laravel — آکادمی سون لرن",
          "دوره جامع Laravel — آکادمی تاپ لرن",
          "دوره جامع PHP — آکادمی تاپ لرن",
        ]
      : [
          "Web Development Masterclass — Yadify Academy",
          "Laravel Specialist — Sonlearn",
          "Comprehensive Laravel — Toplearn",
          "Comprehensive PHP — Toplearn",
        ];

  const products =
    locale === "fa"
      ? [
          {
            name: "دسترسا",
            href: "https://dastresa.ir/",
            body: "ابزار دسترس‌پذیری و مطالعهٔ وب برای افراد دارای معلولیت و سالمندان: حالت مطالعه، کنتراست بالا، تایپوگرافی قابل تنظیم و ناوبری کیبورد.",
          },
          {
            name: "پرفکت آیکون",
            href: "https://perfecticon.ir/",
            body: "کتابخانهٔ آیکون رایگان و متن‌باز برای طراحان و توسعه‌دهندگان ایرانی، با هزاران آیکون، جستجو و مستندات React/npm و Figma.",
          },
        ]
      : [
          {
            name: "Dastresa",
            href: "https://dastresa.ir/",
            body: "A web accessibility and reading tool for people with disabilities and older users: reading mode, high contrast, adjustable typography and keyboard navigation.",
          },
          {
            name: "Perfect Icon",
            href: "https://perfecticon.ir/",
            body: "A free, open-source icon library for Iranian designers and developers, with thousands of icons, search and React/npm and Figma docs.",
          },
        ];

  return (
    <div className="container section" style={{ maxWidth: "52rem", display: "grid", gap: "var(--space-5)" }}>
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <span className="timecode">ABOUT</span>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.about.title}</h1>
        <p style={{ fontSize: "var(--text-lg)", color: "var(--ink-muted)" }}>{t.about.intro}</p>
      </header>

      <section style={{ display: "grid", gap: "var(--space-3)" }}>
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.about.skillsTitle}</h2>
        <div
          style={{
            display: "grid",
            gap: "var(--space-3)",
            gridTemplateColumns: "repeat(auto-fit, minmax(15rem, 1fr))",
          }}
        >
          {skillGroups.map((group) => (
            <div
              key={group.title}
              style={{
                padding: "var(--space-3)",
                backgroundColor: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-card)",
                boxShadow: "var(--shadow-sm)",
                display: "grid",
                gap: "var(--space-2)",
              }}
            >
              <h3 style={{ fontSize: "var(--text-base)" }}>{group.title}</h3>
              <ul style={{ margin: 0, paddingInlineStart: 0, listStyle: "none", color: "var(--ink-muted)", fontSize: "var(--text-sm)", display: "grid", gap: "0.35rem" }}>
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    style={{ display: "flex", alignItems: "center", gap: "0.45rem" }}
                  >
                    <TechIcon tech={item.tech} size={15} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.experienceTitle}</h2>
        <p style={{ color: "var(--ink-muted)" }}>
          <strong style={{ color: "var(--ink)" }}>{experience.title}</strong>{" "}
          — {locale === "fa" ? "قائم‌شهر، مازندران" : "Qaem Shahr, Mazandaran"} ·{" "}
          {experience.period}
        </p>
        <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-sm)" }}>
          {experience.body}
        </p>
        <p style={{ color: "var(--ink-muted)", fontSize: "var(--text-sm)" }}>
          <strong style={{ color: "var(--ink)" }}>{t.home.teamNote}</strong>{" "}
          <a
            href={t.home.teamUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontWeight: 650, color: "var(--brand)" }}
          >
            {t.home.teamName} (najino.com)
          </a>
          {" · "}
          {locale === "fa" ? "۱۴۰۳ – اکنون" : "2024 – Present"}.
        </p>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.productsTitle}</h2>
        <ul style={{ margin: 0, paddingInlineStart: "1.2rem", color: "var(--ink-muted)", fontSize: "var(--text-sm)", display: "grid", gap: "0.55rem" }}>
          {products.map((product) => (
            <li key={product.name}>
              <a
                href={product.href}
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 650, color: "var(--brand)" }}
              >
                {product.name}
              </a>
              {" — "}
              {product.body}
            </li>
          ))}
        </ul>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-1)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.educationTitle}</h2>
        <p style={{ color: "var(--ink-muted)" }}>
          {locale === "fa"
            ? "کارشناسی مهندسی تکنولوژی نرم‌افزار کامپیوتر — دانشکده فنی امام محمد باقر، ساری (۱۳۹۸–۱۴۰۳) · معدل ۱۶ از ۲۰"
            : "B.Sc. in Computer Software Engineering Technology — Imam Mohammad Bagher Technical College, Sari (2019–2025) · GPA 16/20"}
        </p>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--surface)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-card)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.coursesTitle}</h2>
        <ul style={{ margin: 0, paddingInlineStart: "1.2rem", color: "var(--ink-muted)", fontSize: "var(--text-sm)", display: "grid", gap: "0.4rem" }}>
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <section
        style={{
          padding: "var(--space-4)",
          backgroundColor: "var(--brand-soft)",
          borderRadius: "var(--radius-panel)",
          display: "grid",
          gap: "var(--space-2)",
        }}
      >
        <h2 style={{ fontSize: "var(--text-xl)" }}>{t.about.availabilityTitle}</h2>
        <p>{t.about.availabilityBody}</p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-2)", marginBlockStart: "var(--space-2)" }}>
          <Link href={localePath(locale, "/contact")} className="btn btn-primary">
            <span>{t.hero.ctaContact}</span>
            <ArrowRight size={15} className="rtl-flip" aria-hidden="true" />
          </Link>
          <a
            href="/resume/Hoseinparyab.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
          >
            <Download size={15} aria-hidden="true" />
            <span>{t.home.resume}</span>
          </a>
        </div>
      </section>
    </div>
  );
}
