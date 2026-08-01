import { SUPPORTED_LOCALES, type Locale } from "./config";

/**
 * Detects the user's preferred browser language and returns the
 * closest `Locale` supported by MeruQuick, or `null` if no
 * supported locale matches.
 *
 * Mapping rules:
 *  - Strip the region tag (`en-US` → `en`).
 *  - Lowercase.
 *  - Match against `SUPPORTED_LOCALES`.
 *
 * Browsers send languages in priority order via
 * `navigator.languages` (array) or `navigator.language` (single).
 * We respect the first match in priority order.
 */
export function detectBrowserLanguage(
  navigatorLanguages: readonly string[] | string | null | undefined,
): Locale | null {
  if (!navigatorLanguages) return null;
  const list = Array.isArray(navigatorLanguages)
    ? navigatorLanguages
    : [navigatorLanguages];
  for (const raw of list) {
    if (typeof raw !== "string") continue;
    const normalized = raw.toLowerCase().split(/[-_]/)[0] ?? "";
    if ((SUPPORTED_LOCALES as readonly string[]).includes(normalized)) {
      return normalized as Locale;
    }
  }
  return null;
}
