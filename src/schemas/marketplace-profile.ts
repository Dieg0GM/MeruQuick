import { z } from "zod";

/**
 * Per-marketplace rules applied to the generated listing. Lives
 * outside the AI schema on purpose (D-022): the AI returns text
 * within a generous envelope and the profile enforces the
 * specific marketplace's hard limits at render/validate time.
 */
export const marketplaceProfileSchema = z.object({
  id: z.string().min(1).max(40),
  maxTitleChars: z.number().int().positive().max(500),
  maxDescriptionChars: z.number().int().positive().max(10_000),
  maxKeywords: z.number().int().positive().max(50),
  styleHints: z.string().max(1000),
  prohibitedTerms: z.array(z.string().max(80)).max(100),
  outputLanguageHint: z.string().min(2).max(10),
});

export type MarketplaceProfile = z.infer<typeof marketplaceProfileSchema>;
