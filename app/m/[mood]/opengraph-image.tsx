import { SITE_HOST } from "@/lib/siteConfig";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { COLOR_MOODS, isColorMood } from "@/lib/colorDiscovery";

export const alt = "A friend's makeup mood on Palevie";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image({ params }: { params: Promise<{ mood: string }> }) {
  const { mood } = await params;
  if (!isColorMood(mood)) notFound();
  const palette = COLOR_MOODS[mood];
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#FDF4F8", color: "#3E293B", padding: "60px 72px" }}>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 26, letterSpacing: 4, color: "#A05E84" }}>PALEVIE · MAKEUP MOOD</div>
        <div style={{ fontSize: 40, marginTop: 30 }}>My makeup mood is</div>
        <div style={{ fontSize: 88, color: "#C2416F", marginTop: 6 }}>{palette.label}</div>
      </div>
      <div style={{ display: "flex", gap: 18 }}>
        {palette.colors.map(hex => <div key={hex} style={{ width: 197, height: 170, borderRadius: 24, background: hex }} />)}
      </div>
      <div style={{ display: "flex", fontSize: 34, color: "#786879" }}>{"What is yours? · " + SITE_HOST}</div>
    </div>,
    size,
  );
}
