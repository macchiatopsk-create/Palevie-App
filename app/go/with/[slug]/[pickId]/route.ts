import { CREATORS } from "@/data/creators";
import { findActiveCreator } from "@/lib/creators";
import { scheduleOutboundLog } from "@/lib/server/outboundLog";

/** A creator's own link. The destination comes only from data/creators.ts, never
 * from the request, and is sent unchanged: no Palevie tag, no added parameters.
 */
export async function GET(request: Request, { params }: { params: Promise<{ slug: string; pickId: string }> }) {
  const { slug, pickId } = await params;
  const creator = findActiveCreator(CREATORS, slug), pick = creator?.picks.find(p => p.id === pickId);
  if (!creator || !pick) return new Response("Unknown link", { status: 404 });
  const query = new URL(request.url).searchParams;
  const attribution: Record<string, string> = {};
  for (const key of ["utm_source", "utm_medium", "utm_campaign", "utm_content", "ref"]) {
    const value = query.get(key); if (value) attribution[key] = value.slice(0, 120);
  }
  attribution.creator = creator.slug;
  if (request.method !== "HEAD") scheduleOutboundLog(request, {
    visitor_id: (query.get("v") || request.headers.get("x-palevie-visitor") || "anonymous").slice(0, 80),
    offer_id: `creator:${creator.slug}:${pick.id}`, product_id: pick.id,
    retailer: pick.networkLabel || new URL(pick.url).hostname, tone_id: null, attribution,
  });
  return new Response(null, { status: 302, headers: { location: pick.url, "cache-control": "no-store", "x-robots-tag": "noindex, nofollow" } });
}
