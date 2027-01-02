// Public build-time configuration only. Never place server secrets here.
export const SITE_URL = new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").origin;
export const SITE_HOST = new URL(SITE_URL).hostname;
export const SUPPORT_EMAIL = (process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "").trim();
