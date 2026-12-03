import type {CatalogProduct,ProductOffer} from "@/lib/types";

/**
 * Manually verified single-shade Amazon US products (direct /dp/ASIN links)
 * ported from the retired catalog PRs #29 and #30 onto the current structure.
 * Names, ASINs and colors are exactly the data those PRs recorded.
 *
 * Colors are approximate displayed swatch/product-image colors, NOT official
 * digital swatches, so these records carry "illustrative-preview" (evidence
 * tier "illustrative") and never "brand-digital-swatch". No prices are stored.
 * Not a live price/stock guarantee. The rom&nd "Bare Grape" listing stays
 * excluded: its old ASIN resolved to a different shade.
 */
type Row=readonly [id:string,brand:string,name:string,subcategory:"lip"|"blush",description:string,hex:string,asin:string];
const ROWS:readonly Row[]=[
  ["nyx-soft-matte-zurich","NYX Professional Makeup","Soft Matte Lip Cream - Zurich","lip","Soft Matte Lip Cream - Zurich. Displayed shade is approximate; color on skin varies.","#BE5C5B","B00IAJZZO4"],
  ["nyx-soft-matte-budapest","NYX Professional Makeup","Soft Matte Lip Cream - Budapest","lip","Soft Matte Lip Cream - Budapest. Displayed shade is approximate; color on skin varies.","#9D4952","B019YUECNC"],
  ["nyx-soft-matte-london","NYX Professional Makeup","Soft Matte Lip Cream - London","lip","Soft Matte Lip Cream - London. Displayed shade is approximate; color on skin varies.","#AC7864","B004LXHEX8"],
  ["nyx-soft-matte-cannes","NYX Professional Makeup","Soft Matte Lip Cream - Cannes","lip","Soft Matte Lip Cream - Cannes. Displayed shade is approximate; color on skin varies.","#B14A40","B00IAKBG82"],
  ["nyx-soft-matte-stockholm","NYX Professional Makeup","Soft Matte Lip Cream - Stockholm","lip","Soft Matte Lip Cream - Stockholm. Displayed shade is approximate; color on skin varies.","#CC8876","B004LXJO68"],
  ["nyx-soft-matte-abu-dhabi","NYX Professional Makeup","Soft Matte Lip Cream - Abu Dhabi","lip","Soft Matte Lip Cream - Abu Dhabi. Displayed shade is approximate; color on skin varies.","#B6715E","B004LXJOEK"],
  ["nyx-soft-matte-monte-carlo","NYX Professional Makeup","Soft Matte Lip Cream - Monte Carlo","lip","Soft Matte Lip Cream - Monte Carlo. Displayed shade is approximate; color on skin varies.","#733641","B004LXKVQU"],
  ["maybelline-super-stay-matte-ink-mover","Maybelline","Super Stay Matte Ink - 160 Mover","lip","Super Stay Matte Ink - 160 Mover. Displayed shade is approximate; color on skin varies.","#993F47","B07W59CNXQ"],
  ["maybelline-super-stay-matte-ink-seductress","Maybelline","Super Stay Matte Ink - 65 Seductress","lip","Super Stay Matte Ink - 65 Seductress. Displayed shade is approximate; color on skin varies.","#B96055","B074VFRLPF"],
  ["maybelline-super-stay-matte-ink-pioneer","Maybelline","Super Stay Matte Ink - 20 Pioneer","lip","Super Stay Matte Ink - 20 Pioneer. Displayed shade is approximate; color on skin varies.","#95031F","B06XDZFGWY"],
  ["elf-bahamas","e.l.f.","Putty Blush — Bahamas","blush","Blush in Bahamas. Displayed shade is approximate; color on skin varies.","#EF8768","B08T79Q8VF"],
  ["elf-bora-bora","e.l.f.","Putty Blush — Bora Bora","blush","Blush in Bora Bora. Displayed shade is approximate; color on skin varies.","#FE7FA8","B08T7CY6JC"],
  ["elf-caribbean","e.l.f.","Putty Blush — Caribbean","blush","Blush in Caribbean. Displayed shade is approximate; color on skin varies.","#BF4659","B0985MMG9N"],
  ["elf-bali","e.l.f.","Putty Blush — Bali","blush","Blush in Bali. Displayed shade is approximate; color on skin varies.","#CB6B61","B08T7FGVXD"],
  ["elf-turks-and-caicos","e.l.f.","Putty Blush — Turks and Caicos","blush","Blush in Turks and Caicos. Displayed shade is approximate; color on skin varies.","#FE7E6A","B08T7CQ45X"],
  ["elf-fiji","e.l.f.","Putty Blush — Fiji","blush","Blush in Fiji. Displayed shade is approximate; color on skin varies.","#EC574E","B096N5YZ3H"],
  ["elf-maldives","e.l.f.","Putty Blush — Maldives","blush","Blush in Maldives. Displayed shade is approximate; color on skin varies.","#A45953","B08T7D159C"],
  ["elf-dusty-rose","e.l.f.","Camo Liquid Blush — Dusty Rosé","blush","Blush in Dusty Rosé. Displayed shade is approximate; color on skin varies.","#C86F61","B0CPFYGNR7"],
  ["elf-suave-mauve","e.l.f.","Camo Liquid Blush — Suave Mauve","blush","Blush in Suave Mauve. Displayed shade is approximate; color on skin varies.","#BD595B","B0CPFWZN2Y"],
  ["elf-cheeky-lychee","e.l.f.","Camo Liquid Blush — Cheeky Lychee","blush","Blush in Cheeky Lychee. Displayed shade is approximate; color on skin varies.","#E36362","B0DFMX5LDT"],
  ["elf-peach-perfect","e.l.f.","Camo Liquid Blush — Peach Perfect","blush","Blush in Peach Perfect. Displayed shade is approximate; color on skin varies.","#EF906F","B0CPFXYL97"],
  ["nyx-lip-lingerie-xxl-pink-hit","NYX Professional Makeup","Lip Lingerie XXL Matte Liquid Lipstick - 19 Pink Hit","lip","Lip Lingerie XXL Matte Liquid Lipstick - 19 Pink Hit. Displayed shade is approximate; color on skin varies.","#C2296B","B08WBMCQHS"],
  ["nyx-liquid-suede-run-the-world","NYX Professional Makeup","Liquid Suede Cream Lipstick - Run the World","lip","Liquid Suede Cream Lipstick - Run the World. Displayed shade is approximate; color on skin varies.","#6B2C8D","B01GBVACC2"],
  ["nyx-powder-puff-will-power","NYX Professional Makeup","Powder Puff Lippie Lip Cream - Will Power","lip","Powder Puff Lippie Lip Cream - Will Power. Displayed shade is approximate; color on skin varies.","#C491AB","B07KBJWMNW"],
  ["nyx-shout-loud-emotion","NYX Professional Makeup","Shout Loud Satin Lipstick - Emotion","lip","Shout Loud Satin Lipstick - Emotion. Displayed shade is approximate; color on skin varies.","#7B1A68","B0861NKXM5"],
  ["elf-camo-bold-faced-lilac","e.l.f.","Camo Liquid Blush · Bold-Faced Lilac","blush","Blush in Bold-Faced Lilac. Displayed shade is approximate; color on skin varies.","#D17B98","B0DFMXLWN2"],
  ["loreal-miss-magenta","L’Oréal Paris","Colour Riche · Miss Magenta","lip","Colour Riche · Miss Magenta. Displayed shade is approximate; color on skin varies.","#CA2B62","B00EIA4JA0"],
  ["clinique-punch-pop-shine","Clinique","Pop Longwear · Punch Pop - Shine","lip","Pop Longwear · Punch Pop - Shine. Displayed shade is approximate; color on skin varies.","#CC2760","B0CVBCKLPD"],
  ["nyx-liquid-suede-amethyst","NYX Professional Makeup","Liquid Suede Cream Lipstick · Amethyst","lip","Liquid Suede Cream Lipstick · Amethyst. Displayed shade is approximate; color on skin varies.","#4F0D67","B013S18G3A"],
  ["elf-plum-intended","e.l.f.","Soft Glam Cream Blush Stick · Plum Intended","blush","Soft Glam Cream Blush Stick · Plum Intended. Displayed shade is approximate; color on skin varies.","#7E3747","B0GVGD8KF1"],
  ["elf-pinky-promise","e.l.f.","Camo Liquid Blush · Pinky Promise","blush","Camo Liquid Blush · Pinky Promise. Displayed shade is approximate; color on skin varies.","#F45B6D","B0054KM1FS"],
  ["elf-comin-in-hot-pink","e.l.f.","Camo Liquid Blush · Comin’ In Hot Pink","blush","Camo Liquid Blush · Comin’ In Hot Pink. Displayed shade is approximate; color on skin varies.","#EE355E","B0CPFX8Z72"],
];

function amazonOffer(id:string,asin:string):ProductOffer{
  return {id:"of-"+id,retailer:"amazon",url:"https://www.amazon.com/dp/"+asin,currency:"USD",affiliateReady:true};
}

export const verifiedSingleShadeProducts:CatalogProduct[]=ROWS.map(([id,brand,name,subcategory,description,colorHex,asin])=>({
  id,brand,name,category:"makeup" as const,subcategory,description,colorHex,
  tags:["illustrative-preview"],offers:[amazonOffer(id,asin)],
}));

/**
 * The old PRs listed these two shades as new products, but the catalog already
 * carries them from the official-page family. Attach the verified Amazon offer
 * to the existing record instead of duplicating the shade.
 */
export const verifiedAmazonAsinsForExisting:Readonly<Record<string,string>>={
  "nyx-soft-milan": "B004LXHF4Q", // old PR id nyx-soft-matte-milan: Soft Matte Lip Cream - MILAN
  "nyx-soft-copenhagen": "B07B4QVRCH", // old PR id nyx-soft-matte-copenhagen: Soft Matte Lip Cream - Copenhagen
};
export const verifiedAmazonOffersForExisting=(id:string):ProductOffer[]=>
  verifiedAmazonAsinsForExisting[id]?[amazonOffer(id+"-amazon",verifiedAmazonAsinsForExisting[id])]:[];

/** Every ASIN ported from #29/#30 (new records plus existing-record offers). */
export const PORTED_VERIFIED_ASINS:readonly string[]=[
  ...verifiedSingleShadeProducts.map(p=>p.offers[0].url.split("/dp/")[1]),
  ...Object.values(verifiedAmazonAsinsForExisting),
];
