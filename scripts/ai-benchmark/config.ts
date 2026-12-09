/**
 * Default matrix for the H3.1 benchmark. Edit here to add or
 * remove candidates. Models are listed in cost-ascending
 * order to make the report easier to read.
 */
import type { Style } from "../../src/schemas/ai-generation";

export interface BenchmarkConfig {
  providers: Record<string, string[]>;
  imageCounts: number[];
  marketplaceProfile: "generic" | "mercari";
  style: Style;
  /** A representative form used for every analyze call. */
  formData: {
    name?: string;
    brand?: string;
    category?: string;
    condition?: "new" | "like_new" | "good" | "fair" | "poor";
  };
}

export const DEFAULT_CONFIG: BenchmarkConfig = {
  providers: {
    // Direct Gemini API. The `gemini-2.5-flash` id is no
    // longer available to new accounts; `gemini-flash-latest`
    // is the current alias that resolves to the latest Flash
    // model. Billing is now active on this account.
    gemini: [
      "gemini-flash-latest",
    ],
    // OpenRouter FREE models with vision + JSON + tools.
    // `openrouter/free` is the auto-router (user's priority 1
    // per their H3.1 request). The Gemma 4 free variants
    // are deterministic backups if the router is rate-limited
    // or unstable.
    openrouter: [
      "openrouter/free",
      "google/gemma-4-31b-it:free",
      "google/gemma-4-26b-a4b-it:free",
    ],
  },
  imageCounts: [1, 3, 5, 8],
  marketplaceProfile: "mercari",
  style: "standard",
  formData: {
    name: "Vintage leather wallet",
    brand: "Unbranded",
    category: "wallet",
    condition: "good",
  },
};
