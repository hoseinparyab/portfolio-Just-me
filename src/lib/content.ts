import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "./i18n";

export type CaseStudyKind = "design" | "design-code" | "commercial";

export type CaseStudy = {
  slug: string;
  title: string;
  titleFa?: string;
  kind: CaseStudyKind;
  role: string;
  roleFa?: string;
  year: number;
  summary: string;
  summaryFa?: string;
  problem: string;
  problemFa?: string;
  result: string;
  resultFa?: string;
  whoUsesIt: string;
  whoUsesItFa?: string;
  links?: {
    figma?: string;
    demo?: string;
    repo?: string;
  };
  cover: string;
  draft?: boolean;
};

export type CaseStudyWithBody = CaseStudy & {
  content: string;
};

export type FieldNote = {
  slug: string;
  title: string;
  date: string;
  locale: Locale;
  summary: string;
  draft?: boolean;
};

export type FieldNoteWithBody = FieldNote & {
  content: string;
};

const CONTENT_ROOT = path.join(process.cwd(), "content");
const WORK_DIR = path.join(CONTENT_ROOT, "work");
const NOTES_DIR = path.join(CONTENT_ROOT, "notes");

export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith(".mdx"));

  const items = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf8");
    const { data } = matter(raw);
    return {
      slug,
      title: String(data.title ?? slug),
      titleFa: data.titleFa ? String(data.titleFa) : undefined,
      kind: (data.kind as CaseStudyKind) ?? "design",
      role: String(data.role ?? ""),
      roleFa: data.roleFa ? String(data.roleFa) : undefined,
      year: Number(data.year ?? 2025),
      summary: String(data.summary ?? ""),
      summaryFa: data.summaryFa ? String(data.summaryFa) : undefined,
      problem: String(data.problem ?? ""),
      problemFa: data.problemFa ? String(data.problemFa) : undefined,
      result: String(data.result ?? ""),
      resultFa: data.resultFa ? String(data.resultFa) : undefined,
      whoUsesIt: String(data.whoUsesIt ?? ""),
      whoUsesItFa: data.whoUsesItFa ? String(data.whoUsesItFa) : undefined,
      links: data.links as CaseStudy["links"],
      cover: String(data.cover ?? "/images/work/placeholder-1.svg"),
      draft: Boolean(data.draft),
    };
  });

  // Keep consistent order: design -> design-code -> commercial
  const order: Record<CaseStudyKind, number> = {
    design: 0,
    "design-code": 1,
    commercial: 2,
  };
  return items.sort((a, b) => order[a.kind] - order[b.kind]);
}

export function getCaseStudyBySlug(slug: string): CaseStudyWithBody | null {
  const filePath = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const all = getAllCaseStudies();
  const meta = all.find((c) => c.slug === slug);
  if (!meta) return null;
  return {
    ...meta,
    title: String(data.title ?? meta.title),
    content,
  };
}

export function getAllFieldNotes(locale?: Locale): FieldNote[] {
  if (!fs.existsSync(NOTES_DIR)) return [];
  const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith(".mdx"));

  const notes = files.map((file) => {
    const slug = file.replace(/\.mdx$/, "");
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
    const { data } = matter(raw);
    return {
      slug: String(data.slug ?? slug),
      title: String(data.title ?? slug),
      date: String(data.date ?? "2026-01-01"),
      locale: (data.locale === "fa" ? "fa" : "en") as Locale,
      summary: String(data.summary ?? ""),
      draft: Boolean(data.draft),
    };
  });

  const filtered = locale ? notes.filter((n) => n.locale === locale) : notes;
  return filtered.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFieldNoteBySlug(
  slug: string,
  locale?: Locale
): FieldNoteWithBody | null {
  if (!fs.existsSync(NOTES_DIR)) return null;
  const files = fs.readdirSync(NOTES_DIR).filter((f) => f.endsWith(".mdx"));

  for (const file of files) {
    const raw = fs.readFileSync(path.join(NOTES_DIR, file), "utf8");
    const { data, content } = matter(raw);
    const noteSlug = String(data.slug ?? file.replace(/\.mdx$/, ""));
    const noteLocale = (data.locale === "fa" ? "fa" : "en") as Locale;
    if (noteSlug === slug && (!locale || noteLocale === locale)) {
      return {
        slug: noteSlug,
        title: String(data.title ?? noteSlug),
        date: String(data.date ?? "2026-01-01"),
        locale: noteLocale,
        summary: String(data.summary ?? ""),
        draft: Boolean(data.draft),
        content,
      };
    }
  }
  return null;
}
