import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { Boop } from "@/components/Boop";
import { HoopoeBadge } from "@/components/HoopoeBadge";
import { Mark } from "@/components/Mark";
import { CodeWindow } from "@/components/CodeWindow";
import { Reveal } from "@/components/Reveal";
import { RtlDemo } from "@/components/RtlDemo";
import { WideReelCard } from "@/components/WideReelCard";
import { getAllCaseStudies, getAllFieldNotes } from "@/lib/content";
import { dictionary, localePath, type Locale } from "@/lib/i18n";
import styles from "./HomePage.module.css";

interface HomePageProps {
  locale: Locale;
}

function Star({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0l2.7 9.3L24 12l-9.3 2.7L12 24l-2.7-9.3L0 12l9.3-2.7z" />
    </svg>
  );
}

export function HomePage({ locale }: HomePageProps) {
  const t = dictionary[locale];
  const caseStudies = getAllCaseStudies().slice(0, 3);
  const notes = getAllFieldNotes(locale).slice(0, 3);

  return (
    <>
      {/* 1. Hero — playful greeting, floating code window, squishy monogram */}
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroDecor} aria-hidden="true">
          <CodeWindow className={styles.codeScene} />
          <span className={`${styles.sparkle} ${styles.sparkleA}`}>
            <Star size={22} />
          </span>
          <span className={`${styles.sparkle} ${styles.sparkleB}`}>
            <Star size={14} />
          </span>
          <span className={`${styles.sparkle} ${styles.sparkleC}`}>
            <Star size={10} />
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
                  رابط‌های <span className="gradient-text">دلپذیر</span> برای وب
                  می‌سازم.
                </>
              ) : (
                <>
                  I build{" "}
                  <span className="gradient-text">delightful interfaces</span>{" "}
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

          <aside className={styles.avatarWrap} aria-label="Personal monogram">
            <span className={`${styles.orbit} ${styles.orbitOne}`} aria-hidden="true" />
            <span className={`${styles.orbit} ${styles.orbitTwo}`} aria-hidden="true" />
            <div className={styles.avatarCard}>
              <div className={styles.avatarInner}>
                <Boop rotation={-5} scale={1.08} y={-4} timing={280}>
                  <Mark size={126} locale={locale} />
                </Boop>
              </div>
            </div>
            <span className={styles.avatarCaption}>
              {locale === "fa"
                ? "ح | H · برای کشش کلیک کنید"
                : "H | ح · click to squish"}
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

      {/* 3. RTL as a Strength */}
      <section className={`container ${styles.section}`}>
        <Reveal>
          <RtlDemo
            locale={locale}
            timecode={`${t.home.timecodeRtl} — RTL AS A STRENGTH`}
            title={t.home.rtlDemoTitle}
            subtitle={t.home.rtlDemoSubtitle}
          />
        </Reveal>
      </section>

      {/* 4. Showreel — scrubbable wide card */}
      <section className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.sectionHeaderSplit}>
            <div>
              <span className="timecode">{t.home.timecodeReel} — SHOWREEL</span>
              <h2 className={styles.sectionTitle}>{t.home.showreelTitle}</h2>
            </div>
            <p className={styles.sectionSubtitle}>{t.home.showreelSubtitle}</p>
          </div>
        </Reveal>

        <Reveal delay={80}>
          <WideReelCard locale={locale} />
        </Reveal>
      </section>

      {/* 5. Field Notes — typography-first article list */}
      <section className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.sectionHeader}>
            <span className="timecode">{t.home.timecodeNotes} — FIELD NOTES</span>
            <h2 className={styles.sectionTitle}>{t.home.notesTitle}</h2>
            <p className={styles.sectionSubtitle}>{t.home.notesSubtitle}</p>
          </div>
        </Reveal>

        <div className={styles.notesList}>
          {notes.map((note, index) => (
            <Reveal key={note.slug} delay={index * 70}>
              <Link
                href={localePath(locale, `/notes/${note.slug}`)}
                className={styles.noteRow}
              >
                <div className={styles.noteMeta}>
                  <span>{note.date}</span>
                  <span className={styles.noteDot} aria-hidden="true" />
                  <span>{note.locale.toUpperCase()}</span>
                  {note.draft && (
                    <span className="chip chip-sample">{t.notes.sampleBadge}</span>
                  )}
                </div>

                <div className={styles.noteBody}>
                  <h3 className={styles.noteTitle}>{note.title}</h3>
                  <p className={styles.noteSummary}>{note.summary}</p>
                </div>

                <span className={styles.noteCta}>
                  {t.notes.readMore}
                  <ArrowUpRight
                    size={15}
                    className="rtl-flip"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 6. About + Collaboration */}
      <section className={`container ${styles.section}`}>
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

            <aside className={styles.collabCard}>
              <div className={styles.collabLabel}>
                <HoopoeBadge />
                <span>{t.home.teamLabel}</span>
              </div>
              <p className={styles.collabBody}>{t.home.teamNote}</p>
            </aside>
          </div>
        </Reveal>
      </section>

      {/* 7. Final Contact Card */}
      <section className={`container ${styles.section}`}>
        <Reveal>
          <div className={styles.finalCard}>
            <span className={`${styles.finalStar} ${styles.finalStarA}`} aria-hidden="true">
              <Star size={26} />
            </span>
            <span className={`${styles.finalStar} ${styles.finalStarB}`} aria-hidden="true">
              <Star size={14} />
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
