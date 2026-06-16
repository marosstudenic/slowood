import studioData from "@/app/(public)/studio/data";
import { SITE_URL } from "@/lib/site";

// Static, non-blog pages. Blog article URLs live in /blog/sitemap.xml (served by
// Riqmi CMS) and are referenced from the root /sitemap.xml index.
const STATIC_ROUTES = [
  "/",
  "/studio",
  "/o-nas",
  "/kontakt",
  "/blog",
  "/ponuka/altanok",
  "/ponuka/altanok/standard",
  "/ponuka/altanok/na-mieru",
  "/ponuka/pergola",
  "/ponuka/pergola/linda",
  "/ponuka/pergola/random",
  "/ponuka/pergola/na-mieru",
  "/ponuka/pristresok",
  "/ponuka/pristresok/carport",
  "/ponuka/pristresok/zasklenie",
  "/ponuka/pristresok/na-mieru",
  "/ponuka/zahradny-domcek",
  "/ponuka/zahradny-domcek/cubic",
  "/ponuka/zahradny-domcek/open-field-zone",
  "/ponuka/zahradny-domcek/na-mieru",
  "/ponuka/terasa",
  "/ponuka/drevene-obklady",
];

export async function GET() {
  const studioRoutes = studioData.map((product) => `/studio/${product.slug}`);
  const routes = [...STATIC_ROUTES, ...studioRoutes];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes.map((path) => `  <url><loc>${SITE_URL}${path}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "Content-Type": "application/xml" },
  });
}
