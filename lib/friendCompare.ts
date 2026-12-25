/** "Send to a friend and compare moods". No accounts, names or server storage:
 * the link carries a mood and a random compare id, and everything else stays
 * in the browser that made it.
 */
import { track } from "./analytics";
import { isColorMood, type ColorMoodId } from "./colorDiscovery";
import type { QuickState } from "./quickQuizState";
import { readStoredJson, safeStorage } from "./safeStorage";

export const FRIEND_KEY = "palevie-friend-compare-v1";
export const SENT_KEY = "palevie-friend-sent-v1";
export const OPENED_KEY = "palevie-friend-opened-v1";
export const FINISHED_KEY = "palevie-friend-finished-v1";
export const FRIEND_UTM = "utm_source=friend&utm_medium=share&utm_campaign=mood_compare";

export function isCompareId(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{16}$/.test(value);
}
export function newCompareId(): string {
  const bytes = new Uint8Array(8);
  try { globalThis.crypto.getRandomValues(bytes); }
  catch { for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256); }
  return Array.from(bytes, b => b.toString(16).padStart(2, "0")).join("");
}
export function friendLink(origin: string, mood: ColorMoodId, id: string): string {
  return `${origin}/m/${mood}?c=${id}&${FRIEND_UTM}`;
}
/** The quiz entry keeps the friend in the URL, so it survives a reload. */
export function friendQuizHref(mood: ColorMoodId, id: string | null): string {
  return `/quiz?start=questions&friend=${mood}${id ? `&c=${id}` : ""}`;
}
export type FriendRecord = { mood: ColorMoodId; id: string | null; phase: "pending" | "done" | "dismissed" };

export function loadFriend(): FriendRecord | null {
  const r = readStoredJson(FRIEND_KEY) as Partial<FriendRecord> | null;
  if (!r || typeof r !== "object" || !isColorMood(r.mood)) return null;
  if (r.phase !== "pending" && r.phase !== "done" && r.phase !== "dismissed") return null;
  return { mood: r.mood, id: isCompareId(r.id) ? r.id : null, phase: r.phase };
}
const saveFriend = (record: FriendRecord) => safeStorage.setItem(FRIEND_KEY, JSON.stringify(record));
export function forgetFriend(): void { safeStorage.removeItem(FRIEND_KEY); }
export function dismissFriend(): void {
  const record = loadFriend();
  if (record) saveFriend({ ...record, phase: "dismissed" });
}

function ids(key: string): string[] {
  const value = readStoredJson(key);
  return Array.isArray(value) ? value.filter(isCompareId) : [];
}
/** Adds an id to a capped list; false when it was already there. */
function remember(key: string, id: string): boolean {
  const list = ids(key);
  if (list.includes(id)) return false;
  safeStorage.setItem(key, JSON.stringify([id, ...list].slice(0, 200)));
  return true;
}
export const rememberSentId = (id: string) => { remember(SENT_KEY, id); };
export const isOwnId = (id: string) => ids(SENT_KEY).includes(id);

export function linkFromSearch(search: string): { mood: ColorMoodId; id: string | null } | null {
  const q = new URLSearchParams(search), mood = q.get("friend"), id = q.get("c");
  return isColorMood(mood) ? { mood, id: isCompareId(id) ? id : null } : null;
}
const currentLink = () => typeof window === "undefined" ? null : linkFromSearch(window.location?.search ?? "");

/** One "opened" per browser and id; never for the sender's own link. */
export function friendLinkOpened(mood: ColorMoodId, id: string | null): void {
  if (!id || isOwnId(id) || !remember(OPENED_KEY, id)) return;
  track("friend_link_opened", { mood, compare_id: id });
}

/** Called as the quiz mounts. Records a friend who arrived by link, and brings
 * the finished result back when that same link entry is reloaded.
 */
export function friendResume(routed: QuickState, saved: QuickState): QuickState {
  const link = currentLink();
  if (!link || (link.id && isOwnId(link.id))) return routed;
  const record = loadFriend();
  if (!record || record.mood !== link.mood || record.id !== link.id) {
    saveFriend({ ...link, phase: "pending" });
    return routed;
  }
  return record.phase !== "pending" && saved.completed && !routed.completed && routed.cursor === 0 ? saved : routed;
}
/** First answer of a quiz. Without a friend link, an old friend is cleared. */
export function friendQuizStarted(): void {
  const link = currentLink();
  if (!link || (link.id && isOwnId(link.id))) forgetFriend();
  else if (loadFriend()?.phase !== "pending") saveFriend({ ...link, phase: "pending" });
}
export function friendQuizCompleted(ownMood: ColorMoodId): void {
  const record = loadFriend();
  if (!record || record.phase !== "pending") return;
  saveFriend({ ...record, phase: "done" });
  if (!record.id || isOwnId(record.id) || !remember(FINISHED_KEY, record.id)) return;
  track("friend_compare_finished", { mood: record.mood, own_mood: ownMood, compare_id: record.id });
}

export type ShareOutcome = { status: "sent"; method: "native" | "copy" } | { status: "cancelled" } | { status: "failed"; url: string };

/** "sent" is counted only after the sheet resolves or the copy succeeds. */
export async function sendToFriend(mood: ColorMoodId, origin: string, nav: Partial<Pick<Navigator, "share" | "clipboard">>): Promise<ShareOutcome> {
  const id = newCompareId(), url = friendLink(origin, mood, id);
  // Remembered before sharing, so opening your own link never counts.
  rememberSentId(id);
  const sent = (method: "native" | "copy"): ShareOutcome => {
    track("friend_share_sent", { mood, method, compare_id: id });
    return { status: "sent", method };
  };
  if (nav.share) {
    try {
      await nav.share({ title: "Compare our makeup moods", text: "I took the Palevie makeup mood quiz. What's yours?", url });
      return sent("native");
    } catch (error) {
      if ((error as { name?: string } | null)?.name === "AbortError") return { status: "cancelled" };
    }
  }
  try {
    if (!nav.clipboard) throw new Error("no clipboard");
    await nav.clipboard.writeText(url);
    return sent("copy");
  } catch {
    return { status: "failed", url };
  }
}

type PairCopy = { sentence: string; shade: string; palette: ColorMoodId };
/** Keyed by the two mood ids in alphabetical order. Style notes, not scores. */
export const PAIR_COPY: Record<string, PairCopy> = {
  "bright+bright": { sentence: "You both landed on Bright & playful, so clear pinks and lively corals are yours to try side by side.", shade: "a clear coral-pink lip", palette: "bright" },
  "bright+cool": { sentence: "One of you leans vivid and one rosy and blue-based, and a clear berry pink is a fun place to meet.", shade: "a raspberry pink lip tint", palette: "cool" },
  "bright+deep": { sentence: "One of you leans vivid and one dramatic, so you can both go bold in your own way.", shade: "a rich fuchsia-berry lip", palette: "deep" },
  "bright+soft": { sentence: "One of you likes color that pops and one likes it gentle, so try the same pink sheer on one and layered on the other.", shade: "a buildable pink gloss", palette: "bright" },
  "bright+warm": { sentence: "Coral shows up in both of your palettes, which makes it an easy one to try together.", shade: "a juicy coral blush", palette: "warm" },
  "cool+cool": { sentence: "You both landed on Cool & rosy, so rose, mauve and berry shades are yours to compare together.", shade: "a cool rose lip", palette: "cool" },
  "cool+deep": { sentence: "Berry is common ground here: one of you can wear it rosy and the other rich.", shade: "a berry lip stain", palette: "deep" },
  "cool+soft": { sentence: "Your palettes sit close around rose and mauve, so swapping lip shades could be fun.", shade: "a rosy mauve lip", palette: "soft" },
  "cool+warm": { sentence: "One of you leans rosy and one golden, which gives you two different takes on the same look to compare.", shade: "a rosy peach blush, somewhere in between", palette: "soft" },
  "deep+deep": { sentence: "You both landed on Deep & dramatic, so plum, berry and espresso shades are a shared playground.", shade: "a plum lip", palette: "deep" },
  "deep+soft": { sentence: "One of you goes dramatic and one everyday, and a sheer berry can work as a quiet or a bold choice.", shade: "a sheer berry tint", palette: "deep" },
  "deep+warm": { sentence: "Your palettes meet around earthy richness: think brick, spice and warm brown.", shade: "a brick-brown lip", palette: "warm" },
  "soft+soft": { sentence: "You both landed on Soft & everyday, so dusty rose and muted mauve are easy ground to explore together.", shade: "a dusty rose lip", palette: "soft" },
  "soft+warm": { sentence: "One of you likes muted neutrals and one golden tones, and a soft peach-rose sits nicely between them.", shade: "a muted peach blush", palette: "warm" },
  "warm+warm": { sentence: "You both landed on Warm & golden, so peach, honey and coral shades are yours to compare together.", shade: "a honey-peach blush", palette: "warm" },
};
export function pairCopy(a: ColorMoodId, b: ColorMoodId): PairCopy {
  return PAIR_COPY[[a, b].sort().join("+")];
}
