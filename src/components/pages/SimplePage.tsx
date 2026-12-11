import Link from "next/link";
import { getAllCaseStudies } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";

interface SimplePageProps {
  locale: Locale;
}

export function SimplePage({ locale }: SimplePageProps) {
  const t = dictionary[locale];
  const caseStudies = getAllCaseStudies();

  const skills =
    locale === "fa"
      ? [
          "بک‌اند: PHP (شیءگرا و MVC)، Laravel، MySQL، Python",
          "فرانت‌اند: HTML5، CSS3، JavaScript، jQuery، Bootstrap",
          "مهندسی: کدنویسی تمیز، امنیت، بهینه‌سازی عملکرد، مقیاس‌پذیری",
          "سیستم‌ها: سیستم‌های مدیریت محتوا (CMS) و فروشگاه‌های آنلاین",
          "ابزارها: Git و GitHub، Laravel، مدیریت MySQL",
        ]
      : [
          "Back-End: PHP (OOP & MVC), Laravel, MySQL, Python",
          "Front-End: HTML5, CSS3, JavaScript, jQuery, Bootstrap",
          "Engineering: clean code, security, performance optimization, scalability",
          "Systems: content-management systems (CMS) and e-commerce platforms",
          "Tooling: Git & GitHub, Laravel, MySQL administration",
        ];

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

  const labels =
    locale === "fa"
      ? {
          email: "ایمیل",
          phone: "تلفن",
          location: "موقعیت",
          github: "گیت‌هاب",
          linkedin: "لینکدین",
          resume: "رزومه PDF",
        }
      : {
          email: "Email",
          phone: "Phone",
          location: "Location",
          github: "GitHub",
          linkedin: "LinkedIn",
          resume: "Resume PDF",
        };

  return (
    <article
      className="container section"
      style={{ maxWidth: "46rem", display: "grid", gap: "var(--space-4)" }}
    >
      <header style={{ display: "grid", gap: "var(--space-2)" }}>
        <p className="timecode">PLAIN SUMMARY</p>
        <h1 style={{ fontSize: "var(--text-2xl)" }}>{t.simple.title}</h1>
        <p style={{ color: "var(--ink-muted)" }}>{t.simple.subtitle}</p>
        <p>
          <Link href={localePath(locale, "/")}>{t.simple.backToFull}</Link>
        </p>
      </header>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>
          {locale === "fa" ? "نقش و تخصص" : "Role & Focus"}
        </h2>
        <p>{t.hero.headline}</p>
        <p>{t.about.availabilityBody}</p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.skillsTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.4rem" }}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.experienceTitle}</h2>
        <p>
          {locale === "fa"
            ? "برنامه‌نویس بک‌اند فریلنس — قائم‌شهر، مازندران · بیش از ۶ سال"
            : "Freelance Back-End Developer — Qaem Shahr, Mazandaran · 6+ years"}
        </p>
        <p style={{ color: "var(--ink-muted)" }}>
          {locale === "fa"
            ? "ساخت سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با Laravel، PHP و MySQL؛ توسعه و انتشار دو محصول زنده: دسترسا و پرفکت آیکون."
            : "Built CMS platforms and online stores with Laravel, PHP and MySQL; independently built and shipped two live products: Dastresa and Perfect Icon."}
        </p>
        <p style={{ color: "var(--ink-muted)" }}>
          <strong>{t.home.teamNote}</strong>{" "}
          <a href={t.home.teamUrl} target="_blank" rel="noopener noreferrer">
            {t.home.teamName} (najino.com)
          </a>
          {" · "}
          {locale === "fa" ? "۱۴۰۳ – اکنون" : "2024 – Present"}.
        </p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.educationTitle}</h2>
        <p>
          {locale === "fa"
            ? "کارشناسی مهندسی تکنولوژی نرم‌افزار کامپیوتر — دانشکده فنی امام محمد باقر، ساری (۱۳۹۸–۱۴۰۳) · معدل ۱۶ از ۲۰"
            : "B.Sc. in Computer Software Engineering Technology — Imam Mohammad Bagher Technical College, Sari (2019–2025) · GPA 16/20"}
        </p>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.about.coursesTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.4rem" }}>
          {courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.home.featuredTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.6rem" }}>
          {caseStudies.map((cs) => {
            const title = locale === "fa" && cs.titleFa ? cs.titleFa : cs.title;
            const summary =
              locale === "fa" && cs.summaryFa ? cs.summaryFa : cs.summary;
            return (
              <li key={cs.slug}>
                <Link href={localePath(locale, `/work/${cs.slug}`)}>
                  <strong>{title}</strong>
                </Link>{" "}
                ({t.work.kinds[cs.kind]}, {cs.year}) — {summary}
              </li>
            );
          })}
        </ul>
      </section>

      <section style={{ display: "grid", gap: "var(--space-2)" }}>
        <h2 style={{ fontSize: "var(--text-lg)" }}>{t.contact.directTitle}</h2>
        <ul style={{ paddingInlineStart: "1.25rem", margin: 0, display: "grid", gap: "0.4rem" }}>
          <li>
            {labels.email}:{" "}
            <a href="mailto:hoseinparyab1@gmail.com">hoseinparyab1@gmail.com</a>
          </li>
          <li>
            {labels.phone}: <a href="tel:+989022765604" dir="ltr">+98 902 276 5604</a>
          </li>
          <li>
            {labels.location}: {t.contact.locationValue}
          </li>
          <li>
            {labels.github}:{" "}
            <a href="https://github.com/hoseinparyab" target="_blank" rel="noopener noreferrer">
              github.com/hoseinparyab
            </a>
          </li>
          <li>
            {labels.linkedin}:{" "}
            <a href="https://www.linkedin.com/in/hosein-paryab" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/hosein-paryab
            </a>
          </li>
          <li>
            {labels.resume}:{" "}
            <a href="/resume/Hoseinparyab.pdf" target="_blank" rel="noopener noreferrer">
              Hoseinparyab.pdf
            </a>
          </li>
        </ul>
      </section>
    </article>
  );
}
