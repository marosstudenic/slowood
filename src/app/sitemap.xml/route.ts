import { SITE_URL } from "@/lib/site";

// Root sitemap index. It lists the site's other sitemaps so crawlers discover
// everything from one entry point: the static pages sitemap and the blog sitemap
// (the blog one is proxied from Riqmi CMS at /blog/sitemap.xml).
const SITEMAPS = [
  `${SITE_URL}/sitemap-pages.xml`,
  `${SITE_URL}/blog/sitemap.xml`,
];

export async function GET() {
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${SITEMAPS.map((loc) => `  <sitemap><loc>${loc}</loc></sitemap>`).join("\n")}
</sitemapindex>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
}
