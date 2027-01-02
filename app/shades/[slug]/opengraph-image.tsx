import { SITE_HOST } from "@/lib/siteConfig";
import { ImageResponse } from "next/og";
import { shadePage, shadePages } from "@/data/shadePages";
import { measuredShade, shadeName } from "@/lib/shades";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Palevie shade swatches from brand references";
export const dynamicParams = false;
export function generateStaticParams() { return shadePages.map(page => ({ slug: page.slug })); }

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const page = shadePage((await params).slug)!;
  const shades = page.shades.map(measuredShade);
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 64, background: "#FDF9F8", color: "#3B2B36" }}>
      <div style={{ display: "flex", fontSize: 54, lineHeight: 1.2 }}>{page.heading}</div>
      <div style={{ display: "flex", gap: 36 }}>
        {shades.map(shade => <div key={shade.id} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ display: "flex", width: 240, height: 240, borderRadius: 120, background: shade.colorHex }} />
          <div style={{ display: "flex", fontSize: 32, marginTop: 14 }}>{shadeName(shade)}</div>
        </div>)}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, color: "#8A5F76" }}>
        <span>{SITE_HOST}</span><span>Screen swatches, not skin results</span>
      </div>
    </div>,
    size,
  );
}
