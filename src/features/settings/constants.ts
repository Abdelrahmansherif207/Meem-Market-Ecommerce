/**
 * Locale-aware World Centers fallbacks and placeholder guards for
 * `GET /general/settings`.
 *
 * The backend currently returns placeholder copy ("Site Name",
 * "اسم الموقع", …) and example.com URLs until an admin fills the real
 * values. Those values must be treated exactly like empty strings.
 *
 * Settings are backend-first: the primary source is `PUT /api/v1/settings`
 * (admin) and `GET /api/v1/general/settings` (storefront). The values below
 * only cover a missing, placeholder, or unreachable API.
 */

export const DEFAULT_SITE_NAME: Record<string, string> = {
  ar: "عالم المراكز",
  en: "World Centers",
};

export const DEFAULT_SITE_DESCRIPTION: Record<string, string> = {
  ar: "نخبة من العلامات التجارية والمنتجات المميزة تحت سقف واحد.",
  en: "A curated selection of premium brands and products under one roof.",
};

export const DEFAULT_SITE_COPYRIGHT: Record<string, string> = {
  ar: "© عالم المراكز. جميع الحقوق محفوظة.",
  en: "© World Centers. All rights reserved.",
};

export const DEFAULT_LOGO = "/world-centers-logo.png";
export const DEFAULT_FOOTER_LOGO = "/world-centers-logo.png";
export const DEFAULT_FAVICON = "/world-centers-icon.png";
/**
 * Square brand mark used in compact header slots. The full horizontal logo is
 * unreadable below ~180px wide, so the supplied favicon/emblem is used there.
 */
export const DEFAULT_COMPACT_LOGO = "/world-centers-icon.png";

export const DEFAULT_SITE_EMAIL = "info@alamalmarakiz.com";
/** Main store line published on the official alamalmarakiz.com site. */
export const DEFAULT_PHONE = "0554665707";
export const DEFAULT_COUNTRY_CODE = "966";
/**
 * World Centers WhatsApp line (the backend settings only expose a single
 * `phone` field, so the WhatsApp line is pinned here and in the footer
 * payload).
 */
export const DEFAULT_WHATSAPP_NUMBER = "0554665707";
export const DEFAULT_WHATSAPP_URL = `https://wa.me/${DEFAULT_COUNTRY_CODE}${DEFAULT_WHATSAPP_NUMBER.replace(/^0/, "")}`;

/**
 * World Centers social accounts. Used only when the backend returns no valid
 * social URL at all. As soon as one valid backend URL exists, only backend
 * values are rendered (no per-platform mixing with these defaults).
 */
export const DEFAULT_SOCIAL_LINKS = [
  {
    platform: "instagram",
    url: "https://www.instagram.com/worldcentersksa",
    label: "Instagram",
  },
  {
    platform: "facebook",
    url: "https://www.facebook.com/profile.php?id=61578360690354",
    label: "Facebook",
  },
  {
    platform: "tiktok",
    url: "https://www.tiktok.com/@worldcentersksa",
    label: "TikTok",
  },
  {
    platform: "snapchat",
    url: "https://www.snapchat.com/@worldcenters",
    label: "Snapchat",
  },
  {
    platform: "whatsapp",
    url: "https://wa.me/966554665707",
    label: "WhatsApp",
  },
] as const;

export type DefaultSocialLink = (typeof DEFAULT_SOCIAL_LINKS)[number];

/** Text values the API uses as placeholders (compared case-insensitively). */
export const PLACEHOLDER_TEXTS = [
  "site name",
  "site description",
  "site description for search",
  "site copyright",
  "اسم الموقع",
  "وصف الموقع",
  "وصف الموقع للبحث",
  "حقوق الموقع",
] as const;

/**
 * Placeholder URL markers: example.com hosts and `/example` style paths
 * (e.g. `youtube.com/channel/example`, `youtube.com/watch?v=example`).
 */
export const PLACEHOLDER_URL_HOST = /example\.(com|org|net)/i;
export const PLACEHOLDER_URL_PATH = /\/example(?:\/|$|[?#])|\bv=example\b/i;

/** Cache tag used for on-demand revalidation of the settings payload. */
export const SETTINGS_CACHE_TAG = "site-settings";

/** Cache tag used for the storefront font payload (`GET /public/font`). */
export const FONT_CACHE_TAG = "font";
