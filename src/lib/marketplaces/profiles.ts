import type { MarketplaceProfile } from "@/schemas/marketplace-profile";

/**
 * Registry of marketplace profiles. Each profile applies hard
 * limits and style hints to the AI output. Adding a new
 * marketplace = adding an entry here and (optionally) a
 * translation entry in the UI.
 *
 * Limits are sourced from public marketplace documentation
 * (Mercari: 40 chars title, ~1000 chars description). When in
 * doubt we round down.
 */

export const MARKETPLACE_PROFILE_IDS = ["generic", "mercari"] as const;
export type MarketplaceProfileId = (typeof MARKETPLACE_PROFILE_IDS)[number];

const generic: MarketplaceProfile = {
  id: "generic",
  maxTitleChars: 80,
  maxDescriptionChars: 2000,
  maxKeywords: 15,
  styleHints:
    "Japonés natural de venta. Tono neutro. Evita claims de autenticidad.",
  prohibitedTerms: ["新品未使用", "正規品保証", "本物保証"],
  outputLanguageHint: "ja",
};

const mercari: MarketplaceProfile = {
  id: "mercari",
  maxTitleChars: 40,
  maxDescriptionChars: 1000,
  maxKeywords: 10,
  styleHints:
    "Japonés conciso estilo Mercari. Frases cortas. Sin claims de autenticidad. Menciona el estado en una línea.",
  prohibitedTerms: [
    "新品未使用",
    "正規品保証",
    "本物保証",
    "偽物",
    "コピー品",
  ],
  outputLanguageHint: "ja",
};

const REGISTRY: Record<MarketplaceProfileId, MarketplaceProfile> = {
  generic,
  mercari,
};

export function getMarketplaceProfile(
  id: string,
): MarketplaceProfile {
  if (id in REGISTRY) {
    return REGISTRY[id as MarketplaceProfileId];
  }
  // Unknown profile: fall back to `generic` rather than failing.
  // The caller logs in dev.
  if (process.env.NODE_ENV === "development") {
    console.warn(
      `[marketplaces] Unknown profile "${id}", falling back to "generic".`,
    );
  }
  return generic;
}

export function listMarketplaceProfiles(): MarketplaceProfile[] {
  return [generic, mercari];
}

export function isMarketplaceProfileId(
  value: string,
): value is MarketplaceProfileId {
  return (MARKETPLACE_PROFILE_IDS as readonly string[]).includes(value);
}
