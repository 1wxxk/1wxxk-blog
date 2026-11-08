import { getPosts } from "@/lib/content";
import { site } from "@/config/site";
import { escapeXml as x } from "@/lib/seo";
export const dynamic = "force-static";
export async function GET() {
  const posts = await getPosts();
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${x(site.name)}</title><link>${x(site.url)}</link><description>${x(site.description)}</description><language>ko-KR</language><atom:link href="${x(site.url)}/rss.xml" rel="self" type="application/rss+xml"/>${posts.map((p) => `<item><title>${x(p.title)}</title><link>${x(`${site.url}/blog/${p.slug}`)}</link><guid isPermaLink="true">${x(`${site.url}/blog/${p.slug}`)}</guid><description>${x(p.description)}</description><pubDate>${new Date(`${p.date}T00:00:00+09:00`).toUTCString()}</pubDate><category>${x(p.category)}</category></item>`).join("")}</channel></rss>`;
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
