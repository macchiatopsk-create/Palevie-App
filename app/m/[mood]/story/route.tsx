import { SITE_HOST } from "@/lib/siteConfig";
import { ImageResponse } from "next/og";
import { COLOR_MOODS, isColorMood } from "@/lib/colorDiscovery";

export const dynamic = "force-static";
export function generateStaticParams() {
  return Object.keys(COLOR_MOODS).map(mood => ({ mood }));
}

/** 1080x1920 Story picture. Text stays clear of Instagram's top (~250px) and
 * bottom (~340px) controls.
 */
export async function GET(_req: Request, { params }: { params: Promise<{ mood: string }> }) {
  const { mood } = await params;
  if (!isColorMood(mood)) return new Response("Unknown mood", { status: 404 });
  const palette = COLOR_MOODS[mood];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", background: "#FDF4F8", color: "#3E293B", padding: "300px 90px 380px", justifyContent: "space-between", textAlign: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontSize: 34, letterSpacing: 6, color: "#A05E84" }}>PALEVIE · MAKEUP MOOD</div>
        <div style={{ fontSize: 52, marginTop: 56 }}>My makeup mood is</div>
        <div style={{ display: "flex", justifyContent: "center", fontSize: 108, lineHeight: 1.12, color: "#C2416F", marginTop: 22, maxWidth: 900 }}>{palette.label}</div>
      </div>
      <div style={{ display: "flex", gap: 20 }}>
        {palette.colors.map(hex => <div key={hex} style={{ width: 164, height: 480, borderRadius: 82, background: hex }} />)}
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ fontSize: 48 }}>What is yours?</div>
        <div style={{ fontSize: 44, color: "#C2416F", marginTop: 16 }}>{SITE_HOST}</div>
      </div>
    </div>,
    { width: 1080, height: 1920 },
  );
}
