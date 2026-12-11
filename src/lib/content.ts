import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type CaseStudyKind = "product" | "team" | "laravel" | "php" | "commercial";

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

const CONTENT_ROOT = path.join(process.cwd(), "content");
const WORK_DIR = path.join(CONTENT_ROOT, "work");

/**
 * Case-study bodies can carry an English section and a Persian section,
 * separated by this marker. The marker is stripped before MDX rendering.
 */
const FA_BODY_MARKER = "<!-- fa -->";

export function bodyForLocale(content: string, locale: "en" | "fa"): string {
  const [en, fa] = content.split(FA_BODY_MARKER);
  return locale === "fa" && fa ? fa : (en ?? "");
}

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
      kind: (data.kind as CaseStudyKind) ?? "commercial",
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

  // Keep a stable order: products -> team studio -> Laravel -> PHP -> commercial
  const order: Record<CaseStudyKind, number> = {
    product: 0,
    team: 1,
    laravel: 2,
    php: 3,
    commercial: 4,
  };
  return items.sort(
    (a, b) =>
      order[a.kind] - order[b.kind] ||
      b.year - a.year ||
      a.slug.localeCompare(b.slug),
  );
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

