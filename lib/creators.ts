import { SITE_HOST } from "./siteConfig";
/** Creator page types, validation and lookup. Entries live in data/creators.ts. */
import type { ColorMoodId } from "./colorDiscovery";
import { COLOR_MOODS, isColorHex, isColorMood } from "./colorDiscovery";

export type CreatorPick = {
  id: string;
  title: string;
  brand: string;
  category: string;
  moods: ColorMoodId[];
  /** In the creator's own words. */
  note: string;
  /** The creator's own link. Redirected to exactly as written here. */
  url: string;
  /** Shown on the button, e.g. the store or network name. */
  networkLabel: string;
};
export type Creator = {
  slug: string;
  name: string;
  /** One line, in the creator's words. */
  intro: string;
  profileUrl?: string;
  accent?: string;
  /** 4-10 picks. */
  picks: CreatorPick[];
  /** Shown for a mood that has no pick of its own. */
  fallbackPickIds?: string[];
  active: boolean;
  /** Invented example page: labelled, noindex, no affiliate links. */
  demo: boolean;
};
/** What the browser receives: links stay on the server. */
export type PublicPick = Omit<CreatorPick, "url">;

export const MOOD_IDS = Object.keys(COLOR_MOODS) as ColorMoodId[];
export const CREATOR_LIMITS = { slug: 30, name: 40, intro: 120, title: 80, brand: 40, category: 30, note: 200, networkLabel: 24, url: 1000 } as const;
export const RESERVED_SLUGS = ["about","account","admin","analyze","api","auth","creator","go","guides","help","home","new","null","official","palevie","privacy","quiz","search","season","shop","support","terms","undefined","wishlist","with","www"];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;


function linkProblem(value: unknown): string | null {
  if (typeof value !== "string" || !value) return "is missing";
  if (value.length > CREATOR_LIMITS.url) return `is longer than ${CREATOR_LIMITS.url} characters`;
  // The redirect sends these bytes unchanged, so they must be a valid header value already.
  if (!/^[\x21-\x7e]+$/.test(value)) return "contains spaces or non-ASCII characters (percent-encode them)";
  if (!value.startsWith("https://")) return "must start with https://";
  try {
    const url = new URL(value);
    if (url.username || url.password) return "must not contain a username or password";
    if (!url.hostname.includes(".") || url.hostname === SITE_HOST || url.hostname.endsWith("." + SITE_HOST.replace(/^www\./, "")) || url.hostname === SITE_HOST.replace(/^www\./, "")) return "must point to an outside website";
  } catch { return "is not a valid URL"; }
  return null;
}

/** Returns one readable message per problem; an empty list means valid. */
export function validateCreators(creators: readonly Creator[], palevieTag = process.env.AMAZON_ASSOCIATE_TAG || ""): string[] {
  const errors: string[] = [], slugs = new Set<string>();
  creators.forEach((creator, index) => {
    const where = `creator "${creator.slug || `#${index + 1}`}"`;
    const fail = (message: string) => errors.push(`${where}: ${message}`);
    const text = (value: unknown, field: string, max: number) => {
      if (typeof value !== "string" || !value.trim()) fail(`${field} is required`);
      else if (value.length > max) fail(`${field} is ${value.length} characters; the maximum is ${max}`);
    };
    if (typeof creator.slug !== "string" || !SLUG.test(creator.slug)) fail("slug may only use a-z, 0-9 and single hyphens between them");
    else if (creator.slug.length > CREATOR_LIMITS.slug) fail(`slug is longer than ${CREATOR_LIMITS.slug} characters`);
    else if (RESERVED_SLUGS.includes(creator.slug)) fail(`slug "${creator.slug}" is a reserved word`);
    else if (creator.slug === "demo" && !creator.demo) fail('slug "demo" is reserved for the example page');
    if (slugs.has(creator.slug)) fail("slug is used by more than one creator");
    slugs.add(creator.slug);
    text(creator.name, "name", CREATOR_LIMITS.name);
    text(creator.intro, "intro", CREATOR_LIMITS.intro);
    if (typeof creator.active !== "boolean" || typeof creator.demo !== "boolean") fail("active and demo must be true or false");
    if (creator.accent !== undefined && !isColorHex(creator.accent)) fail('accent must be a colour like "#B36B8C"');
    if (creator.profileUrl !== undefined) { const problem = linkProblem(creator.profileUrl); if (problem) fail(`profileUrl ${problem}`); }
    const picks = Array.isArray(creator.picks) ? creator.picks : [];
    if (picks.length < 4 || picks.length > 10) fail(`needs 4 to 10 picks; it has ${picks.length}`);
    const ids = new Set<string>();
    for (const pick of picks) {
      const label = `pick "${pick.id}"`;
      if (typeof pick.id !== "string" || !SLUG.test(pick.id) || pick.id.length > 40) fail(`${label}: id may only use a-z, 0-9 and hyphens (40 at most)`);
      if (ids.has(pick.id)) fail(`${label}: id is used twice`);
      ids.add(pick.id);
      for (const field of ["title","brand","category","note","networkLabel"] as const) text(pick[field], `${label}: ${field}`, CREATOR_LIMITS[field]);
      if (!Array.isArray(pick.moods) || !pick.moods.length || !pick.moods.every(isColorMood)) fail(`${label}: moods must list at least one of ${MOOD_IDS.join(", ")}`);
      const problem = linkProblem(pick.url);
      if (problem) { fail(`${label}: url ${problem}`); continue; }
      const url = new URL(pick.url);
      if (url.searchParams.getAll("tag").some(tag => palevieTag !== "" && tag.toLowerCase() === palevieTag.toLowerCase()))
        fail(`${label}: url carries Palevie's Amazon tag; use the creator's own link`);
      if (creator.demo && (url.search || url.hash)) fail(`${label}: demo links must be plain product pages with no ? or # part`);
    }
    for (const id of creator.fallbackPickIds ?? []) if (!ids.has(id)) fail(`fallbackPickIds names "${id}", which is not one of the picks`);
    if (!creator.fallbackPickIds?.length) {
      const missing = MOOD_IDS.filter(mood => !picks.some(p => Array.isArray(p.moods) && p.moods.includes(mood)));
      if (missing.length) fail(`no pick for mood ${missing.join(", ")}; add one or set fallbackPickIds`);
    }
  });
  return errors;
}
export function assertValidCreators(creators: readonly Creator[], palevieTag?: string): void {
  const errors = validateCreators(creators, palevieTag);
  if (errors.length) throw new Error(`data/creators.ts is not valid:\n- ${errors.join("\n- ")}`);
}
export function findActiveCreator(creators: readonly Creator[], slug: string): Creator | undefined {
  return creators.find(c => c.active && c.slug === slug);
}
/** The mood's own picks, or the creator's fallback picks when it has none. */
export function picksForMood<T extends { id: string; moods: ColorMoodId[] }>(picks: readonly T[], mood: ColorMoodId, fallbackIds: readonly string[] = []): { picks: T[]; fallback: boolean } {
  const own = picks.filter(p => p.moods.includes(mood));
  return own.length ? { picks: own, fallback: false } : { picks: picks.filter(p => fallbackIds.includes(p.id)), fallback: true };
}
export function creatorDisclosure(creator: Pick<Creator, "name" | "demo">): string {
  return creator.demo
    ? "Example links: plain product pages with no affiliate tag. Nobody earns a commission from them."
    : `${creator.name} earns a commission from these links. Palevie does not.`;
}
