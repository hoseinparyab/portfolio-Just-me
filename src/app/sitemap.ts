import type { MetadataRoute } from "next";
import { getAllCaseStudies, getAllFieldNotes } from "@/lib/content";
import { SITE_URL } from "@/lib/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["/", "/notes", "/showreel", "/about", "/contact", "/simple"];
  const caseStudies = getAllCaseStudies();
  const enNotes = getAllFieldNotes("en");
  const faNotes = getAllFieldNotes("fa");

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

  for (const note of enNotes) {
    entries.push({
      url: `${SITE_URL}/notes/${note.slug}`,
      lastModified: new Date(note.date),
    });
  }

  for (const note of faNotes) {
    entries.push({
      url: `${SITE_URL}/fa/notes/${note.slug}`,
      lastModified: new Date(note.date),
    });
  }

  return entries;
}
