import { revalidateTag } from "next/cache";
import { parseRiqmiWebhook, riqmiTagsForPayload } from "@riqmi/cms-client";

// Configure this URL as the "Revalidation webhook URL" on the Riqmi CMS
// integration card. It only triggers ISR cache refreshes, so it's unauthenticated
// by design. Each publish purges exactly the tags it touched (riqmi:list,
// riqmi:article:<slug>).
export async function POST(request: Request) {
  const payload = await parseRiqmiWebhook(request);
  if (!payload) return new Response("Invalid payload", { status: 400 });

  // Next 16: revalidateTag requires a cache-life profile; "max" purges on demand.
  for (const tag of riqmiTagsForPayload(payload)) revalidateTag(tag, "max");
  return Response.json({ revalidated: true });
}
