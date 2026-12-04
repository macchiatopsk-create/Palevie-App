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
type Row=readonly [id:string,brand:string,name:string,subcategory:"lip"|"blush"|"nail",description:string,hex:string,asin:string];
const ROWS:readonly Row[]=[
  ["nyx-soft-matte-zurich","NYX","Soft Matte Lip Cream · Zurich","lip","Soft Matte Lip Cream - Zurich. Displayed shade is approximate; color on skin varies.","#BE5C5B","B00IAJZZO4"],
  ["nyx-soft-matte-budapest","NYX","Soft Matte Lip Cream · Budapest","lip","Soft Matte Lip Cream - Budapest. Displayed shade is approximate; color on skin varies.","#9D4952","B019YUECNC"],
  ["nyx-soft-matte-london","NYX","Soft Matte Lip Cream · London","lip","Soft Matte Lip Cream - London. Displayed shade is approximate; color on skin varies.","#AC7864","B004LXHEX8"],
  ["nyx-soft-matte-cannes","NYX","Soft Matte Lip Cream · Cannes","lip","Soft Matte Lip Cream - Cannes. Displayed shade is approximate; color on skin varies.","#B14A40","B00IAKBG82"],
  ["nyx-soft-matte-stockholm","NYX","Soft Matte Lip Cream · Stockholm","lip","Soft Matte Lip Cream - Stockholm. Displayed shade is approximate; color on skin varies.","#CC8876","B004LXJO68"],
  ["nyx-soft-matte-abu-dhabi","NYX","Soft Matte Lip Cream · Abu Dhabi","lip","Soft Matte Lip Cream - Abu Dhabi. Displayed shade is approximate; color on skin varies.","#B6715E","B004LXJOEK"],
  ["nyx-soft-matte-monte-carlo","NYX","Soft Matte Lip Cream · Monte Carlo","lip","Soft Matte Lip Cream - Monte Carlo. Displayed shade is approximate; color on skin varies.","#733641","B004LXKVQU"],
  ["maybelline-super-stay-matte-ink-mover","Maybelline","Super Stay Matte Ink · 160 Mover","lip","Super Stay Matte Ink - 160 Mover. Displayed shade is approximate; color on skin varies.","#993F47","B07W59CNXQ"],
  ["maybelline-super-stay-matte-ink-seductress","Maybelline","Super Stay Matte Ink · 65 Seductress","lip","Super Stay Matte Ink - 65 Seductress. Displayed shade is approximate; color on skin varies.","#B96055","B074VFRLPF"],
  ["maybelline-super-stay-matte-ink-pioneer","Maybelline","Super Stay Matte Ink · 20 Pioneer","lip","Super Stay Matte Ink - 20 Pioneer. Displayed shade is approximate; color on skin varies.","#95031F","B06XDZFGWY"],
  ["elf-bahamas","e.l.f.","Putty Blush · Bahamas","blush","Blush in Bahamas. Displayed shade is approximate; color on skin varies.","#EF8768","B08T79Q8VF"],
  ["elf-bora-bora","e.l.f.","Putty Blush · Bora Bora","blush","Blush in Bora Bora. Displayed shade is approximate; color on skin varies.","#FE7FA8","B08T7CY6JC"],
  ["elf-caribbean","e.l.f.","Putty Blush · Caribbean","blush","Blush in Caribbean. Displayed shade is approximate; color on skin varies.","#BF4659","B0985MMG9N"],
  ["elf-bali","e.l.f.","Putty Blush · Bali","blush","Blush in Bali. Displayed shade is approximate; color on skin varies.","#CB6B61","B08T7FGVXD"],
  ["elf-turks-and-caicos","e.l.f.","Putty Blush · Turks and Caicos","blush","Blush in Turks and Caicos. Displayed shade is approximate; color on skin varies.","#FE7E6A","B08T7CQ45X"],
  ["elf-fiji","e.l.f.","Putty Blush · Fiji","blush","Blush in Fiji. Displayed shade is approximate; color on skin varies.","#EC574E","B096N5YZ3H"],
  ["elf-maldives","e.l.f.","Putty Blush · Maldives","blush","Blush in Maldives. Displayed shade is approximate; color on skin varies.","#A45953","B08T7D159C"],
  ["elf-dusty-rose","e.l.f.","Camo Liquid Blush · Dusty Rosé","blush","Blush in Dusty Rosé. Displayed shade is approximate; color on skin varies.","#C86F61","B0CPFYGNR7"],
  ["elf-suave-mauve","e.l.f.","Camo Liquid Blush · Suave Mauve","blush","Blush in Suave Mauve. Displayed shade is approximate; color on skin varies.","#BD595B","B0CPFWZN2Y"],
  ["elf-cheeky-lychee","e.l.f.","Camo Liquid Blush · Cheeky Lychee","blush","Blush in Cheeky Lychee. Displayed shade is approximate; color on skin varies.","#E36362","B0DFMX5LDT"],
  ["elf-peach-perfect","e.l.f.","Camo Liquid Blush · Peach Perfect","blush","Blush in Peach Perfect. Displayed shade is approximate; color on skin varies.","#EF906F","B0CPFXYL97"],
  ["nyx-lip-lingerie-xxl-pink-hit","NYX","Lip Lingerie XXL Matte Liquid Lipstick · 19 Pink Hit","lip","Lip Lingerie XXL Matte Liquid Lipstick - 19 Pink Hit. Displayed shade is approximate; color on skin varies.","#C2296B","B08WBMCQHS"],
  ["nyx-liquid-suede-run-the-world","NYX","Liquid Suede Cream Lipstick · Run the World","lip","Liquid Suede Cream Lipstick - Run the World. Displayed shade is approximate; color on skin varies.","#6B2C8D","B01GBVACC2"],
  ["nyx-powder-puff-will-power","NYX","Powder Puff Lippie Lip Cream · Will Power","lip","Powder Puff Lippie Lip Cream - Will Power. Displayed shade is approximate; color on skin varies.","#C491AB","B07KBJWMNW"],
  ["nyx-shout-loud-emotion","NYX","Shout Loud Satin Lipstick · Emotion","lip","Shout Loud Satin Lipstick - Emotion. Displayed shade is approximate; color on skin varies.","#7B1A68","B0861NKXM5"],
  ["elf-camo-bold-faced-lilac","e.l.f.","Camo Liquid Blush · Bold-Faced Lilac","blush","Blush in Bold-Faced Lilac. Displayed shade is approximate; color on skin varies.","#D17B98","B0DFMXLWN2"],
  ["loreal-miss-magenta","L’Oréal Paris","Colour Riche · Miss Magenta","lip","Colour Riche · Miss Magenta. Displayed shade is approximate; color on skin varies.","#CA2B62","B00EIA4JA0"],
  ["clinique-punch-pop-shine","Clinique","Pop Longwear · Punch Pop - Shine","lip","Pop Longwear · Punch Pop - Shine. Displayed shade is approximate; color on skin varies.","#CC2760","B0CVBCKLPD"],
  ["nyx-liquid-suede-amethyst","NYX","Liquid Suede Cream Lipstick · Amethyst","lip","Liquid Suede Cream Lipstick · Amethyst. Displayed shade is approximate; color on skin varies.","#4F0D67","B013S18G3A"],
  ["elf-plum-intended","e.l.f.","Soft Glam Cream Blush Stick · Plum Intended","blush","Soft Glam Cream Blush Stick · Plum Intended. Displayed shade is approximate; color on skin varies.","#7E3747","B0GVGD8KF1"],
  ["elf-pinky-promise","e.l.f.","Camo Liquid Blush · Pinky Promise","blush","Camo Liquid Blush · Pinky Promise. Displayed shade is approximate; color on skin varies.","#F45B6D","B0054KM1FS"],
  ["elf-comin-in-hot-pink","e.l.f.","Camo Liquid Blush · Comin’ In Hot Pink","blush","Camo Liquid Blush · Comin’ In Hot Pink. Displayed shade is approximate; color on skin varies.","#EE355E","B0CPFX8Z72"],
];

function amazonOffer(id:string,asin:string):ProductOffer{
  return {id:"of-"+id,retailer:"amazon",url:"https://www.amazon.com/dp/"+asin,currency:"USD",exactShade:true,affiliateReady:true};
}

function singleShadeProduct([id, brand, name, subcategory, description, colorHex, asin]: Row): CatalogProduct {
  return { id, brand, name, category: "makeup", subcategory, description, colorHex,
    tags: ["illustrative-preview"], offers: [amazonOffer(id, asin)] };
}

export const verifiedSingleShadeProducts = ROWS.map(singleShadeProduct);

// Single-bottle Amazon US listings checked on 2026-12-04. Colors are illustrative.
type NailRow = readonly [id: string, brand: string, name: string, hex: string, asin: string];
const NAIL_ROWS: readonly NailRow[] = [
  ["essie-bachelorette-bash", "essie", "Original Nail Polish · Bachelorette Bash", "#CB316B", "B00GXVVNG0"],
  ["essie-ballet-slippers", "essie", "Original Nail Polish · Ballet Slippers", "#FEDFDA", "B00GXVVBPS"],
  ["essie-bikini-so-teeny", "essie", "Original Nail Polish · Bikini So Teeny", "#94A9E4", "B00B9FSWNC"],
  ["essie-butler-please", "essie", "Original Nail Polish · Butler Please", "#3B59F0", "B00GJ782FI"],
  ["essie-check-your-baggage", "essie", "Original Nail Polish · Check Your Baggage", "#FFBD4C", "B07Y8YF2MC"],
  ["essie-chinchilly", "essie", "Original Nail Polish · Chinchilly", "#9F8E8E", "B00770OW6Y"],
  ["essie-eternal-optimist", "essie", "Original Nail Polish · Eternal Optimist", "#D47B84", "B00GJ7DWKI"],
  ["essie-find-me-an-oasis", "essie", "Original Nail Polish · Find Me An Oasis", "#EAF2F7", "B00O4Q33AK"],
  ["essie-go-ginza", "essie", "Original Nail Polish · Go Ginza", "#E2CAE5", "B00K692TN6"],
  ["essie-lilacism", "essie", "Original Nail Polish · Lilacism", "#E0C1E8", "B00770K6YG"],
  ["essie-mint-candy-apple", "essie", "Original Nail Polish · Mint Candy Apple", "#C3EBE0", "B00GJ8OX3C"],
  ["essie-win-me-over", "essie", "Original Nail Polish · Win Me Over", "#707C4A", "B092RQBZTV"],
  ["opi-alpaca-my-bags", "OPI", "Nail Lacquer · Alpaca My Bags", "#5C8698", "B07D5NLD4V"],
  ["opi-apricot-af", "OPI", "Nail Lacquer · Apricot AF", "#F18868", "B0CS3RW7XF"],
  ["opi-baby-tee-l", "OPI", "Nail Lacquer · Baby Tee-l", "#3F6F73", "B0FGGVR32B"],
  ["opi-baggy-jean-baby", "OPI", "Nail Lacquer · Baggy Jean Baby", "#8FA0A7", "B0FGH3JRT3"],
  ["opi-berlin-there-done-that", "OPI", "Nail Lacquer · Berlin There Done That", "#A58A8B", "B009C9RENQ"],
  ["opi-bonfire-serenade", "OPI", "Nail Lacquer · Bonfire Serenade", "#816863", "B092K7J7JC"],
  ["opi-cajun-shrimp", "OPI", "Nail Lacquer · Cajun Shrimp", "#E50829", "B000NG80GM"],
  ["opi-cargo-all-out", "OPI", "Nail Lacquer · Cargo All Out", "#717A66", "B0FGGWHNST"],
  ["opi-espresso-your-inner-self", "OPI", "Nail Lacquer · Espresso Your Inner Self", "#79554A", "B098J3J26T"],
  ["opi-freedom-of-peach", "OPI", "Nail Lacquer · Freedom of Peach", "#E68E70", "B001O4JPFC"],
  ["opi-got-myself-into-a-jam-balaya", "OPI", "Nail Lacquer · Got Myself into a Jam-balaya", "#FD8884", "B0086PBJ06"],
  ["opi-machu-peach-u", "OPI", "Nail Lacquer · Machu Peach-u", "#F2BAB1", "B07D5N41PG"],
  ["opi-my-italian-is-a-little-rusty", "OPI", "Nail Lacquer · My Italian is a Little Rusty", "#AF4F27", "B089R5XHYB"],
  ["opi-my-solar-clock-is-ticking", "OPI", "Nail Lacquer · My Solar Clock is Ticking", "#B23E33", "B07D5M65TL"],
  ["opi-sunny-bunny", "OPI", "Nail Lacquer · Sunny Bunny", "#F2E5AE", "B0GGR98DNM"],
  ["opi-suzi-and-the-arctic-fox", "OPI", "Nail Lacquer · Suzi & the Arctic Fox", "#150F1F", "B071K5N3LW"],
  ["opi-suzi-talks-with-her-hands", "OPI", "Nail Lacquer · Suzi Talks with Her Hands", "#6D736F", "B089R46MR5"],
  ["opi-suzi-the-first-lady-of-nails", "OPI", "Nail Lacquer · Suzi The First Lady of Nails", "#4F5138", "B00I6EVA2O"],
  ["opi-yoga-ta-get-this-blue", "OPI", "Nail Lacquer · Yoga-ta Get This Blue!", "#07042B", "B00149MWYI"],
  ["opi-you-dont-know-jacques", "OPI", "Nail Lacquer · You Don't Know Jacques!", "#4B2E32", "B001DYFFCU"],
  ["sally-hansen-across-the-multiverse", "Sally Hansen", "Insta-Dri · Across the Multiverse", "#6E3719", "B0CLHJXCS5"],
  ["sally-hansen-beet-ing-heart", "Sally Hansen", "Insta-Dri · Beet-ing Heart", "#EB5397", "B08148DKZ5"],
  ["sally-hansen-catch-my-shift", "Sally Hansen", "Insta-Dri ColorShift · Catch My Shift", "#776B7B", "B0GMRYQG7B"],
  ["sally-hansen-celes-teal", "Sally Hansen", "Insta-Dri · Celes-teal", "#00989F", "B08LDDQPZB"],
  ["sally-hansen-cinna-snap", "Sally Hansen", "Insta-Dri · Cinna-Snap", "#64191B", "B079G2F915"],
  ["sally-hansen-fast-mauver", "Sally Hansen", "Insta-Dri · Fast Mauver", "#CC7E72", "B09LBJQS1F"],
  ["sally-hansen-go-garnet", "Sally Hansen", "Insta-Dri · Go Garnet", "#561735", "B01LY3OEML"],
  ["sally-hansen-jet-setter", "Sally Hansen", "Insta-Dri · Jet Setter", "#047797", "B08149B3QX"],
  ["sally-hansen-mauve-it", "Sally Hansen", "Insta-Dri · Mauve It", "#BF7174", "B079FTG45H"],
  ["sally-hansen-peachy-breeze", "Sally Hansen", "Insta-Dri · Peachy Breeze", "#F06777", "B004UK5YB6"],
  ["sally-hansen-turn-the-violet-up", "Sally Hansen", "Insta-Dri ColorShift · Turn the Violet Up", "#4F2C7F", "B0GMSBVHXB"],
];

export const verifiedNailShades = NAIL_ROWS.map(([id, brand, name, hex, asin]) =>
  singleShadeProduct([id, brand, name, "nail", "Illustrative nail polish color. Coverage varies by coat count.", hex, asin])
);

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
