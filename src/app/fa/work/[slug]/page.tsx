import { CaseStudyPage } from "@/components/pages/CaseStudyPage";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllCaseStudies().map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudyBySlug(slug);
  const title = cs?.titleFa ?? cs?.title;
  return buildPageMetadata({
    locale: "fa",
    path: `/work/${slug}`,
    title: title ? `${title} — حسین پاریاب` : "مطالعه موردی — حسین پاریاب",
    description: cs?.summaryFa ?? cs?.summary ?? "مطالعه موردی بک‌اند Laravel / PHP",
  });
}

export default async function FaWorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyPage locale="fa" slug={slug} />;
}
