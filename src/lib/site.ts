// Public base URL of the site, used to build absolute URLs in sitemaps.
// Override with NEXT_PUBLIC_SITE_URL (no trailing slash needed).
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://slowood.sk"
).replace(/\/+$/, "");
