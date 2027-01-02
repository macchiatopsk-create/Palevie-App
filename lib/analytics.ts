"use client";
import { shadeSearchEvent } from "./shadeSearch";
import type { TelemetryRuntime } from "./browserTelemetry";
import { loadAttribution, captureAttributionFromLocation } from "./attribution";
import { newLocalId, safeStorage, readStoredJson } from "./safeStorage";
export type AnalyticsEventName =
  | "page_view" | "visitor_interacted" | "page_client_ready" | "page_client_error"
  | "quiz_started" | "quiz_answered" | "quiz_completed"
  | "quiz_quick_answered" | "quiz_quick_completed" | "quiz_quick_restarted" | "quiz_detailed_started"
  | "quiz_palette_feedback" | "quiz_palette_changed" | "discovery_product_clicked" | "discovery_shop_clicked"
  | "result_products_viewed" | "result_product_viewed" | "result_shopping_preference_changed" | "result_product_details_opened"
  | "tone_evidence_started" | "tone_evidence_answered" | "tone_evidence_completed"
  | "ai_scan_started" | "ai_scan_completed" | "ai_scan_failed" | "bio_consent_given"
  | "member_setup_shown" | "member_setup_done" | "member_profile_updated"
  | "shade_drape_opened" | "shade_drape_shop_click"
  | "shade_match_viewed" | "shade_search"
  | "virtual_tryon_opened" | "virtual_tryon_camera_started" | "virtual_tryon_error" | "virtual_tryon_shade_selected" | "virtual_tryon_shop_click"
  | "product_check_started" | "product_check_completed" | "skincare_profile_completed" | "shop_viewed" | "shop_category_selected"
  | "affiliate_outbound_click" | "retailer_outbound_click" | "result_shared" | "friend_share_sent" | "friend_link_opened" | "friend_compare_finished" | "wishlist_added" | "wishlist_removed" | "checkout_started" | "signup_started" | "signup_completed"
  | "welcome_quiz_popup_shown" | "welcome_quiz_popup_cta" | "welcome_quiz_popup_dismissed"
  | "ad_welcome_shown" | "ad_welcome_started" | "quiz_intro_shown" | "quiz_intro_started"
  | "drape_cta_clicked" | "drape_session_started" | "drape_pair_answered" | "drape_session_completed" | "drape_color_feedback" | "drape_screen_viewed"
  | "color_match_result_viewed" | "color_match_saved" | "color_match_shared"
  | "drape_guide_shown" | "drape_guide_continued" | "drape_mode_selected"
  | "drape_camera_requested" | "drape_camera_permission_granted" | "drape_camera_started" | "drape_camera_error" | "drape_camera_color_switched";
export type StoredEvent = { id: string; name: AnalyticsEventName; ts: string; props: Record<string, unknown> };
const EVENTS_KEY = "palevie-events-v1", VISITOR_KEY = "palevie-visitor-v1";
const UUID = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;
let tabVisitor: string | undefined;
export function getVisitorId(): string {
  if (typeof window === "undefined") return "server";
  if (window.__palevieTelemetry) return window.__palevieTelemetry.visitor;
  if (tabVisitor) return tabVisitor;
  const stored = safeStorage.getItem(VISITOR_KEY);
  tabVisitor = stored && UUID.test(stored) ? stored : newLocalId();
  safeStorage.setItem(VISITOR_KEY, tabVisitor);
  return tabVisitor;
}
export function loadLocalEvents(): StoredEvent[] {
  const value = readStoredJson(EVENTS_KEY);
  return Array.isArray(value) ? value.filter((e): e is StoredEvent => !!e && typeof e.id === "string" && typeof e.name === "string" && typeof e.ts === "string" && !!e.props && typeof e.props === "object").slice(0,100) : [];
}
export function track(name: AnalyticsEventName, props: Record<string, unknown> = {}): void {
  if (typeof window === "undefined") return;
  if(safeStorage.getItem("palevie-analytics-optout-v1")==="1"||(typeof navigator!=="undefined"&&(navigator as Navigator & {globalPrivacyControl?:boolean}).globalPrivacyControl===true))return;
  try {
    if (name === "shade_search") {
      const event = shadeSearchEvent(props.q, props.results);
      if (!event) return;
      props = event;
    }
    const runtime: TelemetryRuntime | undefined = window.__palevieTelemetry;
    if(runtime){if(name==="page_view")runtime.page(typeof props.path==="string"?props.path:undefined);else runtime.send(name,props);return;}
    captureAttributionFromLocation();
    const event: StoredEvent = { id:newLocalId(), name, ts:new Date().toISOString(), props:name==="shade_match_viewed"?{shade_id:props.shade_id}:{...props,attribution:loadAttribution()} };
    const body = JSON.stringify(event);
    if (body.length > 18000) return;
    safeStorage.setItem(EVENTS_KEY, JSON.stringify([event,...loadLocalEvents()].slice(0,100)));
    void fetch("/api/events", {method:"POST",headers:{"content-type":"application/json","x-palevie-visitor":getVisitorId()},body,keepalive:true}).catch(()=>{});
  } catch { /* Analytics failures are never allowed to block the UI. */ }
}
