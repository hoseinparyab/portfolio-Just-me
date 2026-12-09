import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  getAllCaseStudies,
  getCaseStudyBySlug,
  type CaseStudyKind,
} from "@/lib/content";

const WORK_DIR = path.join(process.cwd(), "content", "work");
const VALID_KINDS: CaseStudyKind[] = ["product", "laravel", "php", "commercial"];

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const list = getAllCaseStudies().map((cs) => {
    const full = getCaseStudyBySlug(cs.slug);
    return {
      ...cs,
      content: full?.content ?? "",
    };
  });
  return NextResponse.json({ caseStudies: list });
}

export async function POST(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const rawSlug = typeof body.slug === "string" ? body.slug : "";
    const slug = sanitizeSlug(rawSlug);
    if (!slug) {
      return NextResponse.json({ error: "Valid slug is required." }, { status: 400 });
    }

    if (!fs.existsSync(WORK_DIR)) {
      fs.mkdirSync(WORK_DIR, { recursive: true });
    }
    const targetPath = path.join(WORK_DIR, `${slug}.mdx`);
    if (fs.existsSync(targetPath)) {
      return NextResponse.json(
        { error: "A case study with this slug already exists." },
        { status: 409 }
      );
    }

    const kind = VALID_KINDS.includes(body.kind as CaseStudyKind)
      ? (body.kind as CaseStudyKind)
      : "commercial";

    const links =
      body.links && typeof body.links === "object"
        ? (body.links as { figma?: string; demo?: string; repo?: string })
        : undefined;

    const cleanLinks: Record<string, string> = {};
    if (links?.demo?.trim()) cleanLinks.demo = links.demo.trim();
    if (links?.figma?.trim()) cleanLinks.figma = links.figma.trim();
    if (links?.repo?.trim()) cleanLinks.repo = links.repo.trim();

    const frontmatter: Record<string, unknown> = {
      title: String(body.title ?? slug),
      ...(body.titleFa ? { titleFa: String(body.titleFa) } : {}),
      kind,
      role: String(body.role ?? ""),
      ...(body.roleFa ? { roleFa: String(body.roleFa) } : {}),
      year: Number(body.year ?? new Date().getFullYear()),
      summary: String(body.summary ?? ""),
      ...(body.summaryFa ? { summaryFa: String(body.summaryFa) } : {}),
      problem: String(body.problem ?? ""),
      ...(body.problemFa ? { problemFa: String(body.problemFa) } : {}),
      result: String(body.result ?? ""),
      ...(body.resultFa ? { resultFa: String(body.resultFa) } : {}),
      whoUsesIt: String(body.whoUsesIt ?? ""),
      ...(body.whoUsesItFa ? { whoUsesItFa: String(body.whoUsesItFa) } : {}),
      ...(Object.keys(cleanLinks).length > 0 ? { links: cleanLinks } : {}),
      cover: String(body.cover || "/images/work/placeholder-1.svg"),
      draft: Boolean(body.draft),
    };

    const mdxBody = typeof body.content === "string" ? body.content : "";
    const fileContent = matter.stringify(mdxBody, frontmatter);
    fs.writeFileSync(targetPath, fileContent, "utf8");

    revalidatePath("/");
    revalidatePath("/fa");
    revalidatePath(`/work/${slug}`);
    revalidatePath(`/fa/work/${slug}`);

    return NextResponse.json({ ok: true, slug }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create case study." },
      { status: 500 }
    );
  }
}
