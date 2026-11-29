import type { InfoPage } from "../types";

/**
 * Runtime values injected into the static info-page copy. Everything here is
 * backend-driven (`/general/settings` + `/general/currencies`); the content
 * files only carry `{{token}}` placeholders.
 */
export interface InfoPageTokens {
  siteName: string;
  phone: string;
  email: string;
  /** Localized currency name with its code, e.g. `Saudi Riyal (SAR)`. */
  currencyName: string;
}

const TOKEN_PATTERN = /\{\{\s*([a-z_]+)\s*\}\}/gi;

/** Escape a value before it is injected into an HTML string. */
function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildValues(tokens: InfoPageTokens): Record<string, string> {
  return {
    site_name: tokens.siteName.trim(),
    phone: tokens.phone.trim(),
    email: tokens.email.trim(),
    currency_name: tokens.currencyName.trim(),
  };
}

/**
 * Replace known `{{token}}` placeholders. Unknown tokens, and tokens whose
 * backend value is empty, are left untouched so missing data stays visible
 * instead of rendering broken copy.
 */
function replaceTokens(
  value: string | undefined,
  values: Record<string, string>,
  html: boolean,
): string | undefined {
  if (!value) return value;

  return value.replace(TOKEN_PATTERN, (match, key: string) => {
    const replacement = values[key.toLowerCase()];
    if (!replacement) return match;
    return html ? escapeHtml(replacement) : replacement;
  });
}

/**
 * Return a copy of `page` with all supported placeholders resolved. HTML
 * section content is escaped; titles, captions and alt text are plain text.
 */
export function applyInfoPageTokens(
  page: InfoPage,
  tokens: InfoPageTokens,
): InfoPage {
  const values = buildValues(tokens);

  return {
    ...page,
    title: replaceTokens(page.title, values, false) ?? page.title,
    sections: page.sections.map((section) => ({
      ...section,
      title: replaceTokens(section.title, values, false),
      caption: replaceTokens(section.caption, values, false),
      alt: replaceTokens(section.alt, values, false),
      content: replaceTokens(section.content, values, true),
    })),
  };
}
