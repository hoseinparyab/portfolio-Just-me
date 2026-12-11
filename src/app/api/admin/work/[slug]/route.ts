import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import type { CaseStudyKind } from "@/lib/content";
import { deleteWorkInStore, updateWorkInStore } from "@/lib/work-store";

export const runtime = "nodejs";

const VALID_KINDS: CaseStudyKind[] = ["product", "team", "laravel", "php", "commercial"];

function isValidSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug);
}

export async function PUT(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  try {
    const body = (await req.json()) as Record<string, unknown>;
    const kind = VALID_KINDS.includes(body.kind as CaseStudyKind)
      ? (body.kind as CaseStudyKind)
      : "commercial";

    const links =
      body.links && typeof body.links === "object"
        ? (body.links as { figma?: string; demo?: string; repo?: string })
        : undefined;

    const updated = await updateWorkInStore(slug, {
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
    });

    if (!updated) {
      return NextResponse.json({ error: "Case study not found" }, { status: 404 });
    }

    revalidatePath("/");
    revalidatePath("/fa");
    revalidatePath(`/work/${slug}`);
    revalidatePath(`/fa/work/${slug}`);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Failed to update case study." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { slug } = await context.params;
  if (!isValidSlug(slug)) {
    return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
  }

  const deleted = await deleteWorkInStore(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Case study not found" }, { status: 404 });
  }

  revalidatePath("/");
  revalidatePath("/fa");
  revalidatePath(`/work/${slug}`);
  revalidatePath(`/fa/work/${slug}`);

  return NextResponse.json({ ok: true });
}
