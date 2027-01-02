import { permanentRedirect } from "next/navigation";

/** Legacy URL: there is no paid service. */
export default function PricingPage() { permanentRedirect("/"); }
