import { expandedShades } from "./expandedShades";
import {additionalShopProducts,expandedRetailerOffers,ILLUSTRATIVE_TRYON_COLORS} from "./shopExpansion";
import {megaCatalogProducts,EXISTING_BRAND_FAMILY_PAGES,brandOffer} from "./megaCatalog";
import {ADDITIONAL_ILLUSTRATIVE_TINTS,ADDITIONAL_TRYON_SHADES} from "./tryOnShadePalette";
import {BRAND_DESCRIBED_HUES} from "./brandDescribedHues";
import {RARE_BEAUTY_PIXEL_REFERENCES} from "./rareBeautyPixelReferences";
import {MERIT_PHOTO_SWATCHES} from "./meritPhotoSwatches";
import { researchedAmazonAsins } from "./researchedAmazonAsins";
import {verifiedShadeColors} from "./verifiedShadeColors";
import {verifiedSingleShadeProducts,verifiedAmazonOffersForExisting,verifiedNailShades} from "./verifiedSingleShades";
import {VERIFIED_GLOSSIER_CLOUD_PAINT_SWATCHES,VERIFIED_RARE_BOUNCY_SWATCHES,verifiedFinderProducts,type VerifiedFinderPromotion} from "./verifiedFinderShades";
import { CatalogProduct, ProductOffer } from "@/lib/types";

/**
 * Seed catalog: real branded retail products only; shades are illustrative,
 * not measured swatches. Exact verified Amazon pages are distinguished from
 * unverified shade-search links in the shop, rather than concealing variety.
 */
const seedCatalogProducts: CatalogProduct[] = [
  {
    id: "rmd-jlt-06", brand: "rom&nd", name: "Juicy Lasting Tint · 06 Figfig", category: "makeup", subcategory: "lip",
    description: "Glassy plum-rose tint that lasts through coffee.", colorHex: "#B04A60", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-jlt-06", retailer: "amazon", url: "https://www.amazon.com/dp/B081S1D7BP", priceLabel: "$11", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-jlt-09", brand: "rom&nd", name: "Juicy Lasting Tint · 09 Litchi Coral", category: "makeup", subcategory: "lip",
    description: "Juicy warm coral with a syrupy shine.", colorHex: "#E8705F", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-jlt-09", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+juicy+lasting+tint+09+litchi+coral", priceLabel: "$11", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-jlt-12", brand: "rom&nd", name: "Juicy Lasting Tint · 12 Cherry Bomb", category: "makeup", subcategory: "lip",
    description: "Vivid cherry red, high-impact finish.", colorHex: "#C22B3C", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-jlt-12", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+juicy+lasting+tint+12+cherry+bomb", priceLabel: "$11", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-jlt-25", brand: "rom&nd", name: "Juicy Lasting Tint · 25 Bare Grape", category: "makeup", subcategory: "lip",
    description: "Muted grape-mauve everyday shade.", colorHex: "#A05A6B", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-jlt-25", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+juicy+lasting+tint+25+bare+grape", priceLabel: "$11", currency: "USD", affiliateReady: true }],
  },
  {
    id: "ppr-ink-17", brand: "Peripera", name: "Ink the Velvet · 17 Rosy Nude", category: "makeup", subcategory: "lip",
    description: "Soft rosy nude velvet, MLBB classic.", colorHex: "#B96A72", tags: ["k-beauty"],
    offers: [{ id: "of-ppr-ink-17", retailer: "amazon", url: "https://www.amazon.com/s?k=peripera+ink+the+velvet+17+rosy+nude", priceLabel: "$9", currency: "USD", affiliateReady: true }],
  },
  {
    id: "ppr-ink-08", brand: "Peripera", name: "Ink the Velvet · 08 Sellout Red", category: "makeup", subcategory: "lip",
    description: "Warm tomato red that flatters tan skin.", colorHex: "#D0382E", tags: ["k-beauty"],
    offers: [{ id: "of-ppr-ink-08", retailer: "amazon", url: "https://www.amazon.com/s?k=peripera+ink+the+velvet+08+sellout+red", priceLabel: "$9", currency: "USD", affiliateReady: true }],
  },
  {
    // Preserve the legacy ID for wishlists: original Peri's Ink Velvet Pure Peach was #12, not #33.
    // Current Ink Velvet #33 is Pure Red; do not substitute the wrong shade/line.
    id: "ppr-ink-33", brand: "Peripera", name: "Peri's Ink the Velvet · 12 Pure Peach (Legacy)", category: "makeup", subcategory: "lip",
    description: "Legacy peach shade; exact US Amazon item and present availability are unverified.", colorHex: "#E58A78", tags: ["k-beauty", "shade-unverified"],
    offers: [{ id: "of-ppr-ink-33", retailer: "amazon", url: "https://www.amazon.com/s?k=peripera+peri%27s+ink+the+velvet+12+pure+peach", currency: "USD", affiliateReady: false }],
  },
  {
    id: "mbl-vinyl-peachy", brand: "Maybelline", name: "SuperStay Vinyl Ink · Peachy", category: "makeup", subcategory: "lip",
    description: "16-hour vinyl shine in juicy peach.", colorHex: "#E9765B", tags: ["k-beauty"],
    offers: [{ id: "of-mbl-vinyl-peachy", retailer: "amazon", url: "https://www.amazon.com/s?k=maybelline+superstay+vinyl+ink+peachy", priceLabel: "$10", currency: "USD", affiliateReady: true }],
  },
  {
    id: "mbl-matte-lover", brand: "Maybelline", name: "SuperStay Matte Ink · Lover", category: "makeup", subcategory: "lip",
    description: "Transfer-proof mauve-pink matte.", colorHex: "#B85C77", tags: ["k-beauty"],
    offers: [{ id: "of-mbl-matte-lover", retailer: "amazon", url: "https://www.amazon.com/s?k=maybelline+superstay+matte+ink+lover", priceLabel: "$10", currency: "USD", affiliateReady: true }],
  },
  {
    id: "elf-lipoil-rose", brand: "e.l.f.", name: "Glow Reviver Lip Oil · Rose Envy", category: "makeup", subcategory: "lip",
    description: "Sheer rose gloss-oil, comfy wear.", colorHex: "#C05A6E", tags: ["k-beauty"],
    offers: [{ id: "of-elf-lipoil-rose", retailer: "amazon", url: "https://www.amazon.com/dp/B0CMJZ8G6Y", priceLabel: "$8", currency: "USD", affiliateReady: true }],
  },
  {
    id: "nyx-smlc-istanbul", brand: "NYX", name: "Soft Matte Lip Cream · Istanbul", category: "makeup", subcategory: "lip",
    description: "Airy cool-pink whipped matte.", colorHex: "#E56A8C", tags: ["k-beauty"],
    offers: [{ id: "of-nyx-smlc-istanbul", retailer: "amazon", url: "https://www.amazon.com/s?k=nyx+soft+matte+lip+cream+istanbul", priceLabel: "$7", currency: "USD", affiliateReady: true }],
  },
  {
    id: "lng-balm-berry", brand: "Laneige", name: "Lip Glowy Balm · Berry", category: "makeup", subcategory: "lip",
    description: "Cushiony berry balm for daily glow.", colorHex: "#C96A7E", tags: ["k-beauty"],
    offers: [{ id: "of-lng-balm-berry", retailer: "amazon", url: "https://www.amazon.com/dp/B07DY2QRF6", priceLabel: "$18", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-cheek-peach", brand: "rom&nd", name: "Better Than Cheek · P01 Peach Whip", category: "makeup", subcategory: "blush",
    description: "Airy peach wash, no glitter.", colorHex: "#F5A58F", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-cheek-peach", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+better+than+cheek+peach+whip", priceLabel: "$13", currency: "USD", affiliateReady: true }],
  },
  {
    // The stable ID is retained for wishlists/analytics; public product identity is 07 Milky Peach, NOT Dried Rose.
    id: "ppr-sun-rose", brand: "Peripera", name: "Pure Blushed Sunshine Cheek · 07 Milky Peach", category: "makeup", subcategory: "blush",
    description: "Pale, milky peach powder blush. Digital shade reference pending verification.", tags: ["k-beauty", "shade-unverified"],
    offers: [{ id: "of-ppr-sun-rose", retailer: "amazon", url: "https://www.amazon.com/s?k=peripera+pure+blushed+sunshine+cheek+07+milky+peach", currency: "USD", affiliateReady: false }],
  },
  {
    id: "elf-putty-tahiti", brand: "e.l.f.", name: "Putty Blush · Tahiti", category: "makeup", subcategory: "blush",
    description: "Creamy dusty-rose putty blush.", colorHex: "#C87684", tags: ["k-beauty"],
    offers: [{ id: "of-elf-putty-tahiti", retailer: "amazon", url: "https://www.amazon.com/s?k=elf+putty+blush+tahiti", priceLabel: "$7", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rare-pinch-joy", brand: "Rare Beauty", name: "Soft Pinch Liquid Blush · Joy", category: "makeup", subcategory: "blush",
    description: "One dot of luminous peach joy.", colorHex: "#EE8A74", tags: ["k-beauty"],
    offers: [{ id: "of-rare-pinch-joy", retailer: "amazon", url: "https://www.amazon.com/dp/B08KFPVVXY", priceLabel: "$23", currency: "USD", affiliateReady: true }],
  },
  {
    id: "mln-baked-lum", brand: "Milani", name: "Baked Blush · Luminoso", category: "makeup", subcategory: "blush",
    description: "Cult peachy-gold baked glow.", colorHex: "#F09A7E", tags: ["k-beauty"],
    offers: [{ id: "of-mln-baked-lum", retailer: "amazon", url: "https://www.amazon.com/dp/B00518N2JC", priceLabel: "$10", currency: "USD", affiliateReady: true }],
  },
  {
    id: "nars-orgasm", brand: "NARS", name: "Blush · Orgasm", category: "makeup", subcategory: "blush",
    description: "The iconic peachy-pink shimmer.", colorHex: "#E98E7E", tags: ["k-beauty"],
    offers: [{ id: "of-nars-orgasm", retailer: "amazon", url: "https://www.amazon.com/dp/B000PVPEFU", priceLabel: "$32", currency: "USD", affiliateReady: true }],
  },
  {
    id: "clio-pro-01", brand: "CLIO", name: "Pro Eye Palette · 01 Simply Pink", category: "makeup", subcategory: "eyeshadow",
    description: "Rosy neutral 10-pan, buttery mattes.", colorHex: "#D8A0A8", tags: ["k-beauty"],
    offers: [{ id: "of-clio-pro-01", retailer: "amazon", url: "https://www.amazon.com/s?k=clio+pro+eye+palette+01+simply+pink", priceLabel: "$32", currency: "USD", affiliateReady: true }],
  },
  {
    id: "clio-pro-02", brand: "CLIO", name: "Pro Eye Palette · 02 Brown Choux", category: "makeup", subcategory: "eyeshadow",
    description: "Warm brown dailies with glitters.", colorHex: "#B08468", tags: ["k-beauty"],
    offers: [{ id: "of-clio-pro-02", retailer: "amazon", url: "https://www.amazon.com/s?k=clio+pro+eye+palette+02+brown+choux", priceLabel: "$32", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-btp-fog", brand: "rom&nd", name: "Better Than Palette · Dusty Fog Garden", category: "makeup", subcategory: "eyeshadow",
    description: "Smoky mauve-fog tones for cool eyes.", colorHex: "#A78B92", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-btp-fog", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+better+than+palette+dusty+fog+garden", priceLabel: "$25", currency: "USD", affiliateReady: true }],
  },
  {
    id: "elf-bite-rose", brand: "e.l.f.", name: "Bite Size Eyeshadow · Rose Water", category: "makeup", subcategory: "eyeshadow",
    description: "Mini rose quad, big payoff.", colorHex: "#D5A3A8", tags: ["k-beauty"],
    offers: [{ id: "of-elf-bite-rose", retailer: "amazon", url: "https://www.amazon.com/dp/B085P2FL8B", priceLabel: "$4", currency: "USD", affiliateReady: true }],
  },
  {
    id: "etude-wine", brand: "Etude", name: "Play Color Eyes · Wine Party", category: "makeup", subcategory: "eyeshadow",
    description: "Berry-wine tones for deep contrast.", colorHex: "#9A5A66", tags: ["k-beauty"],
    offers: [{ id: "of-etude-wine", retailer: "amazon", url: "https://www.amazon.com/s?k=etude+play+color+eyes+wine+party", priceLabel: "$22", currency: "USD", affiliateReady: true }],
  },
  {
    id: "ppr-mood-02", brand: "Peripera", name: "All Take Mood Palette · 02", category: "makeup", subcategory: "eyeshadow",
    description: "Everyday mauve-coral mood set.", colorHex: "#C89AA4", tags: ["k-beauty"],
    offers: [{ id: "of-ppr-mood-02", retailer: "amazon", url: "https://www.amazon.com/s?k=peripera+all+take+mood+palette+02", priceLabel: "$21", currency: "USD", affiliateReady: true }],
  },
  {
    id: "rmd-veil", brand: "rom&nd", name: "See-Through Veilighter · 01 Sun Kissed Veil", category: "makeup", subcategory: "highlighter",
    description: "Sheer pearl veil, glass-skin sheen.", colorHex: "#F4E3D8", tags: ["k-beauty"],
    offers: [{ id: "of-rmd-veil", retailer: "amazon", url: "https://www.amazon.com/s?k=romand+see+through+veilighter", priceLabel: "$14", currency: "USD", affiliateReady: true }],
  },
  {
    id: "elf-halo-fair", brand: "e.l.f.", name: "Halo Glow Liquid Filter · Fair", category: "makeup", subcategory: "highlighter",
    description: "Soft-focus glow booster drops.", colorHex: "#F2DCC8", tags: ["k-beauty"],
    offers: [{ id: "of-elf-halo-fair", retailer: "amazon", url: "https://www.amazon.com/s?k=elf+halo+glow+liquid+filter+fair", priceLabel: "$14", currency: "USD", affiliateReady: true }],
  },
  {
    id: "pf-butter-pearl", brand: "Physicians Formula", name: "Butter Highlighter · Pearl", category: "makeup", subcategory: "highlighter",
    description: "Creamy pearl butter glow.", colorHex: "#F3E6DC", tags: ["k-beauty"],
    offers: [{ id: "of-pf-butter-pearl", retailer: "amazon", url: "https://www.amazon.com/dp/B075K784FK", priceLabel: "$11", currency: "USD", affiliateReady: true }],
  },
  {
    id: "tirtir-21n", brand: "TIRTIR", name: "Mask Fit Red Cushion · 21N", category: "makeup", subcategory: "cushion",
    description: "Viral 72-hour wear cushion base.", colorHex: "#F0D2BC", tags: ["k-beauty"],
    offers: [{ id: "of-tirtir-21n", retailer: "amazon", url: "https://www.amazon.com/s?k=tirtir+mask+fit+red+cushion+21n", priceLabel: "$25", currency: "USD", affiliateReady: true }],
  },
  {
    id: "cosrx-snail", brand: "COSRX", name: "Advanced Snail 96 Mucin Essence", category: "skincare", subcategory: "serum",
    description: "Hydration-first glow essence.", tags: ["hydration", "gentle", "lightweight", "barrier"],
    offers: [{ id: "of-cosrx-snail", retailer: "amazon", url: "https://www.amazon.com/dp/B00PBX3L7K", priceLabel: "$14", currency: "USD", affiliateReady: true }],
  },
  {
    id: "boj-glow", brand: "Beauty of Joseon", name: "Glow Deep Serum", category: "skincare", subcategory: "serum",
    description: "Rice + alpha-arbutin brightening.", tags: ["brightening", "gentle", "lightweight"],
    offers: [{ id: "of-boj-glow", retailer: "amazon", url: "https://www.amazon.com/dp/B09DLFCB69", priceLabel: "$17", currency: "USD", affiliateReady: true }],
  },
  {
    id: "boj-sun", brand: "Beauty of Joseon", name: "Relief Sun SPF50+", category: "skincare", subcategory: "moisturizer",
    description: "Weightless daily sunscreen.", tags: ["spf", "lightweight", "gentle", "hydration"],
    offers: [{ id: "of-boj-sun", retailer: "amazon", url: "https://www.amazon.com/s?k=beauty+of+joseon+relief+sun", priceLabel: "$16", currency: "USD", affiliateReady: true }],
  },
  {
    id: "anua-toner", brand: "Anua", name: "Heartleaf 77% Soothing Toner", category: "skincare", subcategory: "toner",
    description: "Calming daily reset toner.", tags: ["gentle", "calming", "hydration", "fragrance-free"],
    offers: [{ id: "of-anua-toner", retailer: "amazon", url: "https://www.amazon.com/dp/B08CMS8P67", priceLabel: "$18", currency: "USD", affiliateReady: true }],
  },
  {
    id: "lng-sleep", brand: "Laneige", name: "Water Sleeping Mask", category: "skincare", subcategory: "moisturizer",
    description: "Overnight bounce-back hydration.", tags: ["hydration", "gentle"],
    offers: [{ id: "of-lng-sleep", retailer: "amazon", url: "https://www.amazon.com/s?k=laneige+water+sleeping+mask", priceLabel: "$29", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-cosrx-bha", brand: "COSRX", name: "BHA Blackhead Power Liquid", category: "skincare", subcategory: "toner",
    description: "Salicylic acid liquid for congested pores.", tags: ["bha", "strong-exfoliant", "lightweight", "smoother-looking"],
    offers: [{ id: "of-cosrx-bha", retailer: "amazon", url: "https://www.amazon.com/s?k=cosrx+bha+blackhead+power+liquid", priceLabel: "$22", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-some-aha", brand: "Some By Mi", name: "AHA BHA PHA 30 Days Miracle Toner", category: "skincare", subcategory: "toner",
    description: "Daily acid toner for texture and breakouts.", tags: ["aha", "bha", "strong-exfoliant", "smoother-looking"],
    offers: [{ id: "of-some-aha", retailer: "amazon", url: "https://www.amazon.com/s?k=some+by+mi+aha+bha+pha+toner", priceLabel: "$17", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-cosrx-reti", brand: "COSRX", name: "The Retinol 0.1 Cream", category: "skincare", subcategory: "serum",
    description: "Entry-strength retinol for fine lines and texture.", tags: ["retinoid", "smoother-looking", "cream"],
    offers: [{ id: "of-cosrx-reti", retailer: "amazon", url: "https://www.amazon.com/s?k=cosrx+the+retinol+0.1+cream", priceLabel: "$26", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-goodal-vitc", brand: "goodal", name: "Green Tangerine Vitamin C Dark Spot Serum · 30ml (Exosome)", category: "skincare", subcategory: "serum",
    description: "Vitamin C serum aimed at post-acne marks.", tags: ["vitamin-c", "brightening", "lightweight"],
    offers: [{ id: "of-goodal-vitc", retailer: "amazon", url: "https://www.amazon.com/s?k=goodal+green+tangerine+vita+c+serum", priceLabel: "$25", currency: "USD", affiliateReady: true }],
  },
  {
    // Mediheal's documented Phyto-Enzyme item is a peeling pad, not a verified
    // benzoyl-peroxide spot treatment. Keep this catalog ID pending identity review.
    id: "sk-mediheal-bp", brand: "Mediheal", name: "Phyto-Enzyme Blemish Spot Treatment (Unverified)", category: "skincare", subcategory: "serum",
    description: "Product identity and active ingredients are unverified. Do not treat as a benzoyl-peroxide product.", tags: ["identity-unverified"],
    offers: [{ id: "of-mediheal-bp", retailer: "amazon", url: "https://www.amazon.com/s?k=mediheal+phyto+enzyme+blemish+spot+treatment", currency: "USD", affiliateReady: false }],
  },
  {
    id: "sk-round-panthe", brand: "Round Lab", name: "1025 Dokdo Cream", category: "skincare", subcategory: "moisturizer",
    description: "Fragrance-free barrier cream for reactive days.", tags: ["barrier-support", "fragrance-free", "gentle", "calming", "cream"],
    offers: [{ id: "of-round-panthe", retailer: "amazon", url: "https://www.amazon.com/s?k=round+lab+1025+dokdo+cream", priceLabel: "$21", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-round-sun", brand: "Round Lab", name: "Birch Juice Moisturizing Sun Cream", category: "skincare", subcategory: "sunscreen",
    description: "No white cast, no fragrance — the daily one most people stick with.", tags: ["spf", "fragrance-free", "gentle", "lightweight", "hydration"],
    offers: [{ id: "of-round-sun", retailer: "amazon", url: "https://www.amazon.com/s?k=round+lab+birch+juice+sun+cream", priceLabel: "$19", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-illiyoon-cream", brand: "Illiyoon", name: "Ceramide Ato Concentrate Cream", category: "skincare", subcategory: "moisturizer",
    description: "Unscented ceramide cream that works on face and body.", tags: ["barrier-support", "fragrance-free", "gentle", "hydration", "cream"],
    offers: [{ id: "of-illiyoon-cream", retailer: "amazon", url: "https://www.amazon.com/dp/B077RTL1HJ", priceLabel: "$16", currency: "USD", affiliateReady: true }],
  },
  {
    id: "sk-cosrx-patch", brand: "COSRX", name: "Acne Pimple Master Patch", category: "skincare", subcategory: "treatment",
    description: "Hydrocolloid patches for an overnight spot.", tags: ["gentle", "fragrance-free", "smoother-looking"],
    offers: [{ id: "of-cosrx-patch", retailer: "amazon", url: "https://www.amazon.com/dp/B01LWCQR59", priceLabel: "$6", currency: "USD", affiliateReady: true }],
  },
  {
    id: "mk-laneige-balm", brand: "Laneige", name: "Lip Sleeping Mask", category: "makeup", subcategory: "lip",
    description: "Overnight lip treatment mask for dry, flaky lips.", colorHex: "#E8C9BE",
    tags: ["balm", "fragrance-free", "gentle"],
    offers: [{ id: "of-laneige-balm", retailer: "amazon", url: "https://www.amazon.com/dp/B07XXPHQZK", priceLabel: "$24", currency: "USD", affiliateReady: true }],
  },
  {
    id: "mk-thesaem-stick", brand: "the SAEM", name: "Cover Perfection Concealer Stick", category: "makeup", subcategory: "base",
    description: "Matte stick for covering a single spot, not a whole face.", colorHex: "#D9AE8E",
    tags: ["soft-matte", "lightweight"],
    offers: [{ id: "of-thesaem-stick", retailer: "amazon", url: "https://www.amazon.com/s?k=the+saem+cover+perfection+concealer+stick", priceLabel: "$9", currency: "USD", affiliateReady: true }],
  },
];

const OFFICIAL_STORE_OFFERS: Readonly<Record<string, ProductOffer>> = {
  "elf-lipoil-rose": {
    id: "of-elf-lipoil-rose-official", retailer: "official",
    url: "https://www.elfcosmetics.com/products/glow-reviver-lip-oil?Color=Rose+Envy+-+Rosewood",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "cosrx-snail": {
    id: "of-cosrx-snail-official", retailer: "official",
    url: "https://www.cosrx.com/products/advanced-snail-96-mucin-power-essence",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "boj-glow": {
    id: "of-boj-glow-official", retailer: "official",
    url: "https://beautyofjoseon.com/products/glow-deep-serum-rice-alpha-arbutin",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "anua-toner": {
    id: "of-anua-toner-official", retailer: "official",
    url: "https://anua.com/products/heartleaf-77-soothing-toner",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "mk-laneige-balm": {
    id: "of-laneige-balm-official", retailer: "official",
    url: "https://us.laneige.com/products/lip-sleeping-mask",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "tirtir-21n": {
    id: "of-tirtir-21n-official", retailer: "official",
    url: "https://tirtir.global/products/mask-fit-red-cushion",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
  "rare-pinch-joy": {
    id: "of-rare-pinch-joy-official", retailer: "official",
    url: "https://www.rarebeauty.com/products/soft-pinch-liquid-blush",
    affiliateReady: false, lastCheckedAt: "2026-11-03",
  },
};

const VERIFIED_AMAZON_PRODUCT_IDS = new Set([
  "rmd-jlt-06",
  // Bare Grape ASIN B09242GH8Q currently resolves to a different shade; do not list it as verified.
  "elf-lipoil-rose",
  "lng-balm-berry",
  "mln-baked-lum",
  "nars-orgasm",
  "elf-bite-rose",
  "pf-butter-pearl",
  "cosrx-snail",
  "boj-glow",
  "anua-toner",
  "sk-illiyoon-cream",
  "sk-cosrx-patch",
  "mk-laneige-balm",
  "sk-cosrx-bha",
  "rmd-jlt-09",
  "ppr-ink-17",
  "ppr-ink-08",
  "elf-halo-fair",
  "tirtir-21n",
  "lng-sleep",
  "sk-some-aha",
  "sk-round-panthe",
  "clio-pro-02",
  "rmd-jlt-12",
  "rmd-jlt-25",
  "mbl-vinyl-peachy",
  "sk-round-sun",
  "sk-goodal-vitc",
  "sk-cosrx-reti",
  "rmd-btp-fog",
  "rmd-veil",
  "nyx-smlc-istanbul",
  "rare-pinch-joy",
  "mbl-matte-lover",
  "elf-putty-tahiti",
]);

/**
 * Without PA-API approval, manually verified product pages have a separate
 * direct-link badge. Search results remain browseable, without false claims
 * that a particular shade is currently in stock at a specific listing.
 */
// Keep every seed item browseable, but reserve the verified badge and direct-buy
// wording for exact Amazon product URLs vetted separately.
// Seed records duplicate shade names with brand-hosted digital references.
// Their pixels should agree. Neither swatch guarantees real on-skin payoff.
/** Only explicit, measured official screen-swatches can gain this evidence tier.
 * Preserve product/retailer IDs while removing stale conceptual tags.
 */
function withMeasuredRareSwatch(product:CatalogProduct):CatalogProduct{
  const ref=RARE_BEAUTY_PIXEL_REFERENCES[product.id];
  if(!ref)return product;
  const tags=product.tags.filter(t=>
    t!=="shade-unverified"&&t!=="illustrative-preview"&&t!=="conceptual-tone"
    &&t!=="brand-described-reference"&&t!=="brand-digital-swatch"
    &&!t.startsWith("brand-description-source:")&&!t.startsWith("shade-source:")
  );
  return {...product,colorHex:ref.hex,
    tags:[...tags,"brand-digital-swatch","shade-source:"+ref.source,
      "digital-sample-method:center34-opaque-rgb-median"]};
}
/** Official photo-derived screen color, not a measured cosmetic or exact skin match. */
function withReviewedMeritPhoto(product:CatalogProduct):CatalogProduct{
  const ref=MERIT_PHOTO_SWATCHES[product.id];
  if(!ref?.applied)return product;
  const tags=product.tags.filter(t=>t!=="illustrative-preview"&&t!=="conceptual-tone"
    &&t!=="brand-described-reference"&&t!=="brand-digital-swatch"
    &&!t.startsWith("brand-description-source:")&&!t.startsWith("shade-source:"));
  return {...product,colorHex:ref.hex,
    tags:[...tags,"brand-photo-reference","shade-source:"+ref.source,
      "photo-sample-method:"+ref.method]};
}
/** Official brand-digital swatch promotion for existing catalog items (no duplicate Shop cards). */
function withVerifiedFinderSwatch(product:CatalogProduct,ref:VerifiedFinderPromotion):CatalogProduct{
  const tags=product.tags.filter(t=>
    t!=="shade-unverified"&&t!=="illustrative-preview"&&t!=="conceptual-tone"
    &&t!=="brand-described-reference"&&t!=="brand-digital-swatch"
    &&!t.startsWith("brand-description-source:")&&!t.startsWith("shade-source:")
  );
  const methodTag=ref.method==="sampled-official-swatch-image"
    ?"digital-sample-method:center34-opaque-rgb-median"
    :"digital-sample-method:official-css-swatch";
  return {...product,colorHex:ref.hex,
    description:"Brand digital swatch reference recorded on "+ref.recordedOn+". Screen color varies from real skin payoff.",
    tags:[...tags,"brand-digital-swatch","shade-source:"+ref.source,"shade-recorded-on:"+ref.recordedOn,methodTag,"shade-finder-expansion"]};
}
const SEED_REFERENCE_ALIAS:Readonly<Record<string,string>>={
  "elf-lipoil-rose":"elf-oil-03",
  "rare-pinch-joy":"rare-pinch-09",
};
export const catalogProducts: CatalogProduct[] = [
  ...seedCatalogProducts.map(product => ({
    ...product,
    ...(SEED_REFERENCE_ALIAS[product.id]&&verifiedShadeColors[SEED_REFERENCE_ALIAS[product.id]]?{
      colorHex:verifiedShadeColors[SEED_REFERENCE_ALIAS[product.id]].hex,
      tags:[...product.tags,"brand-digital-swatch",
        "shade-source:"+verifiedShadeColors[SEED_REFERENCE_ALIAS[product.id]].source],
    }:{}),
    offers: [
      ...product.offers.map(offer => {
        if(offer.retailer!=="amazon")return offer;
        const asin=researchedAmazonAsins[product.id];
        const url=asin ? `https://www.amazon.com/dp/${asin}` : offer.url;
        const direct=VERIFIED_AMAZON_PRODUCT_IDS.has(product.id)
          && /^https:\/\/(?:www\.)?amazon\.com\/dp\/[A-Z0-9]{10}\/??$/i.test(url);
        return { ...offer, url, affiliateReady:direct, priceLabel:undefined, priceCents:undefined };
      }),
      ...(OFFICIAL_STORE_OFFERS[product.id]?[{...OFFICIAL_STORE_OFFERS[product.id],reviewedDirect:true,exactShade:product.id==="elf-lipoil-rose"}]:[]),
      ...expandedRetailerOffers(product),
      ...(EXISTING_BRAND_FAMILY_PAGES[product.id]?[brandOffer(product.id,EXISTING_BRAND_FAMILY_PAGES[product.id])]:[]),
    ],
  })),
  ...expandedShades.map(product => {
    const asin=researchedAmazonAsins[product.id];
    const rareBouncyRef=VERIFIED_RARE_BOUNCY_SWATCHES[product.id];
    const base=rareBouncyRef?withVerifiedFinderSwatch(product,rareBouncyRef):product;
    const isElfReread=product.id==="elf-oil-08"||product.id==="elf-oil-10";
    return {
      ...base,
      // Explicitly illustrative colors unlock comparison without claiming a
      // verified manufacturer shade swatch or a physical shade match.
      colorHex:rareBouncyRef?rareBouncyRef.hex:(base.colorHex??ILLUSTRATIVE_TRYON_COLORS[base.id]??ADDITIONAL_ILLUSTRATIVE_TINTS[base.id]),
      tags:rareBouncyRef
        ?base.tags
        :isElfReread
          ?[...base.tags,"shade-recorded-on:2026-12-29","digital-sample-method:lower-middle-opaque-lum-10-45-rgb-median"]
          :!base.colorHex&&!ILLUSTRATIVE_TRYON_COLORS[base.id]&&ADDITIONAL_ILLUSTRATIVE_TINTS[base.id]?[...base.tags.filter(tag=>tag!=="shade-unverified"),"illustrative-preview","conceptual-tone"]:base.tags,
      offers:[
        ...base.offers.map(offer=>asin?{...offer,url:`https://www.amazon.com/dp/${asin}`,affiliateReady:true,priceLabel:undefined}:offer),
        ...expandedRetailerOffers(base),
      ...(EXISTING_BRAND_FAMILY_PAGES[base.id]?[brandOffer(base.id,EXISTING_BRAND_FAMILY_PAGES[base.id])]:[]),
      ],
    };
  }),
  ...additionalShopProducts.map(product=>({...product,offers:[...product.offers,...verifiedAmazonOffersForExisting(product.id)]})),
  ...verifiedSingleShadeProducts,
  ...verifiedNailShades,
  ...verifiedFinderProducts,
  ...megaCatalogProducts.map(product=>{
    if(product.id.startsWith("rare-lip-oil-")&&RARE_BEAUTY_PIXEL_REFERENCES[product.id])return withMeasuredRareSwatch(product);
    const described=BRAND_DESCRIBED_HUES[product.id];
    if(described){
      return {...product,colorHex:described.illustrativeHex,
        tags:[...product.tags.filter(tag=>tag!=="shade-unverified"),"illustrative-preview",
          "brand-described-reference","brand-description-source:"+described.source]};
    }
    const tint=ADDITIONAL_ILLUSTRATIVE_TINTS[product.id];
    if(product.colorHex||!tint)return product;
    return {...product,colorHex:tint,tags:[...product.tags.filter(tag=>tag!=="shade-unverified"),"illustrative-preview","conceptual-tone"]};
  }),
  ...ADDITIONAL_TRYON_SHADES.map(product=>{
    if(product.id.startsWith("rare-lip-oil-")&&RARE_BEAUTY_PIXEL_REFERENCES[product.id])return withMeasuredRareSwatch(product);
    if(MERIT_PHOTO_SWATCHES[product.id]?.applied)return withReviewedMeritPhoto(product);
    if(VERIFIED_GLOSSIER_CLOUD_PAINT_SWATCHES[product.id])return withVerifiedFinderSwatch(product,VERIFIED_GLOSSIER_CLOUD_PAINT_SWATCHES[product.id]);
    const described=BRAND_DESCRIBED_HUES[product.id];
    return described?{...product,colorHex:described.illustrativeHex,
      tags:[...product.tags,"brand-described-reference","brand-description-source:"+described.source]}:product;
  }),
];

export const allOffers = catalogProducts.flatMap(p => p.offers.map(o => ({ ...o, productId: p.id })));
