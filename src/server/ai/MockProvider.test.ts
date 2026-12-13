import { describe, expect, it } from "vitest";
import { analyzeResultSchema } from "@/schemas/ai-analysis";
import { listingResultSchema } from "@/schemas/ai-generation";

import { MockProvider } from "./MockProvider";

const provider = new MockProvider();

describe("MockProvider.analyzeImages", () => {
  it("returns a schema-valid result with no form data", async () => {
    const result = await provider.analyzeImages({
      storagePaths: ["blob:1", "blob:2", "blob:3"],
      formData: {},
      marketplaceProfile: "generic",
    });
    const parsed = analyzeResultSchema.safeParse(result);
    expect(parsed.success).toBe(true);
  });

  it("uses provided form data when present", async () => {
    const result = await provider.analyzeImages({
      storagePaths: ["blob:1"],
      formData: {
        name: "Canon AE-1",
        brand: "Canon",
        model: "AE-1",
        condition: "good",
        includedItems: "strap, manual",
        visibleDefects: "minor scratches",
      },
      marketplaceProfile: "mercari",
    });
    const parsed = analyzeResultSchema.safeParse(result);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    expect(parsed.data.detectedProduct.name).toBe("Canon AE-1");
    expect(parsed.data.detectedProduct.brand).toBe("Canon");
    expect(parsed.data.detectedProduct.includedItems).toEqual([
      "strap",
      "manual",
    ]);
    expect(parsed.data.detectedFlaws).toEqual(["minor scratches"]);
    expect(parsed.data.policyAlerts?.length).toBeGreaterThanOrEqual(1);
  });

  it("emits Mercari JP policy alerts for smartphones and cosmetics", async () => {
    const phone = await provider.analyzeImages({
      storagePaths: ["blob:1", "blob:2", "blob:3"],
      formData: { name: "iPhone 15 Pro", brand: "Apple", condition: "fair" },
      marketplaceProfile: "mercari",
    });
    expect(phone.detectedFlaws?.length).toBeGreaterThanOrEqual(1);
    expect(phone.policyAlerts?.some((a) => a.includes("IMEI"))).toBe(true);

    const cosmetic = await provider.analyzeImages({
      storagePaths: ["blob:1", "blob:2", "blob:3"],
      formData: { name: "シャネル 香水", category: "コスメ" },
      marketplaceProfile: "mercari",
    });
    expect(cosmetic.policyAlerts?.some((a) => a.includes("化粧品"))).toBe(true);
  });
});

describe("MockProvider.generateListing", () => {
  it("returns a schema-valid listing", async () => {
    const result = await provider.generateListing({
      analysis: {
        detectedProduct: {
          name: "Camera",
          brand: "Canon",
          model: "AE-1",
          category: "camera",
          color: "black",
          size: null,
          condition: "good",
          includedItems: ["strap"],
          visibleDefects: [],
        },
        confidence: {
          product: 0.9,
          brand: 0.8,
          model: 0.7,
          condition: 0.6,
        },
        warnings: [],
        missingInformation: [],
        recommendedPhotos: [],
      },
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    const parsed = listingResultSchema.safeParse(result);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;
    // Title must respect mercari's 40-char limit.
    expect(parsed.data.title.length).toBeLessThanOrEqual(40);
    // Marketplace profile propagated.
    expect(parsed.data.marketplaceProfile).toBe("mercari");
    // Generates 5-8 valid SEO hashtags starting with #
    expect(parsed.data.hashtags).toBeDefined();
    expect(parsed.data.hashtags!.length).toBeGreaterThanOrEqual(5);
    expect(parsed.data.hashtags!.length).toBeLessThanOrEqual(8);
    for (const tag of parsed.data.hashtags!) {
      expect(tag).toMatch(/^#[^\s#]+$/);
    }
    expect(parsed.data.hashtags).toContain("#Canon");
    expect(parsed.data.hashtags).toContain("#美品");
  });

  it("respects the generic profile's looser limits", async () => {
    const result = await provider.generateListing({
      analysis: {
        detectedProduct: {
          name: "A reasonably descriptive product name",
          brand: "Brand X",
          model: "Model Y",
          category: "misc",
          color: null,
          size: null,
          condition: "good",
          includedItems: [],
          visibleDefects: [],
        },
        confidence: {
          product: 0.9,
          brand: 0.9,
          model: 0.9,
          condition: 0.9,
        },
        warnings: [],
        missingInformation: [],
        recommendedPhotos: [],
      },
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
    });
    expect(result.title.length).toBeLessThanOrEqual(80);
  });
});

describe("MockProvider.regenerateListing", () => {
  const baseAnalysis = {
    detectedProduct: {
      name: "Camera",
      brand: "Canon",
      model: "AE-1",
      category: "camera",
      color: "black",
      size: null as string | null,
      condition: "good" as const,
      includedItems: ["strap"],
      visibleDefects: [] as string[],
    },
    confidence: {
      product: 0.9,
      brand: 0.8,
      model: 0.7,
      condition: 0.6,
    },
    warnings: [] as string[],
    missingInformation: [] as string[],
    recommendedPhotos: [] as string[],
  };

  it("regenerates only the title when target=title", async () => {
    const first = await provider.generateListing({
      analysis: baseAnalysis,
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    const second = await provider.regenerateListing({
      analysis: baseAnalysis,
      currentListing: first,
      target: "title",
      style: "professional",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(second.title).not.toBe(first.title);
    expect(second.description).toBe(first.description);
  });

  it("regenerates all fields when target=all", async () => {
    const first = await provider.generateListing({
      analysis: baseAnalysis,
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    const second = await provider.regenerateListing({
      analysis: baseAnalysis,
      currentListing: first,
      target: "all",
      style: "friendly",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(second.title).not.toBe(first.title);
  });
});
