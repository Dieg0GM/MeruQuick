import { z } from "zod";

export const conditionValues = [
  "new",
  "like_new",
  "good",
  "fair",
  "poor",
] as const;

export const conditionSchema = z.enum(conditionValues);
export type Condition = z.infer<typeof conditionSchema>;

/**
 * Schema for the optional product form the user fills before
 * analysis. All fields are optional; the AI will fill what it
 * can from the photos and the user confirms in the next step.
 *
 * The form is intentionally permissive: long strings are
 * truncated at display time, not at submission, so the user
 * can paste verbose notes and we trim later.
 */
export const productFormSchema = z.object({
  name: z.string().max(200).optional(),
  brand: z.string().max(120).optional(),
  model: z.string().max(120).optional(),
  category: z.string().max(80).optional(),
  color: z.string().max(60).optional(),
  size: z.string().max(60).optional(),
  condition: conditionSchema.optional(),
  conditionDetail: z.string().max(300).optional(),
  includedItems: z.string().max(1000).optional(),
  visibleDefects: z.string().max(1000).optional(),
  desiredPriceJpy: z.number().int().positive().max(10_000_000).optional(),
  notes: z.string().max(2000).optional(),
});

export type ProductFormData = z.infer<typeof productFormSchema>;
