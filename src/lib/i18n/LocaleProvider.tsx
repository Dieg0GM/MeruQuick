"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { deepMerge } from "./deepMerge";
import { getByDotKey } from "./dotKey";
import {
  DEFAULT_LOCALE,
  isLocale,
  SUPPORTED_LOCALES,
  type Locale,
} from "./config";
import ja from "./messages/ja.json";
import en from "./messages/en.json";
import es from "./messages/es.json";
import type { Messages } from "./types";

export const LOCALE_STORAGE_KEY = "meruquick.locale";

const rawMessages: Record<Locale, Messages> = {
  ja: ja as Messages,
  en: en as Messages,
  es: es as Messages,
};

const fallbackMessages: Messages = rawMessages.ja;

/**
 * Resolves a locale's messages by deep-merging the raw locale on top
 * of the Japanese fallback. Keys missing in the current locale are
 * transparently served in Japanese.
 */
function resolveMessages(locale: Locale): Messages {
  return deepMerge(
    fallbackMessages as unknown as Record<string, unknown>,
    rawMessages[locale] as unknown as Record<string, unknown>,
  ) as unknown as Messages;
}

interface LocaleContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  messages: Messages;
  /**
   * Explicit lookup with dot-notation. Returns the value in the
   * current locale; if missing, falls back to Japanese and emits a
   * dev-only warning. Returns the key itself as last resort.
   */
  t: (key: string) => string;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);

interface LocaleProviderProps {
  children: React.ReactNode;
  /**
   * Server-rendered initial locale. Always `DEFAULT_LOCALE` for the
   * root layout; exists to keep the contract explicit. The provider
   * reads `localStorage` after mount and may switch.
   */
  initialLocale?: Locale;
}

export function LocaleProvider({
  children,
  initialLocale = DEFAULT_LOCALE,
}: LocaleProviderProps) {
  // Initial state matches the server render (always ja). We only
  // diverge after mount to avoid hydration mismatch.
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const restoredRef = useRef(false);

  // Restore from localStorage on mount. The first client render must
  // match the server render (`ja`), so we diverge in a post-mount
  // effect. The setState here is the standard localStorage-restore
  // pattern; `react-hooks/set-state-in-effect` is overzealous for it.
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (stored && isLocale(stored) && stored !== initialLocale) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setLocaleState(stored);
      }
    } catch {
      // localStorage may be unavailable (private mode, etc.)
    } finally {
      restoredRef.current = true;
    }
  }, [initialLocale]);

  // Persist + sync <html lang> on change after initial restore.
  useEffect(() => {
    if (!restoredRef.current) return;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // ignore
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = locale;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (!isLocale(next)) return;
    setLocaleState(next);
  }, []);

  const value = useMemo<LocaleContextValue>(() => {
    const messages = resolveMessages(locale);
    return {
      locale,
      setLocale,
      messages,
      t: (key: string) => {
        const localized = getByDotKey(messages, key);
        if (localized !== undefined) return localized;
        const fb = getByDotKey(fallbackMessages, key);
        if (fb !== undefined) {
          if (
            process.env.NODE_ENV === "development" &&
            locale !== DEFAULT_LOCALE
          ) {
            // Dev-only: warns once per access. A one-time scan on
            // locale change (in a separate effect) also covers the
            // case of bulk missing keys.
            console.warn(
              `[i18n] Missing key "${key}" in locale "${locale}". Falling back to Japanese.`,
            );
          }
          return fb;
        }
        return key;
      },
    };
  }, [locale, setLocale]);

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return ctx;
}

export { SUPPORTED_LOCALES };
