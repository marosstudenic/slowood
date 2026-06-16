import { cms } from "@/lib/cms";

// Proxy Riqmi's generated RSS feed under this site's /blog path.
export async function GET() {
  const res = await fetch(cms.getFeedUrl(), { next: { revalidate: 3600 } });
  return new Response(await res.text(), {
    status: res.status,
    headers: { "Content-Type": "application/rss+xml" },
  });
}
