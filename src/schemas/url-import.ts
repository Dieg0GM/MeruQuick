import { z } from "zod";

export const scrapeUrlRequestSchema = z.object({
  url: z.string().trim().min(1, "URL is required").max(2048),
});

export type ScrapeUrlRequest = z.infer<typeof scrapeUrlRequestSchema>;

export const scrapedProductSchema = z.object({
  url: z.string().url(),
  sourceHost: z.string().min(1).max(255),
  title: z.string().max(200).nullable(),
  brand: z.string().max(120).nullable(),
  model: z.string().max(120).nullable(),
  description: z.string().max(1000).nullable(),
  estimatedPriceJpy: z.number().int().positive().max(10_000_000).nullable(),
  specs: z.array(z.string().max(200)).max(8),
  sourceType: z.enum(["json-ld", "opengraph", "html-meta"]),
});

export type ScrapedProduct = z.infer<typeof scrapedProductSchema>;
