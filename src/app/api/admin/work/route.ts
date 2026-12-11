import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import type { CaseStudyKind, CaseStudyWithBody } from "@/lib/content";
import { createWorkInStore, getAllWorkFromStore } from "@/lib/work-store";

export const runtime = "nodejs";

const VALID_KINDS: CaseStudyKind[] = ["product", "team", "laravel", "php", "commercial"];

function sanitizeSlug(raw: string): string {
  return raw
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseBody(body: Record<string, unknown>, slug: string): CaseStudyWithBody {
  const kind = VALID_KINDS.includes(body.kind as CaseStudyKind)
    ? (body.kind as CaseStudyKind)
    : "commercial";

  const links =
    body.links && typeof body.links === "object"
      ? (body.links as { figma?: string; demo?: string; repo?: string })
      : undefined;

  return {
    slug,
    title: String(body.title ?? slug),
    titleFa: body.titleFa ? String(body.titleFa) : undefined,
    kind,
    role: String(body.role ?? ""),
    roleFa: body.roleFa ? String(body.roleFa) : undefined,
    year: Number(body.year ?? new Date().getFullYear()),
    summary: String(body.summary ?? ""),
    summaryFa: body.summaryFa ? String(body.summaryFa) : undefined,
    problem: String(body.problem ?? ""),
    problemFa: body.problemFa ? String(body.problemFa) : undefined,
    result: String(body.result ?? ""),
    resultFa: body.resultFa ? String(body.resultFa) : undefined,
    whoUsesIt: String(body.whoUsesIt ?? ""),
    whoUsesItFa: body.whoUsesItFa ? String(body.whoUsesItFa) : undefined,
    links: {
      demo: links?.demo?.trim() || undefined,
      figma: links?.figma?.trim() || undefined,
      repo: links?.repo?.trim() || undefined,
    },
    cover: String(body.cover || "/images/work/placeholder-1.svg"),
    draft: Boolean(body.draft),
    content: typeof body.content === "string" ? body.content : "",
  };
}

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const caseStudies = await getAllWorkFromStore();
  return NextResponse.json({ caseStudies });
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

    const item = parseBody(body, slug);
    const created = await createWorkInStore(item);
    if (!created.ok) {
      return NextResponse.json({ error: created.error }, { status: 409 });
    }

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
