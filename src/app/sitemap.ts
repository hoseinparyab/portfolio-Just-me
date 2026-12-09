import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/content";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/about", "/contact", "/simple"];
  const caseStudies = getAllCaseStudies();

  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    entries.push({
      url: `${SITE_URL}${route}`,
      lastModified: new Date(),
    });
    entries.push({
      url: `${SITE_URL}${route === "/" ? "/fa" : `/fa${route}`}`,
      lastModified: new Date(),
    });
  }

  for (const cs of caseStudies) {
    entries.push({
      url: `${SITE_URL}/work/${cs.slug}`,
      lastModified: new Date(),
    });
    entries.push({
      url: `${SITE_URL}/fa/work/${cs.slug}`,
      lastModified: new Date(),
    });
  }

  return entries;
}
