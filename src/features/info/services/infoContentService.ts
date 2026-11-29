import {
  currencyService,
  resolveBaseCurrency,
  resolveLocalized,
} from "@/features/currencies";
import { getCachedSettings } from "@/features/settings";
import type { InfoPage } from "../types";
import { getInfoPageContent } from "../content/pageContent";
import { applyInfoPageTokens } from "../content/tokens";

/**
 * Localized currency label for the static copy, resolved from the backend
 * currency list. Falls back to the settings code when the list is unavailable.
 */
async function resolveCurrencyName(
  code: string | undefined,
  locale: string,
): Promise<string> {
  try {
    const currencies = await currencyService.getCurrencies(locale);
    const currency = resolveBaseCurrency(currencies, code);
    if (!currency) return code ?? "";

    const name = resolveLocalized(currency.name, locale, currency.code);
    return name && name !== currency.code
      ? `${name} (${currency.code})`
      : currency.code;
  } catch {
    return code ?? "";
  }
}

/**
 * Static info-page copy with backend values injected (`{{site_name}}`,
 * `{{phone}}`, `{{email}}`, `{{currency_name}}`). Shared by the renderer and
 * route metadata so the browser tab never shows a raw placeholder.
 */
export async function getResolvedInfoPageContent(
  slug: string,
  locale: string,
): Promise<InfoPage | null> {
  const content = getInfoPageContent(slug, locale);
  if (!content) return null;

  const settings = await getCachedSettings(locale);
  const currencyCode =
    settings.options.currency ?? settings.options.base_currency_code;

  return applyInfoPageTokens(content, {
    siteName: settings.site_name,
    phone: settings.phone,
    email: settings.email_support || settings.site_email,
    currencyName: await resolveCurrencyName(currencyCode, locale),
  });
}
