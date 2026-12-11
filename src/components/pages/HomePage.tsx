import Link from "next/link";
import { ArrowRight, Mail } from "lucide-react";
import { Boop } from "@/components/Boop";
import { Monogram } from "@/components/Monogram";
import { CodeWindow } from "@/components/CodeWindow";
import { Reveal } from "@/components/Reveal";
import { TechIcon, type TechKey } from "@/components/TechIcon";
import { getAllCaseStudies } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";
import styles from "./HomePage.module.css";

interface HomePageProps {
  locale: Locale;
}

function CodeGlyph({
  symbol,
  size = 18,
}: {
  symbol: string;
  size?: number;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        fontFamily: "var(--font-mono)",
        fontSize: `${size}px`,
        fontWeight: 700,
        lineHeight: 1,
        letterSpacing: "-0.04em",
        userSelect: "none",
        direction: "ltr",
        display: "inline-block",
      }}
    >
      {symbol}
    </span>
  );
}

export function HomePage({ locale }: HomePageProps) {
  const t = dictionary[locale];
  const caseStudies = getAllCaseStudies();

  const stackGroups: {
    title: string;
    items: { tech: TechKey; label: string }[];
  }[] = [
    {
      title: locale === "fa" ? "بک‌اند" : "Back-End",
      items: [
        { tech: "php", label: "PHP" },
        { tech: "laravel", label: "Laravel" },
        { tech: "mysql", label: "MySQL" },
        { tech: "python", label: "Python" },
      ],
    },
    {
      title: locale === "fa" ? "فرانت‌اند" : "Front-End",
      items: [
        { tech: "html", label: "HTML5" },
        { tech: "css", label: "CSS3" },
        { tech: "js", label: "JavaScript" },
        { tech: "jquery", label: "jQuery" },
        { tech: "bootstrap", label: "Bootstrap" },
        { tech: "responsive", label: locale === "fa" ? "واکنش‌گرا" : "Responsive" },
      ],
    },
    {
      title: locale === "fa" ? "مهندسی" : "Engineering",
      items: [
        { tech: "clean", label: locale === "fa" ? "کدنویسی تمیز" : "Clean code" },
        { tech: "security", label: locale === "fa" ? "امنیت" : "Security" },
        {
          tech: "performance",
          label: locale === "fa" ? "بهینه‌سازی عملکرد" : "Performance",
        },
        {
          tech: "scalability",
          label: locale === "fa" ? "مقیاس‌پذیری" : "Scalability",
        },
      ],
    },
  ];

  const experienceItems =
    locale === "fa"
      ? [
          {
            title: "هم‌بنیان‌گذار و توسعه‌دهنده بک‌اند",
            org: "تیم ناجینو · قائم‌شهر، مازندران",
            period: "۱۴۰۳ – اکنون",
            description:
              "هم‌بنیان‌گذاری استودیوی نرم‌افزاری ناجینو، توسعه بک‌اند و مدیریت پروژه‌های تیمی در حوزه توسعه وب و طراحی UI/UX.",
          },
          {
            title: "برنامه‌نویس بک‌اند فریلنس",
            org: "خوداشتغال · قائم‌شهر، مازندران",
            period: "بیش از ۶ سال",
            description:
              "ساخت سیستم‌های مدیریت محتوا و فروشگاه‌های آنلاین با Laravel، PHP و MySQL برای کارفرمایان.",
          },
          {
            title: "کارشناسی مهندسی تکنولوژی نرم‌افزار",
            org: "دانشکده فنی امام محمد باقر، ساری",
            period: "۱۳۹۸ – ۱۴۰۳",
            description:
              "معدل ۱۶ از ۲۰. پایه‌های مهندسی نرم‌افزار با تمرکز بر توسعه وب.",
          },
          {
            title: "دوره‌های تخصصی",
            org: "آکادمی یادیفای · سون لرن · تاپ لرن",
            period: "دوره‌های تکمیلی",
            description:
              "مسترکلاس توسعه وب، دوره متخصص Laravel و دوره جامع Laravel و PHP.",
          },
        ]
      : [
          {
            title: "Co-founder & Back-End Developer",
            org: "Najino Team · Qaem Shahr, Mazandaran",
            period: "2024 – Present",
            description:
              "Co-founded the Najino software studio, handle back-end development and manage team projects across web development and UI/UX.",
          },
          {
            title: "Freelance Back-End Developer",
            org: "Self-employed · Qaem Shahr, Mazandaran",
            period: "6+ years",
            description:
              "Built CMS platforms and online stores with Laravel, PHP and MySQL for freelance clients.",
          },
          {
            title: "B.Sc. Software Engineering Technology",
            org: "Imam Mohammad Bagher Technical College, Sari",
            period: "2019 – 2025",
            description:
              "GPA 16/20. Software engineering foundations with a focus on web development.",
          },
          {
            title: "Selected Courses",
            org: "Yadify Academy · Sonlearn · Toplearn",
            period: "Continued training",
            description:
              "Web development masterclass, Laravel specialist, and comprehensive Laravel & PHP courses.",
          },
        ];

  return (
    <>
      {/* 1. Hero — playful greeting, floating code window, squishy monogram */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroDecor} aria-hidden="true">
          <CodeWindow className={styles.codeScene} />
          <span className={`${styles.sparkle} ${styles.sparkleA}`}>
            <CodeGlyph symbol="{ }" size={20} />
          </span>
          <span className={`${styles.sparkle} ${styles.sparkleB}`}>
            <CodeGlyph symbol="</>" size={16} />
          </span>
          <span className={`${styles.sparkle} ${styles.sparkleC}`}>
            <CodeGlyph symbol="=>" size={15} />
          </span>
        </div>

        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.greeting}>
              <span className={styles.wave} role="img" aria-label="wave">
                👋
              </span>
              <span>{t.hero.greeting}</span>
            </p>

            <h1 className={styles.headline}>
              {locale === "fa" ? (
                <>
                  بک‌اند{" "}
                  <span className="gradient-text">
                    سریع، امن و مقیاس‌پذیر
                  </span>{" "}
                  برای وب می‌سازم.
                </>
              ) : (
                <>
                  I build{" "}
                  <span className="gradient-text">fast, secure back ends</span>{" "}
                  for the web.
                </>
              )}
            </h1>

            <p className={styles.subline}>{t.hero.headline}</p>

            <div className={styles.ctaRow}>
              <Link href="#work" className="btn btn-primary">
                <span>{t.hero.ctaWork}</span>
                <ArrowRight size={15} className="rtl-flip" aria-hidden="true" />
              </Link>
              <Link
                href={localePath(locale, "/contact")}
                className="btn btn-secondary"
              >
                {t.hero.ctaContact}
              </Link>
            </div>

            <p className={styles.availability}>
              <span className={styles.pulse} aria-hidden="true" />
              {t.hero.availability}
            </p>
          </div>

          <aside
            className={styles.avatarWrap}
            aria-label={locale === "fa" ? "حسین پاریاب" : "Hosein Paryab"}
          >
            <span className={`${styles.orbit} ${styles.orbitOne}`} aria-hidden="true" />
            <span className={`${styles.orbit} ${styles.orbitTwo}`} aria-hidden="true" />
            <div className={styles.avatarCard}>
              <div className={styles.avatarInner}>
                <Boop rotation={-2} scale={1.04} y={-2} timing={320}>
                  <Monogram size={112} className={styles.heroMonogram} />
                </Boop>
              </div>
            </div>
            <span className={styles.avatarCaption}>
              {locale === "fa"
                ? "حسین پاریاب · برای کشش کلیک کنید"
                : "Hosein Paryab · click to squish"}
            </span>
          </aside>
        </div>
      </section>

      {/* 2. Featured Case Studies */}
      <section id="work" className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className="timecode">{t.home.timecodeWork} — FEATURED WORK</span>
            <h2 className={styles.sectionTitle}>{t.home.featuredTitle}</h2>
            <p className={styles.sectionSubtitle}>{t.home.featuredSubtitle}</p>
          </div>
        </Reveal>

        <div className={styles.workGrid}>
          {caseStudies.map((cs, index) => {
            const title = locale === "fa" && cs.titleFa ? cs.titleFa : cs.title;
            const summary =
              locale === "fa" && cs.summaryFa ? cs.summaryFa : cs.summary;
            const whoUsesIt =
              locale === "fa" && cs.whoUsesItFa ? cs.whoUsesItFa : cs.whoUsesIt;

            return (
              <Reveal
                key={cs.slug}
                delay={index * 90}
                className={styles.revealCard}
              >
                <Link
                  href={localePath(locale, `/work/${cs.slug}`)}
                  className={styles.workCard}
                >
                  <div className={styles.workMeta}>
                    <span className={styles.workKind}>
                      {t.work.kinds[cs.kind]}
                    </span>
                    {cs.draft && (
                      <span className="chip chip-sample">{t.work.sampleBadge}</span>
                    )}
                  </div>

                  <h3 className={styles.workTitle}>{title}</h3>
                  <p className={styles.workSummary}>{summary}</p>

                  <div className={styles.workWhoBox}>
                    <span className={styles.workWhoLabel}>{t.work.whoUsesIt}</span>
                    <span>{whoUsesIt}</span>
                  </div>

                  <div className={styles.workFooter}>
                    <span>
                      {locale === "fa"
                        ? "مشاهده مطالعه موردی"
                        : "Read case study"}
                    </span>
                    <span className={styles.workArrow}>
                      <ArrowRight
                        size={15}
                        className="rtl-flip"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 3. Tech stack */}
      <section id="stack" className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className="timecode">{t.home.timecodeStack} — STACK</span>
            <h2 className={styles.sectionTitle}>{t.home.stackTitle}</h2>
            <p className={styles.sectionSubtitle}>{t.home.stackSubtitle}</p>
          </div>
        </Reveal>

        <div className={styles.stackGrid}>
          {stackGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 80}>
              <div className={styles.stackCard}>
                <span className={styles.stackLabel}>{group.title}</span>
                <div className={styles.stackChips}>
                  {group.items.map((item) => (
                    <span key={item.label} className={styles.stackChip}>
                      <TechIcon tech={item.tech} />
                      {item.label}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. Experience & education */}
      <section id="experience" className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className="timecode">
              {t.home.timecodeExperience} — EXPERIENCE
            </span>
            <h2 className={styles.sectionTitle}>{t.home.experienceTitle}</h2>
            <p className={styles.sectionSubtitle}>
              {t.home.experienceSubtitle}
            </p>
          </div>
        </Reveal>

        <div className={styles.timeline}>
          {experienceItems.map((item, index) => (
            <Reveal key={item.title} delay={index * 80}>
              <div className={styles.timelineItem}>
                <span className={styles.timelineDot} aria-hidden="true" />
                <div className={styles.timelineBody}>
                  <div className={styles.timelineTop}>
                    <h3 className={styles.timelineTitle}>{item.title}</h3>
                    <span className={styles.timelinePeriod}>{item.period}</span>
                  </div>
                  <p className={styles.timelineOrg}>{item.org}</p>
                  <p className={styles.timelineDesc}>{item.description}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 5. About + quick facts */}
      <section id="about" className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.aboutSplit}>
            <div className={styles.aboutMain}>
              <span className="timecode">{t.home.timecodeAbout} — ABOUT</span>
              <h2 className={styles.sectionTitle}>{t.home.aboutTitle}</h2>
              <p className={styles.aboutBody}>{t.home.aboutBody}</p>
              <Link
                href={localePath(locale, "/about")}
                className={styles.textLink}
              >
                <span>{t.home.aboutCta}</span>
                <ArrowRight size={15} className="rtl-flip" aria-hidden="true" />
              </Link>
            </div>

            <aside className={styles.factsCard}>
              <span className={styles.factsLabel}>{t.home.factsLabel}</span>
              <dl className={styles.factsList}>
                {t.home.facts.map((fact) => (
                  <div key={fact.label} className={styles.factRow}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
                <div className={styles.factRow}>
                  <dt>{t.home.teamLabel}</dt>
                  <dd>
                    <a
                      href={t.home.teamUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {t.home.teamName}
                    </a>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </Reveal>
      </section>

      {/* 6. Final Contact Card */}
      <section className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.finalCard}>
            <span className={`${styles.finalStar} ${styles.finalStarA}`} aria-hidden="true">
              <CodeGlyph symbol="</>" size={22} />
            </span>
            <span className={`${styles.finalStar} ${styles.finalStarB}`} aria-hidden="true">
              <CodeGlyph symbol="{ }" size={16} />
            </span>

            <div className={styles.finalCopy}>
              <span className={styles.finalEyebrow}>
                {t.home.timecodeEnd} — CONTACT
              </span>
              <h2 className={styles.finalTitle}>{t.home.finalTitle}</h2>
              <p className={styles.finalSubtitle}>{t.home.finalSubtitle}</p>
            </div>

            <div className={styles.finalActions}>
              <a
                href="mailto:hoseinparyab1@gmail.com"
                className="btn btn-primary"
              >
                <Mail size={15} aria-hidden="true" />
                <span>{locale === "fa" ? "ارسال ایمیل" : "Send an email"}</span>
              </a>
              <a
                href="https://github.com/hoseinparyab"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {t.home.github}
              </a>
              <a
                href="https://www.linkedin.com/in/hosein-paryab"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {t.home.linkedin}
              </a>
              <a
                href="/resume/Hoseinparyab.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                {t.home.resume}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
