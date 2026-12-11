import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
  type CaseStudyKind,
  type CaseStudyWithBody,
} from "./content";
import { getDb } from "./mongodb";

const COLLECTION_NAME = "case_studies";
const WORK_DIR = path.join(process.cwd(), "content", "work");

const KIND_ORDER: Record<CaseStudyKind, number> = {
  product: 0,
  team: 1,
  laravel: 2,
  php: 3,
  commercial: 4,
};

function sortCaseStudies(items: CaseStudyWithBody[]): CaseStudyWithBody[] {
  return [...items].sort(
    (a, b) =>
      KIND_ORDER[a.kind] - KIND_ORDER[b.kind] ||
      b.year - a.year ||
      a.slug.localeCompare(b.slug)
  );
}

function readLocalAllWithBody(): CaseStudyWithBody[] {
  return getAllCaseStudies().map((cs) => {
    const full = getCaseStudyBySlug(cs.slug);
    return {
      ...cs,
      content: full?.content ?? "",
    };
  });
}

function buildFrontmatter(
  input: Omit<CaseStudyWithBody, "slug" | "content">
): Record<string, unknown> {
  const cleanLinks: Record<string, string> = {};
  if (input.links?.demo?.trim()) cleanLinks.demo = input.links.demo.trim();
  if (input.links?.figma?.trim()) cleanLinks.figma = input.links.figma.trim();
  if (input.links?.repo?.trim()) cleanLinks.repo = input.links.repo.trim();

  return {
    title: input.title,
    ...(input.titleFa ? { titleFa: input.titleFa } : {}),
    kind: input.kind,
    role: input.role,
    ...(input.roleFa ? { roleFa: input.roleFa } : {}),
    year: input.year,
    summary: input.summary,
    ...(input.summaryFa ? { summaryFa: input.summaryFa } : {}),
    problem: input.problem,
    ...(input.problemFa ? { problemFa: input.problemFa } : {}),
    result: input.result,
    ...(input.resultFa ? { resultFa: input.resultFa } : {}),
    whoUsesIt: input.whoUsesIt,
    ...(input.whoUsesItFa ? { whoUsesItFa: input.whoUsesItFa } : {}),
    ...(Object.keys(cleanLinks).length > 0 ? { links: cleanLinks } : {}),
    cover: input.cover || "/images/work/placeholder-1.svg",
    draft: Boolean(input.draft),
  };
}

export async function getAllWorkFromStore(): Promise<CaseStudyWithBody[]> {
  const db = await getDb();
  if (!db) {
    return readLocalAllWithBody();
  }

  const col = db.collection<CaseStudyWithBody>(COLLECTION_NAME);
  const count = await col.countDocuments();
  if (count === 0) {
    const seed = readLocalAllWithBody();
    if (seed.length > 0) {
      await col.insertMany(seed.map((item) => ({ ...item })));
    }
    return sortCaseStudies(seed);
  }

  const docs = await col.find({}, { projection: { _id: 0 } }).toArray();
  return sortCaseStudies(docs);
}

export async function createWorkInStore(
  item: CaseStudyWithBody
): Promise<{ ok: boolean; error?: string }> {
  const db = await getDb();
  if (db) {
    const col = db.collection<CaseStudyWithBody>(COLLECTION_NAME);
    const existing = await col.findOne({ slug: item.slug });
    if (existing) {
      return { ok: false, error: "A case study with this slug already exists." };
    }
    await col.insertOne({ ...item });
    return { ok: true };
  }

  if (!fs.existsSync(WORK_DIR)) {
    fs.mkdirSync(WORK_DIR, { recursive: true });
  }
  const targetPath = path.join(WORK_DIR, `${item.slug}.mdx`);
  if (fs.existsSync(targetPath)) {
    return { ok: false, error: "A case study with this slug already exists." };
  }

  const fileContent = matter.stringify(item.content, buildFrontmatter(item));
  fs.writeFileSync(targetPath, fileContent, "utf8");
  return { ok: true };
}

export async function updateWorkInStore(
  slug: string,
  item: Omit<CaseStudyWithBody, "slug">
): Promise<boolean> {
  const db = await getDb();
  if (db) {
    const res = await db
      .collection<CaseStudyWithBody>(COLLECTION_NAME)
      .updateOne({ slug }, { $set: { ...item, slug } });
    return res.matchedCount > 0;
  }

  const targetPath = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(targetPath)) return false;

  const fileContent = matter.stringify(item.content, buildFrontmatter(item));
  fs.writeFileSync(targetPath, fileContent, "utf8");
  return true;
}

export async function deleteWorkInStore(slug: string): Promise<boolean> {
  const db = await getDb();
  if (db) {
    const res = await db
      .collection<CaseStudyWithBody>(COLLECTION_NAME)
      .deleteOne({ slug });
    return res.deletedCount > 0;
  }

  const targetPath = path.join(WORK_DIR, `${slug}.mdx`);
  if (!fs.existsSync(targetPath)) return false;
  fs.unlinkSync(targetPath);
  return true;
}
