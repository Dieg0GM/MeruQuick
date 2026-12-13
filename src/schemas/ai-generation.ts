import { z } from "zod";

const styleSchema = z.enum(["standard", "professional", "friendly"]);

export type Style = z.infer<typeof styleSchema>;

export const hashtagSchema = z
  .string()
  .min(2)
  .max(40)
  .regex(/^#[^\s#]+$/, "Hashtag must start with # and contain no spaces");

/**
 * Stage B result. Title and description are bounded generously
 * here; the marketplace profile applies stricter limits in the
 * UI when rendering/editing.
 */
export const listingResultSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(4000),
  keywords: z.array(z.string().min(1).max(40)).min(1).max(30),
  hashtags: z.array(hashtagSchema).min(5).max(8).optional(),
  style: styleSchema,
  language: z.string().min(2).max(10),
  marketplaceProfile: z.string().min(1).max(40),
});

export type ListingResult = z.infer<typeof listingResultSchema>;

/**
 * Request body for POST /api/ai/generate. The client sends the
 * Stage A result (already reviewed by the user) plus the
 * style/language/profile to apply.
 */
export const generateRequestSchema = z.object({
  analysis: z.object({
    detectedProduct: z.object({
      name: z.string().max(120).nullable(),
      brand: z.string().max(80).nullable(),
      model: z.string().max(80).nullable(),
      category: z.string().max(60).nullable(),
      color: z.string().max(40).nullable(),
      size: z.string().max(40).nullable(),
      condition: z
        .enum(["new", "like_new", "good", "fair", "poor"])
        .nullable(),
      conditionDetail: z.string().max(300).optional(),
      includedItems: z.array(z.string().max(120)).max(20),
      visibleDefects: z.array(z.string().max(200)).max(20),
    }),
    confidence: z.object({
      product: z.number().min(0).max(1),
      brand: z.number().min(0).max(1),
      model: z.number().min(0).max(1),
      condition: z.number().min(0).max(1),
    }),
    warnings: z.array(z.string().max(300)).max(20),
    missingInformation: z.array(z.string().max(300)).max(20),
    recommendedPhotos: z.array(z.string().max(200)).max(10),
    detectedFlaws: z.array(z.string().max(240)).max(20).optional(),
    policyAlerts: z.array(z.string().max(300)).max(15).optional(),
  }),
  style: styleSchema,
  language: z.string().min(2).max(10),
  marketplaceProfile: z.string().min(1).max(40),
});

export type GenerateRequest = z.infer<typeof generateRequestSchema>;

/**
 * Request body for POST /api/ai/regenerate. Re-uses the
 * confirmed analysis and the current listing to regenerate a
 * single field without re-analyzing images.
 */
export const regenerateTargetSchema = z.enum([
  "title",
  "description",
  "keywords",
  "all",
]);

export type RegenerateTarget = z.infer<typeof regenerateTargetSchema>;

export const regenerateRequestSchema = z.object({
  analysis: generateRequestSchema.shape.analysis,
  currentListing: listingResultSchema,
  target: regenerateTargetSchema,
  style: styleSchema,
  language: z.string().min(2).max(10),
  marketplaceProfile: z.string().min(1).max(40),
});

export type RegenerateRequest = z.infer<typeof regenerateRequestSchema>;
