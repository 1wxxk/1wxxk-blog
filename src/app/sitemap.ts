import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { labs } from "@/features/lab/catalog";
import { projects } from "@/config/projects";
import { getPosts } from "@/lib/content";
export const dynamic = "force-static";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  return [
    ...["", "/blog", "/lab", "/projects", "/about"].map((path) => ({
      url: `${site.url}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...labs.map((l) => ({ url: `${site.url}/lab/${l.slug}`, priority: 0.8 })),
    ...projects.map((p) => ({
      url: `${site.url}/projects/${p.slug}`,
      priority: 0.8,
    })),
    ...(await getPosts()).map((p) => ({
      url: `${site.url}/blog/${p.slug}`,
      lastModified: new Date(`${p.date}T00:00:00+09:00`),
      priority: 0.6,
    })),
  ];
}
