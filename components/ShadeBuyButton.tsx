"use client";

import { useEffect, useState } from "react";
import { getVisitorId, track } from "@/lib/analytics";
import { trackedOfferHref } from "@/lib/attribution";
import { outboundClickEvents } from "@/lib/offerLinks";

type Props = { offerId: string; productId: string; retailer: string; page: string; label: string; className: string };

export default function ShadeBuyButton({ offerId, productId, retailer, page, label, className }: Props) {
  // The server renders the plain redirect; campaign values are added once the browser has them.
  const [href, setHref] = useState(`/go/${offerId}`);
  useEffect(() => setHref(trackedOfferHref(offerId, getVisitorId())), [offerId]);
  return <a className={className} href={href} target="_blank" rel={retailer === "amazon" ? "nofollow sponsored noopener noreferrer" : "nofollow noopener noreferrer"}
    onClick={() => outboundClickEvents(retailer).forEach(event => track(event, { surface: "shade_page", page, product: productId, offer_id: offerId, retailer, category: "beauty" }))}>
    {label} ↗
  </a>;
}
