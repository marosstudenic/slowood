import { createRiqmiCmsClient } from "@riqmi/cms-client";

const baseUrl = process.env.RIQMI_CMS_BASE_URL;
const siteKey = process.env.RIQMI_CMS_SITE_KEY;

if (!baseUrl || !siteKey) {
  throw new Error(
    "Missing RIQMI_CMS_BASE_URL or RIQMI_CMS_SITE_KEY. Set both in .env to connect the blog to Riqmi CMS."
  );
}

/**
 * Shared Riqmi CMS client for the blog. Every request is cached for 5 minutes
 * and tagged (`riqmi:list`, `riqmi:article:<slug>`) so the revalidation webhook
 * at /api/riqmi/revalidate can purge exactly what changed on publish.
 */
export const cms = createRiqmiCmsClient({
  baseUrl,
  siteKey,
  defaultRequestInit: { next: { revalidate: 300 } },
});

/** Format an epoch-ms timestamp as a Slovak long date, e.g. "16. jún 2026". */
export function formatArticleDate(epochMs: number): string {
  return new Intl.DateTimeFormat("sk-SK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(epochMs));
}
