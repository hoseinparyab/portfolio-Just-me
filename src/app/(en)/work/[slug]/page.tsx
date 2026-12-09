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
  return buildPageMetadata({
    locale: "en",
    path: `/work/${slug}`,
    title: cs ? `${cs.title} — Hosein Paryab` : "Case Study — Hosein Paryab",
    description: cs?.summary ?? "Laravel / PHP Back-End Case Study",
  });
}

export default async function EnWorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyPage locale="en" slug={slug} />;
}
