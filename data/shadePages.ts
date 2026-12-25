/**
 * Hand-written shade pages. One page answers one question.
 * Every sentence is written for its own page: scripts/test-shade-pages.cjs fails
 * when two pages share wording, and checks each color statement below against
 * the recorded swatch values (temperature, alternatives and visible traits).
 */
import { blushShadePages } from "./shadePagesBlush";
import { glossShadePages } from "./shadePagesGloss";
import { lipOilShadePages } from "./shadePagesLipOil";

export type ShadeTemperature = "cool" | "neutral" | "warm";
export type ShadeTrait = "lighter" | "deeper" | "brighter" | "softer" | "pinker" | "peachier";
export type ShadeAlternative = {
  id: string;
  /** The shade on this page that the difference is described against. */
  against: string;
  /** Must equal what lib/shades.ts derives from the two swatches. */
  traits: ShadeTrait[];
  note: string;
};
export type ShadePage = {
  slug: string;
  type: "single" | "versus" | "season";
  heading: string;
  title: string;
  description: string;
  published: string;
  /** Short line for the index, related links and the preview image. */
  teaser: string;
  /** The direct answer. Its first two sentences answer the question. */
  answer: string;
  /** Catalog ids shown as swatches. */
  shades: string[];
  temperatures: Record<string, ShadeTemperature>;
  detailHeading: string;
  detail: string[];
  method: string[];
  /** Adds the shared paragraph about what a swatch cannot show, so `method` holds only page-specific facts. */
  sharedLimits?: true;
  suits: string;
  skip: string;
  alternatives: ShadeAlternative[];
  buy: { productId: string; label: string; note: string };
  /** Season page whose reference palette has a color near these swatches. */
  season: { slug: string; name: string };
  related: [string, string];
};

const firstShadePages: ShadePage[] = [
  {
    slug: "rare-beauty-soft-pinch-joy",
    type: "single",
    heading: "Is Rare Beauty Soft Pinch Joy cool or warm?",
    title: "Is Rare Beauty Joy Blush Cool or Warm? | Palevie",
    description: "Joy reads warm on Rare Beauty’s digital swatch: a clear, bright coral. See the swatch, who may want to skip it and the closest softer or pinker shades.",
    published: "2026-12-25",
    teaser: "Warm, clear coral",
    answer: "Joy reads warm on the brand’s digital swatch. It is a clear, bright coral that leans toward orange more than most Soft Pinch liquid blushes Palevie has measured.",
    shades: ["rare-pinch-09"],
    temperatures: { "rare-pinch-09": "warm" },
    detailHeading: "What the Joy swatch looks like",
    detail: [
      "Think coral with plenty of color left in it, neither dusty nor brown. Lightness sits in the middle of the range, so the punch comes from how saturated it is and not from depth.",
      "It is warm, though not the most orange option: Virtue and Love sit further that way, with Love also much deeper.",
    ],
    method: [
      "The chip above is the median color from the middle of Rare Beauty’s own small swatch image for Joy. “Warm” compares its hue with the middle hue of the measured blushes; it has to sit clearly to the orange side to earn the label.",
      "A flat chip cannot show finish or sheerness, how much you apply, or what happens over your skin. Your phone screen also shifts color, especially with night mode on.",
    ],
    suits: "Pick Joy if you want cheeks that visibly read coral, or your current blush looks too pink or too quiet for the look you are after.",
    skip: "Skip it if you prefer rose, mauve or barely-there color. This is not a whisper-soft flush color.",
    alternatives: [
      { id: "rare-pinch-06", against: "rare-pinch-09", traits: ["softer"], note: "Virtue keeps the coral direction and almost the same lightness, with the volume turned down." },
      { id: "rare-pinch-04", against: "rare-pinch-09", traits: ["softer", "pinker"], note: "Happy moves clearly toward pink and is a little less intense." },
      { id: "rare-pinch-05", against: "rare-pinch-09", traits: ["deeper", "softer"], note: "Worth is a notch darker and much quieter, closer to a terracotta rose." },
    ],
    buy: { productId: "rare-pinch-09", label: "Choose Joy on Amazon", note: "The listing covers the Soft Pinch family, so check that Joy is selected." },
    season: { slug: "bright-spring", name: "Bright Spring" },
    related: ["rare-beauty-happy-vs-joy", "rare-beauty-soft-pinch-hope"],
  },
  {
    slug: "rare-beauty-soft-pinch-hope",
    type: "single",
    heading: "Is Rare Beauty Soft Pinch Hope cool or warm?",
    title: "Is Rare Beauty Hope Blush Cool or Warm? | Palevie",
    description: "Hope reads neutral on Rare Beauty’s digital swatch, leaning slightly to the pink side. Compare it with Stockholm, Adore and Bliss before choosing.",
    published: "2026-12-25",
    teaser: "Neutral rose pink",
    answer: "Hope reads neutral on the brand’s digital swatch, so it is neither a plainly cool pink nor a peach. If you have to lean one way, it tips a little toward the rosy side.",
    shades: ["rare-pinch-01"],
    temperatures: { "rare-pinch-01": "neutral" },
    detailHeading: "Why it gets called both",
    detail: [
      "Hope sits close to the line. Put it beside Joy and it looks pink and cool; put it beside a berry such as Spirited and the same chip suddenly seems warm.",
      "On screen it is a medium-light rose with moderate strength: present, but a long way from hot pink.",
    ],
    method: [
      "Palevie sampled the center of the Hope swatch picture published by Rare Beauty and placed its hue among the other measured blushes. Shades near the middle are called neutral instead of being pushed to a side.",
      "That tells you about a picture of a swatch. It says nothing reliable about finish, wear, or how the pigment mixes with your own complexion, and two screens may disagree.",
    ],
    suits: "Hope fits someone after an easy rose that does not commit to orange or blue, including a first liquid blush when you are unsure which way to go.",
    skip: "Look elsewhere if you specifically want peach warmth, a sharp cool pink, or depth that shows as a statement.",
    alternatives: [
      { id: "merit-flush-shade-02", against: "rare-pinch-01", traits: [], note: "MERIT’s Stockholm lands almost on top of it on screen. Its value comes from a swatch photo, and the cream balm format differs." },
      { id: "rare-pinch-03", against: "rare-pinch-01", traits: ["peachier"], note: "Adore shifts a small step toward peach at a similar strength." },
      { id: "rare-pinch-02", against: "rare-pinch-01", traits: ["peachier"], note: "Bliss goes a bit further into peach than Adore does." },
    ],
    buy: { productId: "rare-pinch-01", label: "Choose Hope on Amazon", note: "Amazon may open on another color in the range; select Hope before adding it." },
    season: { slug: "cool-summer", name: "Cool Summer" },
    related: ["rare-beauty-soft-pinch-joy", "best-blush-for-soft-autumn"],
  },
  {
    slug: "rare-beauty-happy-vs-joy",
    type: "versus",
    heading: "Rare Beauty Happy vs Joy: which blush shade?",
    title: "Rare Beauty Happy vs Joy Blush Compared | Palevie",
    description: "Happy is the pinker of the two; Joy is brighter and more coral. Side-by-side digital swatches, who each suits and close alternatives.",
    published: "2026-12-25",
    teaser: "Pink versus bright coral",
    answer: "Choose Happy for pink and Joy for coral: that is the difference you can actually see. Joy is also the stronger, warmer color, while the two are about equally light.",
    shades: ["rare-pinch-04", "rare-pinch-09"],
    temperatures: { "rare-pinch-04": "neutral", "rare-pinch-09": "warm" },
    detailHeading: "Side by side",
    detail: [
      "Happy looks like a fresh mid pink. Next to Joy it can seem cool, yet against the whole measured blush range it lands in the neutral zone.",
      "Joy adds orange and saturation. In a thin layer the gap may shrink, so compare them by color family first and intensity second.",
    ],
    method: [
      "Both values come from Rare Beauty’s digital swatch pictures, sampled the same way, which makes them fair to set against each other.",
      "Neither picture records texture or how sheer a dot becomes once blended. Real cheeks and uncalibrated displays can narrow or widen the gap you see here.",
      "The Amazon entry recorded for Happy is the 0.11 fl oz mini. Read the size line before comparing what you would be paying for.",
    ],
    suits: "Happy suits a pink-flush preference. Joy suits anyone who wants warmth that is obvious from across the room.",
    skip: "Pass on both when your goal is a brown-toned or muted cheek; these two stay lively.",
    alternatives: [
      { id: "merit-flush-shade-02", against: "rare-pinch-04", traits: ["softer"], note: "Stockholm by MERIT is a calmer version of the Happy direction, read from a photo swatch." },
      { id: "rare-pinch-06", against: "rare-pinch-09", traits: ["softer"], note: "Virtue answers the wish for Joy’s coral at lower intensity." },
      { id: "rare-pinch-01", against: "rare-pinch-04", traits: ["softer"], note: "Hope is the gentler rose if Happy feels like slightly too much." },
    ],
    buy: { productId: "rare-pinch-09", label: "Choose Happy or Joy on Amazon", note: "One button opens the Soft Pinch listing from its Joy page; switch to Happy there if pink won." },
    season: { slug: "warm-spring", name: "Warm Spring" },
    related: ["rare-beauty-soft-pinch-joy", "rare-beauty-soft-pinch-hope"],
  },
  {
    slug: "maybelline-lifter-gloss-ice-vs-reef",
    type: "versus",
    heading: "Maybelline Lifter Gloss Ice vs Reef",
    title: "Maybelline Lifter Gloss Ice vs Reef | Palevie",
    description: "Ice is the pale, nearly nude pink; Reef is visibly deeper and rosier. Compare Maybelline’s own shade chips and the nearest other glosses.",
    published: "2026-12-25",
    teaser: "Pale pink versus rose",
    answer: "Reef is the one that shows: it is clearly deeper and about twice as colorful as Ice on Maybelline’s shade chips. Ice reads as a pale, soft pink that stays close to nude.",
    shades: ["may-lifter-02", "may-lifter-03"],
    temperatures: { "may-lifter-02": "neutral", "may-lifter-03": "neutral" },
    detailHeading: "Where Ice and Reef part ways",
    detail: [
      "Their underlying hue is very similar, so this is not a cool-against-warm decision. It is mostly a question of how much pink you want on your mouth.",
      "Ice is faint enough that temperature is hard to call at all. Reef has enough color to judge and still sits in the middle of the lip shades measured here.",
    ],
    method: [
      "These two hex values are the ones Maybelline sets for the shade options on its Lifter Gloss product page; Palevie recorded them as written.",
      "A gloss is translucent, and a solid web chip is not. Expect your natural lip color to show through, and treat finish, shimmer and screen brightness as unknowns here.",
    ],
    suits: "Ice works for a barely-tinted shine over any eye look. Reef is the pick when you want the gloss itself to add a rosy color.",
    skip: "Leave Ice if pale pink tends to vanish or look chalky on you, and leave Reef if you want something that nobody would register as color.",
    alternatives: [
      { id: "elf-oil-01", against: "may-lifter-02", traits: ["pinker"], note: "e.l.f. Pink Quartz is the nearest pale option to Ice, turned slightly more pink. It is a lip oil, not this gloss." },
      { id: "may-lifter-10", against: "may-lifter-03", traits: ["softer"], note: "Opal, from the same Lifter line, is a more hushed take on Reef." },
      { id: "elf-oil-04", against: "may-lifter-02", traits: ["brighter", "peachier"], note: "e.l.f. Coral Fixation keeps things pale but nudges them toward peach." },
    ],
    buy: { productId: "may-lifter-03", label: "Choose Ice or Reef on Amazon", note: "The link lands on Reef’s Lifter Gloss listing. If you want Ice, change the shade before checkout." },
    season: { slug: "warm-spring", name: "Warm Spring" },
    related: ["rare-beauty-happy-vs-joy", "best-blush-for-soft-autumn"],
  },
  {
    slug: "best-blush-for-soft-autumn",
    type: "season",
    heading: "What is the best blush for soft autumn?",
    title: "Best Blush for Soft Autumn: 3 Measured Shades | Palevie",
    description: "Believe, MERIT Terracotta and Worth sit nearest Palevie’s soft autumn blush colors. See how rosy, earthy or peachy each one looks before choosing.",
    published: "2026-12-25",
    teaser: "Believe, Terracotta and Worth",
    answer: "Start with Rare Beauty Believe if you like a muted rose, or MERIT Terracotta if you want the earthier, golden side of soft autumn. Rare Beauty Worth is the lighter coral-rose between those ideas.",
    shades: ["rare-pinch-15", "merit-flush-shade-12", "rare-pinch-05"],
    temperatures: { "rare-pinch-15": "neutral", "merit-flush-shade-12": "warm", "rare-pinch-05": "neutral" },
    detailHeading: "How the three differ",
    detail: [
      "Believe is the closest measured match to the guide’s cinnamon rose, and it shares first place for soft terracotta. It is restrained and medium in depth, with no orange push.",
      "MERIT Terracotta is nearest to muted peach and is the only one of the three that reads warm. Worth is close to that same peach but looks a little pinker.",
    ],
    method: [
      "“Best” here means nearest on screen to the three blush colors in Palevie’s soft autumn guide: muted peach, cinnamon rose and soft terracotta. It is a styling shortlist, not a ranking of quality or wear.",
      "Believe and Worth are sampled from Rare Beauty’s digital swatches. Terracotta comes from a MERIT swatch photograph, where light and texture make the number rougher. None of them predicts the finish or result on your face.",
    ],
    suits: "This shortlist is for people who already like soft autumn’s dusty, earthy direction, whether or not a consultant has ever given them that label.",
    skip: "Ignore it if clear bubblegum pinks or cold berries are what flatter your mirror comparisons. A season name should not overrule what you see.",
    alternatives: [
      { id: "rare-pinch-14", against: "rare-pinch-05", traits: ["pinker"], note: "Encourage is nearly Worth’s twin in depth, swung toward pink." },
      { id: "merit-flush-shade-01", against: "rare-pinch-05", traits: ["deeper"], note: "MERIT Beverly Hills offers a somewhat darker version of Worth’s color, taken from a photo swatch." },
      { id: "rare-pinch-06", against: "rare-pinch-05", traits: ["lighter", "peachier"], note: "Virtue is the airier, more apricot route." },
    ],
    buy: { productId: "rare-pinch-15", label: "Choose Believe on Amazon", note: "Believe leads because it sits near two of the guide colors. Confirm the shade name on the listing." },
    season: { slug: "soft-autumn", name: "Soft Autumn" },
    related: ["rare-beauty-soft-pinch-hope", "maybelline-lifter-gloss-ice-vs-reef"],
  },
];

export const shadePages: ShadePage[] = [...firstShadePages, ...blushShadePages, ...glossShadePages, ...lipOilShadePages];

export function shadePage(slug: string): ShadePage | undefined {
  return shadePages.find(page => page.slug === slug);
}
