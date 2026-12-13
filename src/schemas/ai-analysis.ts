import { z } from "zod";

import { conditionSchema } from "./product";

/**
 * The shape of the `detectedProduct` block returned by the AI in
 * Stage A. Every field is nullable on purpose: the AI is not
 * allowed to invent what it does not see, and the user reviews
 * and corrects the result before Stage B runs.
 */
const detectedProductSchema = z.object({
  name: z.string().max(120).nullable(),
  brand: z.string().max(80).nullable(),
  model: z.string().max(80).nullable(),
  category: z.string().max(60).nullable(),
  color: z.string().max(40).nullable(),
  size: z.string().max(40).nullable(),
  condition: conditionSchema.nullable(),
  includedItems: z.array(z.string().max(120)).max(20),
  visibleDefects: z.array(z.string().max(200)).max(20),
});

export type DetectedProduct = z.infer<typeof detectedProductSchema>;

/**
 * Per-field confidence in [0, 1]. The UI surfaces low-confidence
 * fields so the user double-checks them.
 */
const confidenceSchema = z.object({
  product: z.number().min(0).max(1),
  brand: z.number().min(0).max(1),
  model: z.number().min(0).max(1),
  condition: z.number().min(0).max(1),
});

export type Confidence = z.infer<typeof confidenceSchema>;

/**
 * Full Stage A result. The provider must return exactly this
 * shape; anything else is rejected and surfaced to the user as
 * a parse error.
 */
export const analyzeResultSchema = z.object({
  detectedProduct: detectedProductSchema,
  confidence: confidenceSchema,
  warnings: z.array(z.string().max(300)).max(20),
  missingInformation: z.array(z.string().max(300)).max(20),
  recommendedPhotos: z.array(z.string().max(200)).max(10),
  /** Concrete flaws/wear/missing parts visible in the photos (optional, backwards-compatible). */
  detectedFlaws: z.array(z.string().max(240)).max(20).optional(),
  /** Preventive Mercari JP policy alerts (e.g., lithium batteries, IMEI, opened cosmetics). */
  policyAlerts: z.array(z.string().max(300)).max(15).optional(),
});

export type AnalyzeResult = z.infer<typeof analyzeResultSchema>;

/**
 * Request body for POST /api/ai/analyze. The client sends the
 * paths to the images in Storage (or blob URLs during Phase 2)
 * plus the optional form data the user already filled.
 */
export const analyzeRequestSchema = z.object({
  storagePaths: z.array(z.string().min(1)).min(1).max(8),
  formData: z.object({
    name: z.string().max(200).optional(),
    brand: z.string().max(120).optional(),
    model: z.string().max(120).optional(),
    category: z.string().max(80).optional(),
    color: z.string().max(60).optional(),
    size: z.string().max(60).optional(),
    condition: conditionSchema.optional(),
    includedItems: z.string().max(1000).optional(),
    visibleDefects: z.string().max(1000).optional(),
    desiredPriceJpy: z.number().int().positive().max(10_000_000).optional(),
    notes: z.string().max(2000).optional(),
  }),
  marketplaceProfile: z.string().min(1).max(40),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;
