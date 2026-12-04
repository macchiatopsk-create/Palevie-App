import { verifiedNailShades } from "@/data/verifiedSingleShades";
import { nearbyPaletteColor, oklab, swatchDistance } from "./colorDiscovery";
import { verifiedAmazonOffer } from "./shopEligibility";
import type { ToneProfile } from "./types";

// Seasonal design tolerances in OKLab. Mood discovery retains its own distance limit.
const MAX_SEASON_DISTANCE = 9;

function hueAndChroma(hex: string) {
  const [, a, b] = oklab(hex);
  return { hue: (Math.atan2(b, a) * 180 / Math.PI + 360) % 360, chroma: Math.hypot(a, b) };
}

function isWarmHue(hue: number) {
  // Orange-red through yellow and green to green-teal in OKLCH hue degrees.
  return hue >= 20 && hue <= 195;
}

function fitsSeason(hex: string, referenceHex: string, distance: number, tone: ToneProfile) {
  if (distance > MAX_SEASON_DISTANCE || tone.avoid.some(avoid => swatchDistance(hex, avoid) < distance)) {
    return false;
  }
  const shade = hueAndChroma(hex);
  const reference = hueAndChroma(referenceHex);
  if (tone.chroma === "soft" && shade.chroma > Math.min(0.09, reference.chroma + 0.035)) return false;
  if (tone.chroma === "medium" && shade.chroma < reference.chroma - 0.04) return false;
  if (tone.chroma === "bright" && shade.chroma < Math.max(0.08, reference.chroma * 0.72)) return false;

  // Hue is unstable near gray. Match grays only to a similarly muted reference.
  if (shade.chroma < 0.02) return reference.chroma < 0.04;
  const hueDifference = Math.abs(shade.hue - reference.hue);
  const hueDistance = Math.min(hueDifference, 360 - hueDifference);
  const warmSeason = tone.temperature === "warm" ||
    (tone.temperature === "neutral" && (tone.season === "Spring" || tone.season === "Autumn"));
  if (isWarmHue(shade.hue) === warmSeason) {
    // Across the red/magenta boundary, keep blue-based pinks distinct from orange-leaning roses.
    const crossesRed = hueDifference > 180;
    return hueDistance <= (crossesRed ? 15 : 40);
  }
  // Cross-temperature accents must closely follow an actual palette accent, such as Vivid Spring blue.
  return isWarmHue(reference.hue) !== warmSeason && hueDistance <= 15;
}

function rankedNailShades(palette: readonly string[], tone?: ToneProfile) {
  return verifiedNailShades.flatMap(product => {
    if (!product.colorHex || !verifiedAmazonOffer(product)) return [];
    const match = nearbyPaletteColor(product.colorHex, palette);
    if (!match || (tone && !fitsSeason(product.colorHex, match.referenceHex, match.distance, tone))) return [];
    return [{ product, distance: match.distance }];
  }).sort((a, b) => a.distance - b.distance || a.product.id.localeCompare(b.product.id))
    .map(({ product }) => product);
}

export function nailShadePicks(palette: readonly string[]) {
  return rankedNailShades(palette);
}

export function seasonNailShadePicks(tone: ToneProfile) {
  return rankedNailShades(tone.colors, tone);
}
