import { SITE_HOST } from "@/lib/siteConfig";
import { ImageResponse } from "next/og";
import { CREATORS } from "@/data/creators";
import { MOOD_IDS, findActiveCreator } from "@/lib/creators";
import { COLOR_MOODS } from "@/lib/colorDiscovery";

/** Link preview, served under /with/ so crawlers that honour robots.txt can fetch it. */
export const alt = "Makeup mood quiz and creator picks on Palevie";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return CREATORS.filter(c => c.active).map(c => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const creator = findActiveCreator(CREATORS, (await params).slug);
  if (!creator) return new Response("Unknown creator", { status: 404 });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
        background: "#FDF9F8", padding: "56px 64px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#A05E84", fontWeight: 700, letterSpacing: 1 }}>
            {creator.demo ? "PALEVIE · EXAMPLE CREATOR PAGE" : "PALEVIE · MAKEUP MOOD QUIZ"}
          </div>
          <div style={{ fontSize: 88, color: creator.accent ?? "#5A254B", fontWeight: 700, lineHeight: 1.1, marginTop: 30 }}>{creator.name}</div>
          <div style={{ fontSize: 34, color: "#3B2B36", marginTop: 18 }}>{creator.intro}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", gap: 16 }}>
            {MOOD_IDS.map(mood => (
              <div key={mood} style={{ display: "flex", flexDirection: "column", width: 201, height: 120, borderRadius: 22, overflow: "hidden" }}>
                <div style={{ display: "flex", width: "100%", height: "100%" }}>
                  {COLOR_MOODS[mood].colors.map(color => <div key={color} style={{ flex: 1, background: color }} />)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ fontSize: 30, color: "#8A7186", marginTop: 30 }}>{"7 questions · find your makeup mood · " + SITE_HOST}</div>
        </div>
      </div>
    ),
    size,
  );
}
