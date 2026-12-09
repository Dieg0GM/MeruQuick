export const SUPPORTED_LOCALES = ["ja", "en", "es"] as const;

export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ja";

export const LOCALE_LABELS: Record<Locale, string> = {
  ja: "日本語",
  en: "English",
  es: "Español",
};

/**
 * H3.5-B2. Display name of each locale in every supported
 * language. Used by the top language bar to phrase the prompt
 * "your browser is set to X" / "switch to X" in the user's
 * currently active language, naming the browser language.
 */
export const LOCALE_DISPLAY_NAMES: Record<
  Locale,
  Record<Locale, string>
> = {
  ja: { ja: "日本語", en: "Japanese", es: "Japonés" },
  en: { ja: "英語", en: "English", es: "Inglés" },
  es: { ja: "スペイン語", en: "Spanish", es: "Español" },
};

export function isLocale(value: string): value is Locale {
  return (SUPPORTED_LOCALES as readonly string[]).includes(value);
}
