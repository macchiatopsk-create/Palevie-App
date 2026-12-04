import { COLOR_MOODS,isColorMood,isColorHex,type ColorMoodId } from "./colorDiscovery";
import { readStoredJson,safeStorage } from "./safeStorage";
export const DISCOVERY_KEY="palevie-color-discovery-v1";
export const DISCOVERY_EVENT="palevie-discovery-changed";
export type PaletteFeedback="yes"|"no"|"unsure"|null;
export type DiscoveryPreferences={mood:ColorMoodId|null;feedback:PaletteFeedback;likedColors:string[];rejectedColors:string[];source:"mood"|"drape"|null;updatedAt:string};
export function normalizeDiscovery(value:unknown):DiscoveryPreferences{
  const r=value&&typeof value==="object"&&!Array.isArray(value)?value as Record<string,unknown>:{};
  const colors=(v:unknown)=>Array.isArray(v)?Array.from(new Set(v.filter(isColorHex).map(x=>x.toUpperCase()))).slice(0,4):[];
  return {mood:isColorMood(r.mood)?r.mood:null,feedback:["yes","no","unsure"].includes(String(r.feedback))?r.feedback as PaletteFeedback:null,likedColors:colors(r.likedColors),rejectedColors:colors(r.rejectedColors),source:r.source==="mood"||r.source==="drape"?r.source:null,updatedAt:typeof r.updatedAt==="string"?r.updatedAt.slice(0,40):""};
}
export function loadDiscoveryPreferences(){return normalizeDiscovery(readStoredJson(DISCOVERY_KEY));}
export function saveDiscoveryPreferences(patch:Partial<DiscoveryPreferences>){
  const next=normalizeDiscovery({...loadDiscoveryPreferences(),...patch,updatedAt:new Date().toISOString()});
  safeStorage.setItem(DISCOVERY_KEY,JSON.stringify(next));
  if(typeof window!=="undefined")window.dispatchEvent(new Event(DISCOVERY_EVENT));
  return next;
}
export function clearDiscoveryPreferences(){safeStorage.removeItem(DISCOVERY_KEY);if(typeof window!=="undefined")window.dispatchEvent(new Event(DISCOVERY_EVENT));}
export function preferredDiscoveryColors(preferences:DiscoveryPreferences):string[]{
  if(preferences.source==="drape")return preferences.likedColors.filter(c=>!preferences.rejectedColors.includes(c));
  if(preferences.feedback==="no"||!preferences.mood)return [];
  return [...COLOR_MOODS[preferences.mood].colors];
}
/** An old link must not bring back a mood the person already answered "Not really" to. */
export function usablePaletteMood(preferences:DiscoveryPreferences,paletteMood?:ColorMoodId|null):paletteMood is ColorMoodId{
  return Boolean(paletteMood)&&!(preferences.feedback==="no"&&preferences.mood===paletteMood);
}
export type FashionPalette={colors:string[];label:string;toneId:string;source:"palette"|"drape"|"mood"};
/** Colors, label and saved-item tone for Shop fashion, all from ONE source. A palette handed over by a result card wins and is never stored as a preference. */
export function fashionPalette(preferences:DiscoveryPreferences,paletteMood?:ColorMoodId|null):FashionPalette|null{
  if(usablePaletteMood(preferences,paletteMood))return {colors:[...COLOR_MOODS[paletteMood].colors],label:COLOR_MOODS[paletteMood].label,toneId:`mood:${paletteMood}`,source:"palette"};
  const colors=preferredDiscoveryColors(preferences);
  if(!colors.length)return null;
  if(preferences.source==="drape")return {colors,label:"Your draping picks",toneId:"drape",source:"drape"};
  return {colors,label:preferences.mood?COLOR_MOODS[preferences.mood].label:"Your chosen colors",toneId:preferences.mood?`mood:${preferences.mood}`:"mood",source:"mood"};
}
/** Colors Shop compares products against: a palette handed over by a result card (this visit only) wins over saved preferences. */
export function shopReferenceColors(preferences:DiscoveryPreferences,paletteMood?:ColorMoodId|null):string[]{
  return usablePaletteMood(preferences,paletteMood)?[...COLOR_MOODS[paletteMood].colors]:preferredDiscoveryColors(preferences);
}
/** Phrase for where fashion colors came from. A card/shared palette is never described as something the person chose. */
export function fashionSourceCopy(source:FashionPalette["source"]):string{
  return source==="drape"?"the colors you picked while comparing swatches":source==="palette"?"this palette's colors":"the colors you chose in the quiz";
}
