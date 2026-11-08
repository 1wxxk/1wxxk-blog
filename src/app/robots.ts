import type { MetadataRoute } from "next";
import { site } from "@/config/site";
export const dynamic = "force-static";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: site.production ? "/" : undefined,
      disallow: site.production ? undefined : "/",
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
