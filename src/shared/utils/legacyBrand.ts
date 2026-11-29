/**
 * Legacy-brand guards for stale CMS content.
 *
 * Homepage, settings and footer payloads may still carry copy and links
 * authored for a previous brand (Catch Beauty or Meem Market Kuwait).
 * Render-time sanitising keeps the World Centers identity intact without
 * waiting for content editors to replace every field.
 */

const BRAND_NAME: Record<string, string> = {
  ar: "عالم المراكز",
  en: "World Centers",
};

/**
 * Retired brand names: "Catch Beauty" and "Meem Market (Kuwait)" in English,
 * plus their Arabic forms.
 */
const LEGACY_BRAND_NAME =
  /catch\s*beauty|كاتش\s*بيوتي|meem\s*market(?:\s*kuwait)?|سوق\s*ميم(?:\s*الكويت)?|ميم\s*ماركت/gi;

/** Brand handle as it appears in legacy social profile URLs. */
const LEGACY_BRAND_HANDLE = /catch[\s_-]?beauty|meem[\s_-]?market/i;

/** Absolute URL (scheme or protocol-relative). Media hosts stay untouched. */
const ABSOLUTE_URL = /^(?:[a-z][a-z\d+.-]*:|\/\/)/i;

/** Relative local asset that still carries a retired brand prefix. */
const LEGACY_LOCAL_ASSET = /(^|\/)(catch|meem)[-_]/i;

/** Replaces an old brand name in CMS copy with the localized store name. */
export function sanitizeLegacyBrand(text: string, locale?: string): string {
  if (!text) return text;
  const replacement =
    locale?.toLowerCase().startsWith("ar") ? BRAND_NAME.ar : BRAND_NAME.en;
  return text.replace(LEGACY_BRAND_NAME, replacement);
}

/**
 * True for URLs that still point at a previous brand's social accounts.
 * Deliberately matches the handle in the URL, never the bare backend host
 * (e.g. `catch.mohammedtareq.me`), which is a legitimate media host.
 */
export function isLegacyBrandUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  return LEGACY_BRAND_HANDLE.test(url);
}

/**
 * Drops CMS media references to deleted legacy assets. Absolute backend URLs
 * are preserved because the current media host still contains "catch".
 */
export function sanitizeLegacyCmsMedia(url: string | null | undefined): string {
  const value = url?.trim() ?? "";
  if (!value) return "";
  if (ABSOLUTE_URL.test(value)) return value;
  return LEGACY_LOCAL_ASSET.test(value) ? "" : value;
}
