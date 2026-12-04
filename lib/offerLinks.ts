import type { ProductOffer } from "./types";

/** Only Amazon links carry an Associate tag; official stores and Target are plain referrals. */
export type OfferMedium = "affiliate" | "referral";
export const offerMedium = (retailer: ProductOffer["retailer"] | string): OfferMedium => (retailer === "amazon" ? "affiliate" : "referral");

/** Analytics events for one retailer click: every click is a retailer click; only Amazon is also an affiliate click. */
export const outboundClickEvents = (retailer: string): ("retailer_outbound_click" | "affiliate_outbound_click")[] =>
  retailer === "amazon" ? ["retailer_outbound_click", "affiliate_outbound_click"] : ["retailer_outbound_click"];
